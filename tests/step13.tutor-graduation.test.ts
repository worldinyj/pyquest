import { spawnSync } from 'node:child_process';
import type { Request, Response } from 'express';
import { describe, expect, it } from 'vitest';
import { getBadgeById } from '@/data/badges';
import { graduationDay365Lesson } from '@/data/curriculum/graduation';
import { loadLessonByDay } from '@/data/curriculum';
import { buildSinglePagePdfFromJpeg } from '@/features/graduation/exportCertificate';
import { MINITURTLE_PYTHON_SOURCE } from '@/features/runner/miniturtleSource';
import {
  maskPii,
  sanitizeTutorReply,
  TUTOR_MAX_PER_LESSON,
  TUTOR_MAX_REPLY_CHARS,
} from '@/lib/piiMask';
import { LessonSchema } from '@/lib/schema';
import {
  buildTutorPrompt,
  createTutorHandler,
  LessonRateLimiter,
  TUTOR_SYSTEM_INSTRUCTION,
} from '../server/tutorHandler';

function createMockRes() {
  const state: { statusCode: number; body: unknown } = {
    statusCode: 200,
    body: null,
  };
  const res = {
    status(code: number) {
      state.statusCode = code;
      return res;
    },
    json(payload: unknown) {
      state.body = payload;
      return res;
    },
  } as unknown as Response;
  return { res, state };
}

function createMockReq(body: unknown, ip = '127.0.0.1'): Request {
  return {
    body,
    ip,
    socket: { remoteAddress: ip },
  } as unknown as Request;
}

describe('Step 13 — AI Tutor safety, PII masking, rate limiting & proxy handler', () => {
  it('masks Korean phone numbers, emails, RRN, and long card/account numbers', () => {
    const sample =
      '연락처 010-1234-5678, 이메일 kid.pie@example.com, 번호 123456-1234567, 카드 1234-5678-9012-3456';
    const result = maskPii(sample);

    expect(result.hadPii).toBe(true);
    expect(result.masked).not.toContain('010-1234-5678');
    expect(result.masked).not.toContain('kid.pie@example.com');
    expect(result.masked).not.toContain('123456-1234567');
    expect(result.masked).not.toContain('1234-5678-9012-3456');
    expect(result.masked).toContain('[전화번호 숨김]');
    expect(result.masked).toContain('[이메일 숨김]');
    expect(result.masked).toContain('[개인번호 숨김]');
    expect(result.masked).toContain('[번호 숨김]');
  });

  it('does not flag ordinary Python code as PII', () => {
    const code = 'for i in range(5):\n    print("안녕 파이", i + 1)';
    const result = maskPii(code);
    expect(result.hadPii).toBe(false);
    expect(result.masked).toBe(code);
  });

  it('strips fenced answer code blocks and enforces the 300-char limit', () => {
    const withCodeBlock =
      '정답은 이렇게 써요:\n```python\nprint("정답")\n```\n직접 해 볼까요?';
    const cleaned = sanitizeTutorReply(withCodeBlock);
    expect(cleaned).not.toContain('```');
    expect(cleaned).not.toContain('print("정답")');

    const tooLong = '가'.repeat(420);
    const truncated = sanitizeTutorReply(tooLong);
    expect(truncated.length).toBeLessThanOrEqual(TUTOR_MAX_REPLY_CHARS);
    expect(truncated.endsWith('…')).toBe(true);
  });

  it('system prompt forbids direct answer code and enforces 1 question + 1 hint', () => {
    expect(TUTOR_SYSTEM_INSTRUCTION).toContain('정답 코드');
    expect(TUTOR_SYSTEM_INSTRUCTION).toContain('질문 1개');
    expect(TUTOR_SYSTEM_INSTRUCTION).toContain('힌트 1개');
    expect(TUTOR_SYSTEM_INSTRUCTION).toContain('300자');
  });

  it('rate limiter allows at most 5 calls per lesson and refunds on upstream error', () => {
    const limiter = new LessonRateLimiter(TUTOR_MAX_PER_LESSON);
    const key = '127.0.0.1:sess1:d001';

    for (let i = 1; i <= 5; i += 1) {
      const res = limiter.checkAndConsume(key);
      expect(res.allowed).toBe(true);
      expect(res.remaining).toBe(5 - i);
    }

    // 6th call blocked
    const blocked = limiter.checkAndConsume(key);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);

    // Refund restores 1 slot
    limiter.refund(key);
    const afterRefund = limiter.checkAndConsume(key);
    expect(afterRefund.allowed).toBe(true);
    expect(afterRefund.remaining).toBe(0);

    // Different lesson has independent quota
    const otherLesson = limiter.checkAndConsume('127.0.0.1:sess1:d002');
    expect(otherLesson.allowed).toBe(true);
    expect(otherLesson.remaining).toBe(4);
  });

  it('createTutorHandler validates input, masks PII, sanitizes reply, and enforces 5/lesson cap', async () => {
    const limiter = new LessonRateLimiter(TUTOR_MAX_PER_LESSON);
    const capturedPrompts: string[] = [];

    const handler = createTutorHandler({
      rateLimiter: limiter,
      callModel: async (prompt) => {
        capturedPrompts.push(prompt);
        return '따옴표가 양쪽에 모두 있나요? ```python\nprint("숨겨야함")\n``` print 괄호 안의 글자를 확인해 볼까요?';
      },
    });

    // 1. Invalid payload -> 400
    const bad = createMockRes();
    await handler(createMockReq({ question: '' }), bad.res);
    expect(bad.state.statusCode).toBe(400);

    // 2. Valid payload with PII -> 200, PII masked before model call, code block stripped
    const validBody = {
      sessionId: 'test_sess_01',
      lessonId: 'd001',
      lessonTitle: '첫 인사하기',
      lessonGoal: 'print()로 인사 출력하기',
      question: '내 번호는 010-9999-8888 인데 왜 오류가 나요?',
      code: 'print(안녕)',
      missions: ['안녕 출력하기'],
    };

    const okRes = createMockRes();
    await handler(createMockReq(validBody), okRes.res);
    expect(okRes.state.statusCode).toBe(200);
    const okData = okRes.state.body as {
      reply: string;
      remaining: number;
      limit: number;
      piiMasked: boolean;
    };
    expect(okData.piiMasked).toBe(true);
    expect(okData.remaining).toBe(4);
    expect(okData.limit).toBe(5);
    expect(okData.reply).not.toContain('```');
    expect(okData.reply.length).toBeLessThanOrEqual(300);
    expect(capturedPrompts[0]).not.toContain('010-9999-8888');
    expect(capturedPrompts[0]).toContain('[전화번호 숨김]');

    // 3. Consume remaining 4 calls -> 6th call returns 429
    for (let i = 0; i < 4; i += 1) {
      const r = createMockRes();
      await handler(createMockReq(validBody), r.res);
      expect(r.state.statusCode).toBe(200);
    }

    const sixth = createMockRes();
    await handler(createMockReq(validBody), sixth.res);
    expect(sixth.state.statusCode).toBe(429);
  });

  it('buildTutorPrompt marks piiMasked=false when no personal info is present', () => {
    const res = buildTutorPrompt({
      sessionId: 'sess_clean',
      lessonId: 'd002',
      lessonTitle: '변수 상자',
      lessonGoal: '변수 만들기',
      question: '등호는 언제 쓰나요?',
      code: 'name = "파이"',
      missions: ['변수 만들기'],
    });
    expect(res.piiMasked).toBe(false);
    expect(res.prompt).toContain('변수 상자');
  });
});

describe('Step 13 — Day 365 Graduation Project & Certificate PDF/PNG export', () => {
  it('validates Day 365 graduation lesson schema and resolves via loadLessonByDay(365)', async () => {
    const parsed = LessonSchema.safeParse(graduationDay365Lesson);
    expect(parsed.success).toBe(true);
    expect(graduationDay365Lesson.day).toBe(365);
    expect(graduationDay365Lesson.type).toBe('graduation');
    expect(graduationDay365Lesson.reward?.badgeId).toBe('graduate');
    expect(getBadgeById('graduate')).toBeDefined();

    const loaded = await loadLessonByDay(365);
    expect(loaded?.id).toBe('d365');
  });

  it('executes Day 365 graduation solution cleanly with minituttle in Python 3', () => {
    const script = `
import io, json, math as _mod_math, sys, types as _types
${MINITURTLE_PYTHON_SOURCE}
sys.modules["minituttle"] = _mod_minituttle
sys.modules["miniturtle"] = _mod_minituttle
_mt_engine.reset_state()
buf = io.StringIO()
old = sys.stdout
sys.stdout = buf
try:
    exec(${JSON.stringify(graduationDay365Lesson.practice.solution)}, {"__name__": "__main__"})
finally:
    sys.stdout = old
print(json.dumps({
    "commands": _mt_engine.commands,
    "stdout": buf.getvalue(),
}))
`;
    const run = spawnSync('python3', ['-c', script], { encoding: 'utf-8' });
    expect(run.status).toBe(0);
    const parsed = JSON.parse(run.stdout) as {
      commands: Array<{ type: string }>;
      stdout: string;
    };
    expect(parsed.stdout).toContain('졸업식');
    const lineCount = parsed.commands.filter((c) => c.type === 'line').length;
    const fillCount = parsed.commands.filter((c) => c.type === 'fill').length;
    expect(lineCount).toBe(5);
    expect(fillCount).toBe(1);
  });

  it('builds a structurally valid single-page %PDF-1.4 binary wrapping JPEG bytes', () => {
    // Minimal synthetic JPEG-like payload bytes
    const fakeJpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0xff, 0xd9]);
    const pdfBytes = buildSinglePagePdfFromJpeg(fakeJpeg, 1600, 1131);
    const pdfText = new TextDecoder('latin1').decode(pdfBytes);

    expect(pdfText.startsWith('%PDF-1.4\n')).toBe(true);
    expect(pdfText).toContain('/Type /Catalog');
    expect(pdfText).toContain('/Type /Pages /Kids [3 0 R] /Count 1');
    expect(pdfText).toContain('/MediaBox [0 0 841.89 595.28]');
    expect(pdfText).toContain('/Filter /DCTDecode');
    expect(pdfText).toContain('/Width 1600 /Height 1131');
    expect(pdfText).toContain('xref\n0 6\n');
    expect(pdfText).toContain('startxref\n');
    expect(pdfText.trimEnd().endsWith('%%EOF')).toBe(true);
  });
});
