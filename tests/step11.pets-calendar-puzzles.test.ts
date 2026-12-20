import { describe, expect, it } from 'vitest';
import { ECONOMY } from '@/data/economy';
import { PET_CATALOG, PET_SETS } from '@/data/pets';
import { PUZZLE_LESSONS } from '@/data/puzzles';
import {
  CALENDAR_REWARDS,
  claimCalendarToday,
  getCalendarStatus,
} from '@/features/game/calendarEngine';
import {
  feedPetSnack,
  getPetSetStatuses,
  hatchPetEgg,
  MAX_PET_HEARTS,
  MAX_PLACED_PETS,
  petPetInteract,
  togglePlacePetOnIsland,
} from '@/features/game/petEngine';
import { completeLessonProgress } from '@/features/progress/rewards';
import {
  assemblePuzzleCode,
  gradePuzzleRun,
} from '@/features/puzzle/parsonsGrader';
import { createDefaultProgress } from '@/lib/schema';

describe('Step 11: Code Pets, 7-Day Calendar & Code Puzzles', () => {
  it('hatches pets from egg and coins, feeds snacks to 5 hearts, places up to 4 on island, and has zero negative states', () => {
    // Verify no negative pet states in catalog copy
    const forbidden = /배고프|배고픔|아프|병들|죽|사라짐|도망|화남/;
    for (const pet of PET_CATALOG) {
      expect(pet.conceptIntro).not.toMatch(forbidden);
      for (const mood of pet.neutralMoods) {
        expect(mood).not.toMatch(forbidden);
      }
    }

    let progress = createDefaultProgress(new Date('2026-03-01T10:00:00'));
    progress = {
      ...progress,
      game: {
        ...progress.game,
        eggs: 1,
        wallet: {
          ...progress.game.wallet,
          coins: ECONOMY.eggPrice * 2,
          petSnacks: 6,
        },
      },
    };

    // 1) Hatch using owned egg (free, coins unchanged)
    const coinsBeforeEgg = progress.game.wallet.coins;
    const h1 = hatchPetEgg(progress, 'egg', new Date('2026-03-01T10:05:00'));
    expect(h1.ok).toBe(true);
    if (!h1.ok) return;
    expect(h1.isNew).toBe(true);
    expect(h1.nextProgress.game.eggs).toBe(0);
    expect(h1.nextProgress.game.wallet.coins).toBe(coinsBeforeEgg);
    expect(h1.nextProgress.game.pets[h1.pet.id]?.placed).toBe(true);
    progress = h1.nextProgress;

    // 2) Hatch using 200 coins
    const h2 = hatchPetEgg(progress, 'coins', new Date('2026-03-01T10:06:00'));
    expect(h2.ok).toBe(true);
    if (!h2.ok) return;
    expect(h2.nextProgress.game.wallet.coins).toBe(coinsBeforeEgg - ECONOMY.eggPrice);
    progress = h2.nextProgress;

    // 3) Feed snacks up to MAX_PET_HEARTS (5), never above
    const firstPetId = h1.pet.id;
    for (let h = 2; h <= MAX_PET_HEARTS; h += 1) {
      const fed = feedPetSnack(progress, firstPetId);
      expect(fed.ok).toBe(true);
      if (fed.ok) {
        expect(fed.nextHearts).toBe(h);
        progress = fed.nextProgress;
      }
    }
    const overFed = feedPetSnack(progress, firstPetId);
    expect(overFed.ok).toBe(false);

    // 4) Petting returns neutral/positive mood without directly minting coins
    const coinsBeforePetting = progress.game.wallet.coins;
    const petted = petPetInteract(progress, firstPetId);
    expect(petted.moodText.length).toBeGreaterThan(0);
    expect(petted.nextProgress.game.wallet.coins).toBe(coinsBeforePetting);

    // 5) Toggle placing/unplacing on island
    const unplaced = togglePlacePetOnIsland(progress, firstPetId);
    expect(unplaced.ok).toBe(true);
    expect(unplaced.placed).toBe(false);
    progress = unplaced.nextProgress;

    // 6) Verify max placed limit (4) & pet set badge unlock
    const earlySet = PET_SETS[0];
    const seededPets: typeof progress.game.pets = {};
    earlySet.petIds.forEach((id, idx) => {
      seededPets[id] = {
        hearts: 1,
        placed: idx < MAX_PLACED_PETS,
        hatchedAt: '2026-03-01T10:00:00.000Z',
      };
    });
    seededPets['pet-elephant'] = {
      hearts: 1,
      placed: false,
      hatchedAt: '2026-03-01T10:00:00.000Z',
    };
    const withFullIsland = {
      ...progress,
      game: { ...progress.game, pets: seededPets },
    };
    const fifthAttempt = togglePlacePetOnIsland(withFullIsland, 'pet-elephant');
    expect(fifthAttempt.ok).toBe(false);
    expect(fifthAttempt.reason).toBe('max-placed');

    const setStatuses = getPetSetStatuses(withFullIsland);
    expect(setStatuses[0].completed).toBe(true);
  });

  it('supports 7-day carry-over attendance calendar (no reset when days are missed) and awards Day 3 egg & Day 7 chest', () => {
    let progress = createDefaultProgress(new Date('2026-04-01T09:00:00'));

    // Claim Day 1 on April 1
    const d1 = claimCalendarToday(progress, new Date('2026-04-01T09:00:00'));
    expect(d1.ok).toBe(true);
    if (!d1.ok) return;
    expect(d1.slot.dayIndex).toBe(1);
    expect(d1.nextProgress.game.wallet.coins).toBe(CALENDAR_REWARDS[0].amount);
    progress = d1.nextProgress;

    // Duplicate claim on same day is blocked
    const dup = claimCalendarToday(progress, new Date('2026-04-01T18:00:00'));
    expect(dup.ok).toBe(false);

    // Skip 5 days! Come back on April 7 -> should seamlessly continue at Day 2 (NOT reset to 1!)
    const statusAfterGap = getCalendarStatus(
      progress,
      new Date('2026-04-07T09:00:00'),
    );
    expect(statusAfterGap.canClaimToday).toBe(true);
    expect(statusAfterGap.nextClaimDayIndex).toBe(2);

    const d2 = claimCalendarToday(progress, new Date('2026-04-07T09:00:00'));
    expect(d2.ok).toBe(true);
    if (!d2.ok) return;
    expect(d2.slot.kind).toBe('pet_snacks');
    expect(d2.nextProgress.game.wallet.petSnacks).toBe(2);
    progress = d2.nextProgress;

    // Day 3 awards a free pet egg
    const d3 = claimCalendarToday(progress, new Date('2026-04-08T09:00:00'));
    expect(d3.ok).toBe(true);
    if (!d3.ok) return;
    expect(d3.slot.kind).toBe('pet_egg');
    expect(d3.nextProgress.game.eggs).toBe(1);
    progress = d3.nextProgress;

    // Claim Days 4, 5, 6, 7
    for (let i = 4; i <= 7; i += 1) {
      const res = claimCalendarToday(
        progress,
        new Date(`2026-04-${String(i + 5).padStart(2, '0')}T09:00:00`),
      );
      expect(res.ok).toBe(true);
      if (res.ok) progress = res.nextProgress;
    }
    expect(progress.game.calendar.claimed).toBe(7);
    expect(progress.game.chests.some((c) => c.tier === 'weekly')).toBe(true);

    // Next day starts fresh cycle at Day 1
    const nextCycle = getCalendarStatus(progress, new Date('2026-04-13T09:00:00'));
    expect(nextCycle.canClaimToday).toBe(true);
    expect(nextCycle.nextClaimDayIndex).toBe(1);
  });

  it('grades code puzzles with non-spoiler line hints and awards puzzle coins & XP on completion', () => {
    const puzzleLesson = PUZZLE_LESSONS[0];
    const puzzle = puzzleLesson.puzzle!;

    // Swap line 1 and line 2 -> wrong line hint points to line 1 without revealing code
    const wrongOrder = [...puzzle.solutionOrder];
    [wrongOrder[0], wrongOrder[1]] = [wrongOrder[1], wrongOrder[0]];
    const wrongGrade = gradePuzzleRun({
      puzzle,
      placedIds: wrongOrder,
      runResult: { ok: true, stdout: 'wrong', durationMs: 2 },
      hintsUsed: 0,
    });
    expect(wrongGrade.allPassed).toBe(false);
    expect(wrongGrade.wrongLineNumber).toBe(1);
    expect(wrongGrade.feedback).toBe('위에서 1번째 줄을 다시 볼까요?');

    // Correct order + matching output passes with 3 stars and awards coins via completeLessonProgress
    const assembled = assemblePuzzleCode(puzzle, puzzle.solutionOrder);
    expect(assembled.split('\n')).toHaveLength(puzzle.solutionOrder.length);

    const passGrade = gradePuzzleRun({
      puzzle,
      placedIds: puzzle.solutionOrder,
      runResult: { ok: true, stdout: puzzle.expectedOutput, durationMs: 2 },
      hintsUsed: 0,
    });
    expect(passGrade.allPassed).toBe(true);
    expect(passGrade.stars).toBe(3);

    const start = createDefaultProgress(new Date('2026-05-01T10:00:00'));
    const outcome = completeLessonProgress(start, {
      lesson: puzzleLesson,
      stars: 3,
      hintsUsed: 0,
      durationSec: 120,
      now: new Date('2026-05-01T10:00:00'),
    });
    expect(outcome.reward.coins).toBeGreaterThanOrEqual(
      ECONOMY.puzzleCoins.base + 3 * ECONOMY.puzzleCoins.perStar,
    );
    expect(outcome.nextProgress.completed[puzzleLesson.id]?.stars).toBe(3);
  });
});
