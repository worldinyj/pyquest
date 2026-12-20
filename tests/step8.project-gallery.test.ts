import { describe, expect, it } from 'vitest';
import { loadLessonByDay } from '@/data/curriculum';
import { ECONOMY } from '@/data/economy';
import { syncQuestsForDate } from '@/features/game/questEngine';
import {
  applyRemixOptionToCode,
  equalsIgnoringWhitespace,
  gradeProjectRun,
  saveProjectToGallery,
} from '@/features/project/projectEngine';
import { completeLessonProgress } from '@/features/progress/rewards';
import type { RunResult } from '@/features/runner';
import {
  createDefaultProgress,
  LessonSchema,
  type Lesson,
} from '@/lib/schema';

function makeOkRun(stdout = '출력 성공'): RunResult {
  return {
    ok: true,
    stdout,
    timedOut: false,
    durationMs: 12,
  };
}

function makeErrorRun(): RunResult {
  return {
    ok: false,
    stdout: '',
    stderr: {
      rawMessage: 'SyntaxError: invalid syntax',
      type: 'SyntaxError',
      line: 2,
      kidMessage: '문법이 조금 어긋났어요.',
      tip: '따옴표를 확인해 볼까요?',
    },
    timedOut: false,
    durationMs: 8,
  };
}

describe('Step 8: Project Day & Gallery', () => {
  it('loads and validates Ch1 Day 7 and Ch2 Day 42 sample projects', async () => {
    const day7 = await loadLessonByDay(7);
    const day42 = await loadLessonByDay(42);

    expect(day7).not.toBeNull();
    expect(day42).not.toBeNull();

    for (const lesson of [day7!, day42!]) {
      const parsed = LessonSchema.parse(lesson);
      expect(parsed.type).toBe('project');
      expect(parsed.project).toBeDefined();

      const lineCount = parsed.project!.baseCode.split('\n').length;
      for (const slot of parsed.project!.remixSlots) {
        expect(slot.line).toBeGreaterThanOrEqual(1);
        expect(slot.line).toBeLessThanOrEqual(lineCount);
        expect(slot.options && slot.options.length).toBeGreaterThan(0);
      }
    }
  });

  it('applies remix option chips to print() lines and variable assignments cleanly', async () => {
    const day7 = (await loadLessonByDay(7))!;
    const updatedDay7 = applyRemixOptionToCode(
      day7.project!.baseCode,
      2,
      '반가워! 나는 민수야',
    );
    expect(updatedDay7).toContain('print("반가워! 나는 민수야")');
    expect(equalsIgnoringWhitespace(updatedDay7, day7.project!.baseCode)).toBe(false);

    const day42 = (await loadLessonByDay(42))!;
    const updatedName = applyRemixOptionToCode(day42.project!.baseCode, 1, '서연');
    expect(updatedName.split('\n')[0]).toBe('name = "서연"');

    const updatedAge = applyRemixOptionToCode(updatedName, 2, '12');
    expect(updatedAge.split('\n')[1]).toBe('age = 12');
  });

  it('grades project runs leniently: requires ok run and at least 1 change from baseCode', async () => {
    const day7 = (await loadLessonByDay(7))!;
    const baseCode = day7.project!.baseCode;

    // 1) Error run fails
    const errGrade = gradeProjectRun({
      lesson: day7,
      code: `${baseCode}\nprint(`,
      runResult: makeErrorRun(),
      hintsUsed: 0,
    });
    expect(errGrade.allPassed).toBe(false);
    expect(errGrade.stars).toBe(0);

    // 2) Unchanged code (even with extra whitespace) fails with guidance
    const unchangedGrade = gradeProjectRun({
      lesson: day7,
      code: `${baseCode}   \n`,
      runResult: makeOkRun(),
      hintsUsed: 0,
    });
    expect(unchangedGrade.allPassed).toBe(false);
    expect(unchangedGrade.stars).toBe(0);

    // 3) Changing just 1 slot passes with 3 stars
    const remixedCode = applyRemixOptionToCode(baseCode, 2, '안녕! 나는 코딩 탐험가야');
    const passGrade = gradeProjectRun({
      lesson: day7,
      code: remixedCode,
      runResult: makeOkRun('안녕! 나는 코딩 탐험가야'),
      hintsUsed: 0,
    });
    expect(passGrade.allPassed).toBe(true);
    expect(passGrade.stars).toBe(3);
  });

  it('awards project coins (40 base) without skipping currentDay on sample preview, and awards Boss chest + badge', async () => {
    const now = new Date('2026-06-15T10:00:00');
    const day42 = (await loadLessonByDay(42))!;

    // Already completed Day 1 earlier so firstLessonBonus does not apply
    const initial = createDefaultProgress(now);
    const prepared = {
      ...initial,
      currentDay: 2,
      completed: {
        d001: {
          stars: 3 as const,
          hintsUsed: 0,
          completedAt: now.toISOString(),
          durationSec: 120,
        },
      },
    };

    const previewOutcome = completeLessonProgress(prepared, {
      lesson: day42,
      stars: 3,
      hintsUsed: 0,
      durationSec: 90,
      now,
    });

    // Project base coins (40) and project XP (15)
    expect(previewOutcome.reward.coins).toBe(ECONOMY.projectCoins);
    expect(previewOutcome.reward.xp).toBe(ECONOMY.xp.project);
    // Completing Day 42 sample preview while on Day 2 must NOT jump currentDay to 43
    expect(previewOutcome.nextProgress.currentDay).toBe(2);

    // Boss project awards chapter chest + boss-1 badge
    const bossLesson: Lesson = {
      ...day42,
      id: 'd056',
      day: 56,
      project: {
        ...day42.project!,
        isBoss: true,
      },
    };

    const bossOutcome = completeLessonProgress(prepared, {
      lesson: bossLesson,
      stars: 3,
      hintsUsed: 0,
      durationSec: 100,
      now,
    });

    expect(
      bossOutcome.nextProgress.game.chests.some(
        (c) => c.id === 'boss-ch2' && c.tier === 'chapter',
      ),
    ).toBe(true);
    expect(bossOutcome.newBadges).toContain('boss-1');
  });

  it('saves works to gallery with +10 first-save bonus, increments weekly quest, and unlocks project-10 badge', async () => {
    const now = new Date('2026-06-15T10:00:00');
    const day7 = (await loadLessonByDay(7))!;
    const base = createDefaultProgress(now);
    const synced = {
      ...base,
      game: syncQuestsForDate(base.game, now),
    };

    // First save -> +10 coins + weekly-project-1 progressed
    const first = saveProjectToGallery(
      synced,
      day7,
      'print("안녕! 나는 민수야")',
      now,
    );
    expect(first.isFirstSaveForLesson).toBe(true);
    expect(first.coinsAwarded).toBe(ECONOMY.projectSaveBonus);
    expect(first.nextProgress.game.wallet.coins).toBe(ECONOMY.projectSaveBonus);
    expect(first.nextProgress.gallery).toHaveLength(1);

    const projectQuest = first.nextProgress.game.quests.weekly.find(
      (q) => q.id === 'weekly-project-1',
    );
    expect(projectQuest?.progress).toBe(1);

    // Second save for same lesson -> 0 bonus coins, still saves new version
    const second = saveProjectToGallery(
      first.nextProgress,
      day7,
      'print("안녕! 나는 민수야 v2")',
      now,
    );
    expect(second.isFirstSaveForLesson).toBe(false);
    expect(second.coinsAwarded).toBe(0);
    expect(second.nextProgress.gallery).toHaveLength(2);

    // Reaching 10 saved works unlocks project-10 badge
    let acc = second.nextProgress;
    for (let i = 0; i < 8; i++) {
      acc = saveProjectToGallery(acc, day7, `print("작품 ${i}")`, now).nextProgress;
    }
    expect(acc.gallery).toHaveLength(10);
    expect(acc.badges).toContain('project-10');
  });
});
