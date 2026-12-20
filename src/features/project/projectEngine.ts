import { COPY } from '@/data/copy.ko';
import { ECONOMY } from '@/data/economy';
import { applyQuestEvent } from '@/features/game/questEngine';
import { calculateStars, type GradeResult, type MissionGradeResult } from '@/features/grader';
import { evaluateBadges } from '@/features/progress/rewards';
import type { RunResult } from '@/features/runner';
import type { Lesson, Progress } from '@/lib/schema';

/* ==========================================================================
   02_TRD §6.13 Project Lesson Engine (FR-11, T-154)
   - 완료 조건(관대): run.ok && !equalsIgnoringWhitespace(code, baseCode)
   - 리믹스 슬롯 옵션 칩 적용: 해당 줄의 문자열/숫자 값을 안전하게 교체
   - 내 작품 갤러리 저장: 첫 저장 시 +10 코인 + project.saved 퀘스트 + 배지 판정
   ========================================================================== */

export function equalsIgnoringWhitespace(a: string, b: string): boolean {
  return a.replace(/\s+/g, '') === b.replace(/\s+/g, '');
}

/**
 * 1-indexed 줄 번호의 문자열 리터럴 또는 대입 우변 값을 옵션으로 교체한다.
 */
export function applyRemixOptionToCode(
  code: string,
  lineNumber: number,
  option: string,
): string {
  const lines = code.split('\n');
  const idx = lineNumber - 1;
  if (idx < 0 || idx >= lines.length) return code;

  const line = lines[idx];

  // 1) 옵션이 이미 Python 리터럴(따옴표 포함)이거나 순수 숫자인 경우 대입문 우변 교체
  const isPureNumber = /^-?\d+(?:\.\d+)?$/.test(option.trim());
  const isQuoted =
    (option.startsWith('"') && option.endsWith('"')) ||
    (option.startsWith("'") && option.endsWith("'"));

  // 대입문: var = 11 또는 var = "철수"
  const assignMatch = /^(\s*[a-zA-Z_가-힣]\w*\s*=\s*)(.+?)(\s*(?:#.*)?)$/.exec(
    line,
  );
  if (assignMatch) {
    const [, prefix, rhs, trailingComment] = assignMatch;
    if (isPureNumber || isQuoted) {
      lines[idx] = `${prefix}${option}${trailingComment}`;
      return lines.join('\n');
    }
    // 기존 우변이 따옴표 문자열이면 새 문자열로 교체
    if (/^["'].*["']$/.test(rhs.trim())) {
      const escaped = option.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
      lines[idx] = `${prefix}"${escaped}"${trailingComment}`;
      return lines.join('\n');
    }
  }

  // 2) 줄 안의 첫 번째 따옴표 문자열 내용을 교체 (예: print("안녕, 철수!"))
  const strMatch = /(["'])([^"']*)\1/.exec(line);
  if (strMatch) {
    const quote = strMatch[1];
    const cleanOpt = isQuoted ? option.slice(1, -1) : option;
    const escaped = cleanOpt.replace(/\\/g, '\\\\').replace(new RegExp(quote, 'g'), `\\${quote}`);
    lines[idx] =
      line.slice(0, strMatch.index) +
      `${quote}${escaped}${quote}` +
      line.slice(strMatch.index + strMatch[0].length);
    return lines.join('\n');
  }

  // 3) 줄 안의 첫 번째 숫자 리터럴 교체
  if (isPureNumber) {
    const numMatch = /\b\d+(?:\.\d+)?\b/.exec(line);
    if (numMatch) {
      lines[idx] =
        line.slice(0, numMatch.index) +
        option.trim() +
        line.slice(numMatch.index + numMatch[0].length);
      return lines.join('\n');
    }
  }

  return code;
}

/**
 * 프로젝트 레슨 관대 채점:
 * 오류 없이 실행 && 원본(baseCode) 대비 1곳 이상 변경 -> 통과!
 */
export function gradeProjectRun(params: {
  lesson: Lesson;
  code: string;
  runResult: RunResult;
  hintsUsed: number;
  revealedSolution?: boolean;
}): GradeResult {
  const { lesson, code, runResult, hintsUsed, revealedSolution = false } = params;
  const baseCode = lesson.project?.baseCode ?? lesson.practice.starterCode;
  const hasChanged = !equalsIgnoringWhitespace(code, baseCode);

  if (!runResult.ok) {
    const missions: MissionGradeResult[] = lesson.practice.missions.map((m) => ({
      id: m.id,
      label: m.label,
      passed: false,
      message: runResult.stderr?.kidMessage ?? COPY.grader.errorMessage,
    }));
    return {
      allPassed: false,
      stars: 0,
      missions,
      missionMap: Object.fromEntries(missions.map((m) => [m.id, false])),
      feedback: runResult.timedOut
        ? COPY.grader.timeoutMessage
        : runResult.stderr?.kidMessage ?? COPY.grader.errorMessage,
      runResult,
    };
  }

  const missions: MissionGradeResult[] = lesson.practice.missions.map(
    (m, index) => {
      // 첫 미션(또는 유일 미션): 실행 성공, 두 번째 이후 미션: 1곳 이상 변경
      const passed =
        lesson.practice.missions.length === 1
          ? hasChanged
          : index === 0
            ? true
            : hasChanged;
      return {
        id: m.id,
        label: m.label,
        passed,
        message: passed ? undefined : COPY.project.needOneChange,
      };
    },
  );

  const allPassed = hasChanged;
  const stars = allPassed ? calculateStars(hintsUsed, revealedSolution) : 0;

  return {
    allPassed,
    stars,
    missions,
    missionMap: Object.fromEntries(missions.map((m) => [m.id, m.passed])),
    feedback: allPassed
      ? COPY.project.completedFeedback
      : COPY.project.needOneChange,
    runResult,
  };
}

export interface SaveGalleryOutcome {
  nextProgress: Progress;
  coinsAwarded: number;
  isFirstSaveForLesson: boolean;
  newBadges: string[];
}

/**
 * 프로젝트 작품을 내 작품 갤러리에 저장 (첫 저장 보너스 +10 코인 + 퀘스트 이벤트 + 배지)
 */
export function saveProjectToGallery(
  prev: Progress,
  lesson: Lesson,
  code: string,
  now: Date = new Date(),
): SaveGalleryOutcome {
  const isFirstSaveForLesson = !prev.gallery.some(
    (entry) => entry.lessonId === lesson.id,
  );
  const coinsAwarded = isFirstSaveForLesson ? ECONOMY.projectSaveBonus : 0;

  const nextGallery = [
    ...prev.gallery,
    {
      lessonId: lesson.id,
      code,
      savedAt: now.toISOString(),
    },
  ];

  const withGallery: Progress = {
    ...prev,
    gallery: nextGallery,
    game: {
      ...prev.game,
      wallet: {
        ...prev.game.wallet,
        coins: prev.game.wallet.coins + coinsAwarded,
      },
    },
  };

  const afterQuest = applyQuestEvent(
    withGallery,
    {
      type: 'project.saved',
      amount: 1,
      meta: { lessonId: lesson.id },
    },
    now,
  ).nextProgress;

  const newBadges = evaluateBadges(afterQuest);
  const nextProgress: Progress = {
    ...afterQuest,
    badges: [...afterQuest.badges, ...newBadges],
  };

  return {
    nextProgress,
    coinsAwarded,
    isFirstSaveForLesson,
    newBadges,
  };
}
