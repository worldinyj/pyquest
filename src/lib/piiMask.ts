import { z } from 'zod';

export const TUTOR_MAX_PER_LESSON = 5;
export const TUTOR_MAX_REPLY_CHARS = 300;

export interface PiiMaskResult {
  masked: string;
  hadPii: boolean;
}

const PII_PATTERNS: ReadonlyArray<{ regex: RegExp; replacement: string }> = [
  // Resident registration number (6 digits - 7 digits)
  { regex: /\b\d{6}[-\s]?[1-4]\d{6}\b/g, replacement: '[개인번호 숨김]' },
  // Korean mobile & landline phone numbers
  {
    regex: /(?:\+?82[-\s]?)?0(?:1[016789]|2|[3-6][1-5]|70)[-\s.]?\d{3,4}[-\s.]?\d{4}/g,
    replacement: '[전화번호 숨김]',
  },
  // Email addresses
  {
    regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
    replacement: '[이메일 숨김]',
  },
  // Card / long account numbers (13-19 digits with optional dashes/spaces)
  {
    regex: /\b(?:\d{4}[-\s]?){3}\d{1,7}\b/g,
    replacement: '[번호 숨김]',
  },
];

/**
 * Masks personal information patterns (phone, email, RRN, long numbers)
 * before sending learner input to the AI tutor proxy.
 */
export function maskPii(input: string): PiiMaskResult {
  let masked = input;
  let hadPii = false;

  for (const { regex, replacement } of PII_PATTERNS) {
    regex.lastIndex = 0;
    if (regex.test(masked)) {
      hadPii = true;
      regex.lastIndex = 0;
      masked = masked.replace(regex, replacement);
    }
  }

  return { masked, hadPii };
}

/**
 * Post-processes tutor output to guarantee no fenced code blocks (direct answer code)
 * leak through and response stays strictly within 300 characters.
 */
export function sanitizeTutorReply(raw: string): string {
  // Remove fenced code blocks if model ever emits one
  let text = raw.replace(/```[\s\S]*?```/g, '(직접 코드를 써 보며 확인해 볼까요?)');
  // Collapse excessive newlines
  text = text.replace(/\n{3,}/g, '\n\n').trim();

  if (text.length > TUTOR_MAX_REPLY_CHARS) {
    const sliced = text.slice(0, TUTOR_MAX_REPLY_CHARS - 1).trimEnd();
    text = `${sliced}…`;
  }

  return text;
}

export const TutorRequestSchema = z.object({
  sessionId: z
    .string()
    .min(4)
    .max(80)
    .regex(/^[a-zA-Z0-9_-]+$/),
  lessonId: z
    .string()
    .min(1)
    .max(64)
    .regex(/^[a-zA-Z0-9_-]+$/),
  lessonTitle: z.string().min(1).max(120),
  lessonGoal: z.string().min(1).max(300),
  question: z.string().min(1).max(300),
  code: z.string().max(2500).default(''),
  errorMessage: z.string().max(300).optional(),
  missions: z.array(z.string().max(160)).max(5).default([]),
});

export type TutorRequestPayload = z.infer<typeof TutorRequestSchema>;

export interface TutorResponsePayload {
  reply: string;
  remaining: number;
  limit: number;
  piiMasked: boolean;
}
