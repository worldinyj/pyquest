import {
  maskPii,
  TUTOR_MAX_PER_LESSON,
  type TutorResponsePayload,
} from '@/lib/piiMask';

let ephemeralSessionId: string | null = null;

function getEphemeralSessionId(): string {
  if (ephemeralSessionId) return ephemeralSessionId;
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    ephemeralSessionId = crypto.randomUUID().replace(/-/g, '');
  } else {
    ephemeralSessionId = `sess_${Math.random().toString(36).slice(2, 14)}`;
  }
  return ephemeralSessionId;
}

export interface AskPieTutorInput {
  lessonId: string;
  lessonTitle: string;
  lessonGoal: string;
  question: string;
  code: string;
  errorMessage?: string;
  missions: string[];
}

export type AskPieTutorResult =
  | { ok: true; data: TutorResponsePayload }
  | { ok: false; error: string; remaining?: number };

/**
 * Sends a PII-masked question to the server-side Gemini proxy (/api/tutor).
 * No API key ever exists in client code, and inputs are not stored server-side.
 */
export async function askPieTutor(
  input: AskPieTutorInput,
): Promise<AskPieTutorResult> {
  const qMask = maskPii(input.question.trim());
  const codeMask = maskPii(input.code);
  const errMask = input.errorMessage ? maskPii(input.errorMessage) : null;

  if (!qMask.masked) {
    return { ok: false, error: '궁금한 내용을 한 줄로 적어 주세요.' };
  }

  try {
    const response = await fetch('/api/tutor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: getEphemeralSessionId(),
        lessonId: input.lessonId,
        lessonTitle: input.lessonTitle,
        lessonGoal: input.lessonGoal,
        question: qMask.masked.slice(0, 300),
        code: codeMask.masked.slice(0, 2500),
        errorMessage: errMask?.masked.slice(0, 300),
        missions: input.missions.slice(0, 5),
      }),
    });

    const data = (await response.json().catch(() => ({}))) as Partial<
      TutorResponsePayload & { error?: string }
    >;

    if (!response.ok) {
      return {
        ok: false,
        error:
          data.error ||
          '파이가 잠시 대답하기 어려워요. 잠시 뒤 다시 물어봐 주세요.',
        remaining:
          typeof data.remaining === 'number' ? data.remaining : undefined,
      };
    }

    return {
      ok: true,
      data: {
        reply: data.reply ?? '',
        remaining:
          typeof data.remaining === 'number'
            ? data.remaining
            : TUTOR_MAX_PER_LESSON - 1,
        limit: data.limit ?? TUTOR_MAX_PER_LESSON,
        piiMasked: Boolean(
          data.piiMasked || qMask.hadPii || codeMask.hadPii || errMask?.hadPii,
        ),
      },
    };
  } catch {
    return {
      ok: false,
      error: '서버와 연결하지 못했어요. 네트워크 상태를 확인해 주세요.',
    };
  }
}
