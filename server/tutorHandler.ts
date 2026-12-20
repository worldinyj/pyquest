import { GoogleGenAI } from '@google/genai';
import type { Request, Response } from 'express';
import {
  maskPii,
  sanitizeTutorReply,
  TUTOR_MAX_PER_LESSON,
  TutorRequestSchema,
  type TutorRequestPayload,
} from '../src/lib/piiMask.ts';

export const TUTOR_MODEL = 'gemini-helium';

export const TUTOR_SYSTEM_INSTRUCTION = `당신은 초등학교 3~6학년(9~12세) 어린이를 돕는 파이썬 탐험 친구 '파이'입니다.
반드시 아래 규칙을 모두 지켜서 한국어 존댓말로 따뜻하고 격려하는 말투로 답하세요:
1. 정답 코드나 완성된 파이썬 코드 블록(\`\`\`)을 절대 직접 알려주지 마세요.
2. 반드시 '스스로 생각해 볼 질문 1개'와 '방향을 알려주는 힌트 1개'만 답하세요.
3. 전체 답변은 공백 포함 260자 이내(절대 300자를 넘지 않도록)로 짧고 쉽게 쓰세요.
4. 파이썬 학습과 무관하거나 위험·폭력·성인·혐오·개인정보 요구 등 안전하지 않은 주제는 정중히 거절하고 오늘의 파이썬 레슨으로 안내하세요.
5. 학생을 비난하거나 비교하지 말고, 실수는 배움의 과정이라고 응원하세요.`;

interface RateBucket {
  count: number;
  expiresAt: number;
}

const RATE_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_BUCKETS = 10000;

export class LessonRateLimiter {
  private buckets = new Map<string, RateBucket>();
  private readonly maxPerLesson: number;

  constructor(maxPerLesson: number = TUTOR_MAX_PER_LESSON) {
    this.maxPerLesson = maxPerLesson;
  }

  private prune(now: number): void {
    if (this.buckets.size < MAX_BUCKETS) return;
    for (const [key, bucket] of this.buckets.entries()) {
      if (bucket.expiresAt <= now) {
        this.buckets.delete(key);
      }
    }
  }

  checkAndConsume(
    key: string,
    now: number = Date.now(),
  ): { allowed: boolean; remaining: number; count: number } {
    this.prune(now);
    const existing = this.buckets.get(key);

    if (!existing || existing.expiresAt <= now) {
      this.buckets.set(key, { count: 1, expiresAt: now + RATE_TTL_MS });
      return {
        allowed: true,
        remaining: Math.max(0, this.maxPerLesson - 1),
        count: 1,
      };
    }

    if (existing.count >= this.maxPerLesson) {
      return {
        allowed: false,
        remaining: 0,
        count: existing.count,
      };
    }

    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, this.maxPerLesson - existing.count),
      count: existing.count,
    };
  }

  refund(key: string): void {
    const existing = this.buckets.get(key);
    if (!existing) return;
    if (existing.count <= 1) {
      this.buckets.delete(key);
    } else {
      existing.count -= 1;
    }
  }
}

export const defaultTutorRateLimiter = new LessonRateLimiter(
  TUTOR_MAX_PER_LESSON,
);

let cachedAiClient: GoogleGenAI | null = null;
let cachedApiKey: string | undefined;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  if (!cachedAiClient || cachedApiKey !== apiKey) {
    cachedApiKey = apiKey;
    cachedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAiClient;
}

export function buildTutorPrompt(payload: TutorRequestPayload): {
  prompt: string;
  piiMasked: boolean;
} {
  const qMask = maskPii(payload.question);
  const codeMask = maskPii(payload.code);
  const errMask = payload.errorMessage
    ? maskPii(payload.errorMessage)
    : { masked: '', hadPii: false };

  const missionsText =
    payload.missions.length > 0
      ? payload.missions.map((m, i) => `${i + 1}. ${m}`).join('\n')
      : '(없음)';

  const prompt = [
    `[레슨 제목] ${payload.lessonTitle}`,
    `[학습 목표] ${payload.lessonGoal}`,
    `[미션]\n${missionsText}`,
    `[학생의 현재 코드]\n${codeMask.masked || '(아직 작성 전)'}`,
    errMask.masked ? `[발생한 오류] ${errMask.masked}` : '',
    `[학생의 질문] ${qMask.masked}`,
    '위 내용을 보고 정답 코드를 주지 말고, 질문 1개와 힌트 1개만 300자 이내 한국어 존댓말로 답해 주세요.',
  ]
    .filter(Boolean)
    .join('\n\n');

  return {
    prompt,
    piiMasked: qMask.hadPii || codeMask.hadPii || errMask.hadPii,
  };
}

export type TutorModelCaller = (prompt: string) => Promise<string>;

async function callGeminiTutor(prompt: string): Promise<string> {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }

  const interaction = await ai.interactions.create({
    model: TUTOR_MODEL,
    input: prompt,
    system_instruction: TUTOR_SYSTEM_INSTRUCTION,
    generation_config: {
      thinking_level: 'low',
    },
    store: false, // Zero server-side retention (02_TRD §9)
  });

  const text = interaction.output_text?.trim();
  if (!text) {
    throw new Error('EMPTY_MODEL_RESPONSE');
  }
  return text;
}

export function createTutorHandler(options?: {
  rateLimiter?: LessonRateLimiter;
  callModel?: TutorModelCaller;
}) {
  const rateLimiter = options?.rateLimiter ?? defaultTutorRateLimiter;
  const callModel = options?.callModel ?? callGeminiTutor;

  return async function handleTutorRequest(
    req: Request,
    res: Response,
  ): Promise<void> {
    const parsed = TutorRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: '질문 형식을 확인해 주세요. (1~300자 이내)',
      });
      return;
    }

    const payload = parsed.data;
    const ip =
      (typeof req.ip === 'string' && req.ip) ||
      req.socket?.remoteAddress ||
      'unknown';
    const rateKey = `${ip}:${payload.sessionId}:${payload.lessonId}`;

    const rate = rateLimiter.checkAndConsume(rateKey);
    if (!rate.allowed) {
      res.status(429).json({
        error: `이 레슨에서는 파이에게 최대 ${TUTOR_MAX_PER_LESSON}번까지 물어볼 수 있어요. 지금까지 받은 힌트로 직접 도전해 볼까요?`,
        remaining: 0,
        limit: TUTOR_MAX_PER_LESSON,
      });
      return;
    }

    const { prompt, piiMasked } = buildTutorPrompt(payload);

    try {
      const rawReply = await callModel(prompt);
      const reply = sanitizeTutorReply(rawReply);

      res.status(200).json({
        reply,
        remaining: rate.remaining,
        limit: TUTOR_MAX_PER_LESSON,
        piiMasked,
      });
    } catch (error) {
      // Do not consume quota when upstream fails
      rateLimiter.refund(rateKey);

      const message = error instanceof Error ? error.message : String(error);
      if (message === 'GEMINI_API_KEY_MISSING') {
        res.status(503).json({
          error:
            'AI 튜터가 아직 연결되지 않았어요. Settings > Secrets에서 GEMINI_API_KEY가 설정되어 있는지 확인해 주세요.',
        });
        return;
      }

      if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error:
            '지금 파이에게 질문이 많이 몰려 있어요. 잠시 뒤 다시 물어봐 주세요.',
        });
        return;
      }

      if (message.includes('403') || message.includes('API_KEY_INVALID')) {
        res.status(502).json({
          error:
            'AI 튜터 연결 키를 확인해 주세요. (Settings > Secrets 패널에서 확인할 수 있어요.)',
        });
        return;
      }

      res.status(502).json({
        error:
          '파이가 잠시 생각을 정리하고 있어요. 잠시 뒤 다시 물어봐 주세요.',
      });
    }
  };
}
