import { describe, expect, it } from 'vitest';
import { chapter01Lessons } from '@/data/curriculum/chapter-01';
import {
  completeLessonProgress,
  evaluateBadges,
  hasStudiedToday,
} from '@/features/progress/rewards';
import { updateStreak } from '@/features/progress/streak';
import { createDefaultProgress } from '@/lib/schema';

describe('Step 5: updateStreak (local date + weekly rest shield)', () => {
  it('starts at 1 on first completion and stays unchanged on same day', () => {
    const day1 = new Date(2026, 11, 14, 15, 0); // Mon 2026-12-14
    const first = updateStreak({ count: 0, lastDate: '' }, day1);
    expect(first.streak.count).toBe(1);
    expect(first.streak.lastDate).toBe('2026-12-14');
    expect(first.increased).toBe(true);
    expect(first.shieldUsed).toBe(false);

    const sameDay = updateStreak(first.streak, new Date(2026, 11, 14, 19, 0));
    expect(sameDay.streak.count).toBe(1);
    expect(sameDay.increased).toBe(false);
  });

  it('increments on consecutive day and auto-applies weekly shield once on 1-day gap', () => {
    const tuesday = new Date(2026, 11, 15, 16, 0);
    const consecutive = updateStreak(
      { count: 3, lastDate: '2026-12-14' },
      tuesday,
    );
    expect(consecutive.streak.count).toBe(4);
    expect(consecutive.shieldUsed).toBe(false);

    // Skip Wed (12-16), return Thu (12-17) in same week -> shield protects streak!
    const thursday = new Date(2026, 11, 17, 16, 0);
    const shielded = updateStreak(consecutive.streak, thursday);
    expect(shielded.streak.count).toBe(5);
    expect(shielded.shieldUsed).toBe(true);
    expect(shielded.streak.shieldUsedWeek).toBeDefined();

    // Skip Fri (12-18), return Sat (12-19) in SAME week -> shield already used, resets to 1
    const saturday = new Date(2026, 11, 19, 16, 0);
    const resetRes = updateStreak(shielded.streak, saturday);
    expect(resetRes.streak.count).toBe(1);
    expect(resetRes.shieldUsed).toBe(false);
  });

  it('resets streak to 1 when gap is 3+ days', () => {
    const later = new Date(2026, 11, 20, 10, 0);
    const res = updateStreak({ count: 10, lastDate: '2026-12-15' }, later);
    expect(res.streak.count).toBe(1);
    expect(res.shieldUsed).toBe(false);
  });
});

describe('Step 5: evaluateBadges & completeLessonProgress', () => {
  it('awards first-print badge, advances currentDay, sums stars, and keeps best stars on replay', () => {
    const initial = createDefaultProgress(new Date(2026, 11, 14, 10, 0));
    const day1 = chapter01Lessons[0];

    const first = completeLessonProgress(initial, {
      lesson: day1,
      stars: 2,
      hintsUsed: 1,
      durationSec: 180,
      now: new Date(2026, 11, 14, 15, 0),
    });

    expect(first.isFirstClear).toBe(true);
    expect(first.nextProgress.currentDay).toBe(2);
    expect(first.nextProgress.totalStars).toBe(2);
    expect(first.nextProgress.streak.count).toBe(1);
    expect(first.newBadges).toContain('first-print');
    expect(first.nextProgress.badges).toContain('first-print');
    expect(first.lessonsCompletedToday).toBe(1);
    expect(hasStudiedToday(first.nextProgress, new Date(2026, 11, 14, 18, 0))).toBe(true);

    // Replay Day 1 with 3 stars -> upgrades stars to 3, does not duplicate badge
    const replay = completeLessonProgress(first.nextProgress, {
      lesson: day1,
      stars: 3,
      hintsUsed: 0,
      durationSec: 90,
      now: new Date(2026, 11, 14, 16, 0),
    });
    expect(replay.isFirstClear).toBe(false);
    expect(replay.nextProgress.totalStars).toBe(3);
    expect(replay.newBadges).toEqual([]);
  });

  it('evaluates streak-7, no-hint-10, chapter-1, and graduate badges accurately', () => {
    const p = createDefaultProgress();
    p.streak.count = 7;

    for (let d = 1; d <= 28; d += 1) {
      const id = `d${String(d).padStart(3, '0')}`;
      p.completed[id] = {
        stars: 3,
        hintsUsed: 0,
        completedAt: '2026-12-19T00:00:00.000Z',
        durationSec: 120,
      };
    }
    p.completed['d365'] = {
      stars: 3,
      hintsUsed: 0,
      completedAt: '2026-12-19T00:00:00.000Z',
      durationSec: 120,
    };

    const earned = evaluateBadges(p);
    expect(earned).toContain('first-print');
    expect(earned).toContain('streak-7');
    expect(earned).toContain('no-hint-10');
    expect(earned).toContain('chapter-1');
    expect(earned).toContain('graduate');
  });
});
