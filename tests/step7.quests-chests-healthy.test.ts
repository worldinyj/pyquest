import { describe, expect, it } from 'vitest';
import { ECONOMY } from '@/data/economy';
import { REGIONS } from '@/data/regions';
import { SHOP_ITEMS } from '@/data/shop';
import { openChest } from '@/features/game/chestEngine';
import {
  checkReturnWelcome,
  grantWelcomeChest,
} from '@/features/game/healthyUse';
import {
  applyQuestEvent,
  claimQuestReward,
  generateDailyQuests,
  syncQuestsForDate,
} from '@/features/game/questEngine';
import { createDefaultGameState, createDefaultProgress } from '@/lib/schema';

describe('Step 7 — Quests, Seeded Chest Engine, Regions & Healthy Use', () => {
  it('deterministically generates 3 daily quests by date and regenerates cleanly on a new date', () => {
    const qA = generateDailyQuests('2026-05-10');
    const qB = generateDailyQuests('2026-05-10');
    expect(qA).toHaveLength(3);
    expect(qA.map((q) => q.id)).toEqual(qB.map((q) => q.id));

    const gameDay1 = syncQuestsForDate(
      createDefaultGameState(new Date(2026, 4, 10, 9, 0)),
      new Date(2026, 4, 10, 9, 0),
    );
    expect(gameDay1.quests.daily).toHaveLength(3);
    expect(gameDay1.quests.weekly).toHaveLength(3);

    // Date rolls to next day without any penalty
    const gameDay2 = syncQuestsForDate(gameDay1, new Date(2026, 4, 11, 9, 0));
    expect(gameDay2.quests.date).toBe('2026-05-11');
    expect(gameDay2.quests.daily.every((q) => q.progress === 0)).toBe(true);
    expect(gameDay2.wallet.coins).toBe(gameDay1.wallet.coins);
  });

  it('progresses daily quests via events, claims coins once, and caps daily chests at 2', () => {
    const now = new Date(2026, 4, 10, 14, 0);
    let progress = createDefaultProgress(now);
    progress = {
      ...progress,
      game: {
        ...syncQuestsForDate(progress.game, now),
        quests: {
          ...syncQuestsForDate(progress.game, now).quests,
          daily: [
            { id: 'daily-lesson-1', progress: 0, goal: 1, claimed: false },
            { id: 'daily-no-hint', progress: 0, goal: 1, claimed: false },
            { id: 'daily-run-3', progress: 0, goal: 3, claimed: false },
          ],
        },
      },
    };

    // 3 successful runs complete daily-run-3
    for (let i = 0; i < 3; i += 1) {
      progress = applyQuestEvent(
        progress,
        { type: 'run.success', amount: 1 },
        now,
      ).nextProgress;
    }
    expect(
      progress.game.quests.daily.find((q) => q.id === 'daily-run-3')?.progress,
    ).toBe(3);

    // Claiming quest reward grants coins exactly once
    const claim1 = claimQuestReward(progress, 'daily', 'daily-run-3', now);
    expect(claim1.coinsAwarded).toBe(10);
    expect(claim1.nextProgress.game.wallet.coins).toBe(10);
    const claim2 = claimQuestReward(
      claim1.nextProgress,
      'daily',
      'daily-run-3',
      now,
    );
    expect(claim2.coinsAwarded).toBe(0);

    // Completing lesson with 0 hints completes the remaining 2 daily quests -> grants daily chest
    const afterLesson = applyQuestEvent(
      claim1.nextProgress,
      {
        type: 'lesson.completed',
        amount: 1,
        meta: { hintsUsed: 0, stars: 3, streakIncreased: true },
      },
      now,
    );
    expect(afterLesson.chestAwarded).toBe('daily');
    expect(afterLesson.nextProgress.game.chests).toHaveLength(1);
    expect(afterLesson.nextProgress.game.dailyLedger.chestsEarned).toBe(1);
    expect(afterLesson.nextProgress.game.dailyLedger.chestsEarned).toBeLessThanOrEqual(
      ECONOMY.maxChestsPerDay,
    );
  });

  it('uses deterministic seeded RNG for openChest, enforces pity guarantees, and converts duplicate items to 50% coins', () => {
    const base = createDefaultGameState(new Date(2026, 4, 10));
    base.seed = 987654;

    const r1 = openChest(base, 'daily');
    const r2 = openChest(base, 'daily');
    expect(r1.drops).toEqual(r2.drops);
    expect(r1.game.seed).not.toBe(base.seed);

    // Daily pity: 6 consecutive egg misses -> next daily chest guarantees pet egg
    const dailyPityGame = {
      ...base,
      chestPity: { eggMiss: 6, rareMiss: 0 },
    };
    const dailyPityRes = openChest(dailyPityGame, 'daily');
    expect(dailyPityRes.pityTriggered).toBe(true);
    expect(dailyPityRes.drops[0].kind).toBe('pet_egg');
    expect(dailyPityRes.game.eggs).toBe(base.eggs + 1);
    expect(dailyPityRes.game.chestPity.eggMiss).toBe(0);

    // Weekly pity: 3 consecutive rare misses -> next weekly chest guarantees R+ item
    const weeklyPityGame = {
      ...base,
      chestPity: { eggMiss: 0, rareMiss: 3 },
    };
    const weeklyPityRes = openChest(weeklyPityGame, 'weekly');
    expect(weeklyPityRes.pityTriggered).toBe(true);
    expect(['R', 'E', 'L']).toContain(weeklyPityRes.drops[0].rarity);
    expect(weeklyPityRes.game.chestPity.rareMiss).toBe(0);

    // Duplicate shop item converts to 50% coins
    const allOwnedInventory: Record<string, number> = {};
    for (const item of SHOP_ITEMS) {
      allOwnedInventory[item.id] = 1;
    }
    const dupGame = {
      ...base,
      inventory: allOwnedInventory,
    };
    const welcomeDup = openChest(dupGame, 'welcome');
    const dupDrop = welcomeDup.drops.find((d) => d.kind === 'duplicate_coins');
    expect(dupDrop).toBeDefined();
    if (dupDrop && dupDrop.kind === 'duplicate_coins') {
      expect(dupDrop.coins).toBe(Math.max(10, Math.round(dupDrop.item.price * 0.5)));
    }
  });

  it('provides all 12 regions and triggers welcome chest after 3+ days away without duplicates', () => {
    expect(REGIONS).toHaveLength(12);
    expect(REGIONS[0].id).toBe('region-01');
    expect(REGIONS[11].id).toBe('region-12');

    const base = createDefaultProgress(new Date(2026, 4, 1));
    const studiedProgress = {
      ...base,
      completed: {
        d001: {
          stars: 3 as const,
          hintsUsed: 0,
          completedAt: new Date(2026, 4, 1).toISOString(),
          durationSec: 120,
        },
      },
      streak: { count: 1, lastDate: '2026-05-01' },
    };

    // 2 days away -> not yet
    expect(
      checkReturnWelcome(studiedProgress, new Date(2026, 4, 3)).shouldWelcome,
    ).toBe(false);

    // 3 days away -> welcome!
    const status = checkReturnWelcome(studiedProgress, new Date(2026, 4, 4));
    expect(status.shouldWelcome).toBe(true);
    expect(status.daysAway).toBe(3);

    const granted = grantWelcomeChest(studiedProgress, new Date(2026, 4, 4));
    expect(granted.nextProgress.game.chests.some((c) => c.tier === 'welcome')).toBe(
      true,
    );
    // Does not trigger twice on the same return day
    expect(
      checkReturnWelcome(granted.nextProgress, new Date(2026, 4, 4))
        .shouldWelcome,
    ).toBe(false);
  });
});
