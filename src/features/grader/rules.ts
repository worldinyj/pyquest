import { COPY } from '@/data/copy.ko';
import type { Check } from '@/lib/schema';

export interface CheckEvaluation {
  missionId: string;
  passed: boolean;
  message?: string;
}

/**
 * 02_TRD §6.5 / 01_PRD §5.2 별 계산
 * 힌트 0회 = 3★, 1~2회 = 2★, 3회 이상 또는 정답 보기 = 1★
 */
export function calculateStars(
  hintsUsed: number,
  revealedSolution: boolean,
): 1 | 2 | 3 {
  if (revealedSolution) return 1;
  if (hintsUsed <= 0) return 3;
  if (hintsUsed <= 2) return 2;
  return 1;
}

export function normalizeLineEndings(text: string): string {
  return text.replace(/\r\n/g, '\n');
}

/**
 * codeIncludes 검사 시 주석(# ...) 안의 글자가 오탐되지 않도록 주석만 제거
 * (문자열 리터럴 안의 '#' 문자는 유지)
 */
export function stripPythonComments(code: string): string {
  return code
    .split('\n')
    .map((line) => {
      let inSingle = false;
      let inDouble = false;
      let escaped = false;
      for (let i = 0; i < line.length; i += 1) {
        const ch = line[i];
        if (escaped) {
          escaped = false;
          continue;
        }
        if (ch === '\\') {
          escaped = true;
          continue;
        }
        if (ch === "'" && !inDouble) {
          inSingle = !inSingle;
          continue;
        }
        if (ch === '"' && !inSingle) {
          inDouble = !inDouble;
          continue;
        }
        if (ch === '#' && !inSingle && !inDouble) {
          return line.slice(0, i);
        }
      }
      return line;
    })
    .join('\n');
}

export function evaluateStaticCheck(
  check: Exclude<Check, { type: 'pyAssert' }>,
  code: string,
  stdout: string,
): CheckEvaluation {
  const normalizedOut = normalizeLineEndings(stdout);

  switch (check.type) {
    case 'stdoutEquals': {
      const shouldTrim = check.trim !== false;
      const actual = shouldTrim ? normalizedOut.trim() : normalizedOut;
      const expected = shouldTrim
        ? normalizeLineEndings(check.expected).trim()
        : normalizeLineEndings(check.expected);
      const passed = actual === expected;
      return {
        missionId: check.missionId,
        passed,
        message: passed
          ? undefined
          : COPY.grader.expectedMismatch(expected, actual),
      };
    }

    case 'stdoutIncludes': {
      const target = normalizeLineEndings(check.text);
      const passed = normalizedOut.includes(target);
      return {
        missionId: check.missionId,
        passed,
        message: passed
          ? undefined
          : COPY.grader.missingOutputText(check.text),
      };
    }

    case 'stdoutRegex': {
      const regex = new RegExp(check.pattern, 'm');
      const passed = regex.test(normalizedOut);
      return {
        missionId: check.missionId,
        passed,
        message: passed ? undefined : COPY.grader.regexMismatch,
      };
    }

    case 'codeIncludes': {
      const targetCode = check.pattern.includes('#')
        ? code
        : stripPythonComments(code);
      const regex = new RegExp(check.pattern, 'm');
      const passed = regex.test(targetCode);
      return {
        missionId: check.missionId,
        passed,
        message: passed
          ? undefined
          : check.message ?? COPY.grader.codePatternMissing,
      };
    }
  }
}

export function pickPassFeedback(seed?: number): string {
  const list = COPY.grader.passMessages;
  const idx =
    seed !== undefined
      ? Math.abs(seed) % list.length
      : Math.floor(Math.random() * list.length);
  return list[idx];
}
