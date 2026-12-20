import { COPY } from '@/data/copy.ko';
import {
  calculateStars,
  type GradeResult,
  type MissionGradeResult,
} from '@/features/grader';
import type { RunResult } from '@/features/runner';
import type { LessonPuzzle } from '@/lib/schema';

/* ==========================================================================
   02_TRD §6.12 Parsons Code Puzzle Engine & Grader (T-163)
   - 순서 일치(solutionOrder / altOrders) + 실행 결과 일치(expectedOutput) 동시 검증
   - 오답 힌트 규칙(Step 11): 정답 줄의 내용을 절대 직접 알려주지 않고
     "위에서 N번째 줄을 다시 볼까요?" 형식으로 위치만 안내한다.
   ========================================================================== */

export function assemblePuzzleCode(
  puzzle: LessonPuzzle,
  placedIds: readonly string[],
): string {
  const byId = new Map(puzzle.blocks.map((b) => [b.id, b]));
  const lines: string[] = [];
  for (const id of placedIds) {
    const block = byId.get(id);
    if (!block) continue;
    lines.push(`${'    '.repeat(block.indent)}${block.code}`);
  }
  return lines.join('\n');
}

function arraysEqual(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export function isMatchingOrder(
  puzzle: LessonPuzzle,
  placedIds: readonly string[],
): boolean {
  if (arraysEqual(placedIds, puzzle.solutionOrder)) return true;
  if (puzzle.altOrders) {
    return puzzle.altOrders.some((alt) => arraysEqual(placedIds, alt));
  }
  return false;
}

function normalizeOutput(text: string): string {
  return text.replace(/\r\n/g, '\n').trim();
}

/**
 * 퍼즐 블록 ID를 결정적으로 섞되, 절대로 정답 순서와 동일하지 않도록 보장한다.
 */
export function getShuffledBlockIds(
  puzzle: LessonPuzzle,
  seedInput: number = 2026,
): string[] {
  const ids = puzzle.blocks.map((b) => b.id);
  if (ids.length <= 1) return ids;

  let seed = seedInput >>> 0 || 12345;
  const nextRand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let attempt = 0; attempt < 12; attempt += 1) {
    const copy = [...ids];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(nextRand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (!isMatchingOrder(puzzle, copy)) {
      return copy;
    }
  }

  // Fallback: swap first two elements to guarantee non-solution order
  const fallback = [...ids].reverse();
  if (isMatchingOrder(puzzle, fallback) && fallback.length >= 2) {
    [fallback[0], fallback[1]] = [fallback[1], fallback[0]];
  }
  return fallback;
}

/**
 * 정답 줄의 내용을 노출하지 않고 위에서 몇 번째 줄을 다시 볼지 계산한다.
 */
export function findFirstWrongLineHint(
  puzzle: LessonPuzzle,
  placedIds: readonly string[],
): { wrongLineNumber: number | null; message: string } {
  const distractors = new Set(puzzle.distractors ?? []);
  const expected = puzzle.solutionOrder;

  // 1) 방해 블록(distractor)이 올라가 있으면 해당 줄 번호를 부드럽게 짚어줌
  for (let i = 0; i < placedIds.length; i += 1) {
    if (distractors.has(placedIds[i])) {
      return {
        wrongLineNumber: i + 1,
        message: COPY.puzzle.distractorLineHint(i + 1),
      };
    }
  }

  // 2) 첫 번째 불일치 줄 번호 찾기 (1-indexed)
  const compareLen = Math.min(placedIds.length, expected.length);
  for (let i = 0; i < compareLen; i += 1) {
    if (placedIds[i] !== expected[i]) {
      return {
        wrongLineNumber: i + 1,
        message: COPY.puzzle.wrongLineHint(i + 1),
      };
    }
  }

  // 3) 앞부분은 맞지만 블록이 덜 올라간 경우
  if (placedIds.length < expected.length) {
    return {
      wrongLineNumber: null,
      message: COPY.puzzle.missingBlocksHint,
    };
  }

  // 4) 불필요한 블록이 끝에 더 붙은 경우
  if (placedIds.length > expected.length) {
    return {
      wrongLineNumber: expected.length + 1,
      message: COPY.puzzle.wrongLineHint(expected.length + 1),
    };
  }

  return {
    wrongLineNumber: null,
    message: COPY.puzzle.outputMismatchHint,
  };
}

/**
 * Parsons 코드 퍼즐 채점:
 * 미션 1) 블록 순서 일치 (solutionOrder 또는 altOrders)
 * 미션 2) 실행 오류 없음 + expectedOutput 일치
 */
export function gradePuzzleRun(params: {
  puzzle: LessonPuzzle;
  placedIds: readonly string[];
  runResult: RunResult;
  hintsUsed: number;
  revealedSolution?: boolean;
}): GradeResult & { wrongLineNumber: number | null } {
  const {
    puzzle,
    placedIds,
    runResult,
    hintsUsed,
    revealedSolution = false,
  } = params;

  const orderOk = isMatchingOrder(puzzle, placedIds);
  const outputOk =
    runResult.ok &&
    normalizeOutput(runResult.stdout) === normalizeOutput(puzzle.expectedOutput);

  const hintInfo = orderOk
    ? { wrongLineNumber: null, message: COPY.puzzle.outputMismatchHint }
    : findFirstWrongLineHint(puzzle, placedIds);

  const missions: MissionGradeResult[] = [
    {
      id: 'm1',
      label: '코드 블록을 올바른 순서대로 조립하기',
      passed: orderOk,
      message: orderOk ? undefined : hintInfo.message,
    },
    {
      id: 'm2',
      label: '실행 결과가 목표 출력과 똑같이 나오기',
      passed: outputOk,
      message: outputOk
        ? undefined
        : !runResult.ok
          ? runResult.stderr?.kidMessage ?? COPY.grader.errorMessage
          : hintInfo.message,
    },
  ];

  const allPassed = orderOk && outputOk;
  const stars = allPassed ? calculateStars(hintsUsed, revealedSolution) : 0;

  let feedback: string;
  if (allPassed) {
    feedback = COPY.puzzle.passedFeedback;
  } else if (!orderOk) {
    feedback = hintInfo.message;
  } else if (!runResult.ok) {
    feedback = runResult.timedOut
      ? COPY.grader.timeoutMessage
      : runResult.stderr?.kidMessage ?? COPY.grader.errorMessage;
  } else {
    feedback = COPY.puzzle.outputMismatchHint;
  }

  return {
    allPassed,
    stars,
    missions,
    missionMap: Object.fromEntries(missions.map((m) => [m.id, m.passed])),
    feedback,
    runResult,
    wrongLineNumber: allPassed ? null : hintInfo.wrongLineNumber,
  };
}
