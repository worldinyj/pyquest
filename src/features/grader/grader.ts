import { COPY } from '@/data/copy.ko';
import {
  calculateStars,
  evaluateStaticCheck,
  pickPassFeedback,
  type CheckEvaluation,
} from '@/features/grader/rules';
import { pyRunner, type RunnerEngine, type RunResult } from '@/features/runner';
import type { Lesson } from '@/lib/schema';

export interface MissionGradeResult {
  id: string;
  label: string;
  passed: boolean;
  message?: string;
}

export interface GradeResult {
  runResult: RunResult;
  missions: MissionGradeResult[];
  missionMap: Record<string, boolean>;
  allPassed: boolean;
  stars: 1 | 2 | 3 | 0;
  feedback: string;
}

export interface GradeLessonInput {
  lesson: Lesson;
  code: string;
  stdin?: string[];
  hintsUsed?: number;
  revealedSolution?: boolean;
  runner?: RunnerEngine;
  feedbackSeed?: number;
}

export async function gradeLesson({
  lesson,
  code,
  stdin,
  hintsUsed = 0,
  revealedSolution = false,
  runner = pyRunner,
  feedbackSeed,
}: GradeLessonInput): Promise<GradeResult> {
  const effectiveStdin = stdin ?? lesson.practice.stdinSample ?? [];
  const runResult = await runner.run(code, { stdin: effectiveStdin });

  if (!runResult.ok) {
    const missions: MissionGradeResult[] = lesson.practice.missions.map((m) => ({
      id: m.id,
      label: m.label,
      passed: false,
    }));
    const missionMap: Record<string, boolean> = {};
    missions.forEach((m) => {
      missionMap[m.id] = false;
    });

    return {
      runResult,
      missions,
      missionMap,
      allPassed: false,
      stars: 0,
      feedback: runResult.timedOut
        ? COPY.grader.timeoutMessage
        : runResult.stderr?.kidMessage ?? COPY.grader.errorMessage,
    };
  }

  const evaluations: CheckEvaluation[] = [];

  for (const check of lesson.practice.checks) {
    if (check.type === 'pyAssert') {
      const testRes = await runner.runTests(code, check.code, {
        stdin: effectiveStdin,
      });
      evaluations.push({
        missionId: check.missionId,
        passed: testRes.passed,
        message: testRes.passed
          ? undefined
          : testRes.message && testRes.message !== 'Assertion failed'
            ? testRes.message
            : COPY.grader.pyAssertFailed,
      });
    } else {
      evaluations.push(evaluateStaticCheck(check, code, runResult.stdout));
    }
  }

  const missions: MissionGradeResult[] = lesson.practice.missions.map(
    (mission) => {
      const related = evaluations.filter((e) => e.missionId === mission.id);
      if (related.length === 0) {
        return {
          id: mission.id,
          label: mission.label,
          passed: true,
        };
      }
      const firstFail = related.find((e) => !e.passed);
      return {
        id: mission.id,
        label: mission.label,
        passed: !firstFail,
        message: firstFail?.message,
      };
    },
  );

  const missionMap: Record<string, boolean> = {};
  missions.forEach((m) => {
    missionMap[m.id] = m.passed;
  });

  const allPassed = missions.every((m) => m.passed);
  const stars = allPassed ? calculateStars(hintsUsed, revealedSolution) : 0;

  let feedback: string;
  if (allPassed) {
    feedback = pickPassFeedback(feedbackSeed);
  } else {
    const firstFailMessage = missions.find((m) => !m.passed && m.message)?.message;
    feedback = firstFailMessage ?? COPY.grader.partialMessage;
  }

  return {
    runResult,
    missions,
    missionMap,
    allPassed,
    stars,
    feedback,
  };
}
