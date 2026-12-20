import { describe, expect, it } from 'vitest';
import { chapter01Lessons } from '@/data/curriculum/chapter-01';
import {
  applyXpGain,
  ECONOMY,
  getDailyDecayMultiplier,
} from '@/data/economy';
import { getRegionSetItemIds, SHOP_ITEMS } from '@/data/shop';
import {
  moveIslandItem,
  placeIslandItem,
  purchaseShopItem,
  removeIslandItem,
  undoShopPurchase,
} from '@/features/game/islandActions';
import { applyReward, grantReward } from '@/features/game/rewardEngine';
import { completeLessonProgress } from '@/features/progress/rewards';
import { createDefaultProgress } from '@/lib/schema';

describe('Step 6 — Economy, RewardEngine, Shop & Island', () => {
  const day1 = chapter01Lessons[0];
  const day2 = chapter01Lessons[1];
  const day3 = chapter01Lessons[2];

  it('defines ECONOMY constants and computes level XP and island slots accurately', () => {
    expect(ECONOMY.lessonCoins).toEqual({ 1: 20, 2: 25, 3: 30 });
    expect(ECONOMY.replayCoins).toBe(5);
    expect(ECONOMY.firstLessonBonus).toBe(30);
    expect(ECONOMY.dailyDecay).toEqual([1, 0.5, 0.2]);

    expect(ECONOMY.levelXp(1)).toBe(40);
    expect(ECONOMY.levelXp(3)).toBe(120);

    expect(ECONOMY.slots(1)).toBe(6);
    expect(ECONOMY.slots(2)).toBe(8);
    expect(ECONOMY.slots(10)).toBe(24);
    expect(ECONOMY.slots(20)).toBe(24);

    expect(getDailyDecayMultiplier(0)).toBe(1);
    expect(getDailyDecayMultiplier(1)).toBe(0.5);
    expect(getDailyDecayMultiplier(2)).toBe(0.2);
    expect(getDailyDecayMultiplier(5)).toBe(0.2);

    const lvl = applyXpGain(1, 35, 10);
    expect(lvl.level).toBe(2);
    expect(lvl.xp).toBe(5);
    expect(lvl.leveledUp).toBe(true);
    expect(lvl.unlockedSlots).toBe(8);
  });

  it('grants first-lesson bonus (+30) on Day 1 first clear so first purchase is guaranteed', () => {
    const now = new Date(2026, 4, 1, 15, 0, 0);
    const fresh = createDefaultProgress(now);

    const bundle3 = grantReward({
      lesson: day1,
      stars: 3,
      isFirstClear: true,
      isVeryFirstLesson: true,
      game: fresh.game,
      now,
    });
    expect(bundle3.baseCoins).toBe(30);
    expect(bundle3.firstLessonBonus).toBe(30);
    expect(bundle3.coins).toBe(60);
    expect(bundle3.xp).toBe(10);
    expect(bundle3.decayMultiplier).toBe(1);

    const bundle1 = grantReward({
      lesson: day1,
      stars: 1,
      isFirstClear: true,
      isVeryFirstLesson: true,
      game: fresh.game,
      now,
    });
    expect(bundle1.coins).toBe(50);

    // Even with 1★ on Day 1, player can buy starter items (price 30~50)
    const affordableOnDay1 = SHOP_ITEMS.filter((i) => i.price <= bundle1.coins);
    expect(affordableOnDay1.length).toBeGreaterThanOrEqual(4);
  });

  it('applies daily decay (1 -> 0.5 -> 0.2), replay rewards, and combo XP', () => {
    const now = new Date(2026, 4, 2, 16, 0, 0);
    const base = createDefaultProgress(now);

    // 1st lesson today (Day 1)
    const r1 = completeLessonProgress(base, {
      lesson: day1,
      stars: 3,
      hintsUsed: 0,
      durationSec: 120,
      now,
    });
    expect(r1.reward.decayMultiplier).toBe(1);
    expect(r1.reward.coins).toBe(60); // 30 + 30 first bonus
    expect(r1.nextProgress.game.wallet.coins).toBe(60);

    // 2nd lesson today (Day 2) -> 0.5x decay, with combo=2 (+4 XP before decay)
    const r2 = completeLessonProgress(r1.nextProgress, {
      lesson: day2,
      stars: 2,
      hintsUsed: 1,
      durationSec: 150,
      comboCount: 2,
      now,
    });
    expect(r2.reward.decayMultiplier).toBe(0.5);
    expect(r2.reward.coins).toBe(Math.round(25 * 0.5)); // 13
    expect(r2.reward.comboBonusXp).toBe(4);
    expect(r2.reward.xp).toBe(Math.round((10 + 4) * 0.5)); // 7

    // 3rd lesson today (Day 3) -> 0.2x decay
    const r3 = completeLessonProgress(r2.nextProgress, {
      lesson: day3,
      stars: 3,
      hintsUsed: 0,
      durationSec: 100,
      now,
    });
    expect(r3.reward.decayMultiplier).toBe(0.2);
    expect(r3.reward.coins).toBe(Math.round(30 * 0.2)); // 6

    // Replay of Day 1 on a fresh day -> replayCoins = 5, xp = 0
    const nextDay = new Date(2026, 4, 3, 16, 0, 0);
    const replayBundle = grantReward({
      lesson: day1,
      stars: 3,
      isFirstClear: false,
      isVeryFirstLesson: false,
      game: r3.nextProgress.game,
      now: nextDay,
    });
    expect(replayBundle.coins).toBe(5);
    expect(replayBundle.xp).toBe(0);
  });

  it('expands island unlockedSlots when XP causes a level-up', () => {
    const now = new Date(2026, 4, 5, 10, 0, 0);
    let progress = createDefaultProgress(now);
    progress = {
      ...progress,
      game: {
        ...progress.game,
        wallet: { ...progress.game.wallet, level: 1, xp: 35 },
      },
    };

    const bundle = grantReward({
      lesson: day2,
      stars: 3,
      isFirstClear: true,
      isVeryFirstLesson: false,
      game: progress.game,
      now,
    });
    expect(bundle.levelUp).toBe(2);

    const updated = applyReward(progress, bundle);
    expect(updated.game.wallet.level).toBe(2);
    expect(updated.game.wallet.xp).toBe(5);
    expect(updated.game.island.unlockedSlots).toBe(8);
  });

  it('has 24 valid unique shop items covering prices 30~400 and Ch1~Ch2 region sets', () => {
    expect(SHOP_ITEMS).toHaveLength(24);
    const ids = new Set(SHOP_ITEMS.map((item) => item.id));
    expect(ids.size).toBe(24);

    for (const item of SHOP_ITEMS) {
      expect(item.price).toBeGreaterThanOrEqual(30);
      expect(item.price).toBeLessThanOrEqual(400);
      expect(['C', 'R', 'E', 'L']).toContain(item.rarity);
      expect(item.art.emoji.length).toBeGreaterThan(0);
    }

    expect(getRegionSetItemIds('region-01').length).toBe(4);
    expect(getRegionSetItemIds('region-02').length).toBe(4);
  });

  it('supports Day 1 purchase -> island place -> move -> recall -> 5s Undo rollback', () => {
    const now = new Date(2026, 4, 1, 18, 0, 0);
    const base = createDefaultProgress(now);

    // Day 1 completion gives 60 coins
    const completed = completeLessonProgress(base, {
      lesson: day1,
      stars: 3,
      hintsUsed: 0,
      durationSec: 90,
      now,
    });
    expect(completed.nextProgress.game.wallet.coins).toBe(60);

    // Cannot buy expensive item (400 coins)
    const tooExpensive = purchaseShopItem(
      completed.nextProgress,
      'house-star-observatory',
      1000,
    );
    expect(tooExpensive.ok).toBe(false);
    if (!tooExpensive.ok) {
      expect(tooExpensive.reason).toBe('insufficient-coins');
      expect(tooExpensive.shortfall).toBe(340);
    }

    // Buy Ch1 starter sign (30 coins)
    const bought = purchaseShopItem(
      completed.nextProgress,
      'ch1-hello-sign',
      1000,
    );
    expect(bought.ok).toBe(true);
    if (!bought.ok) return;

    expect(bought.nextProgress.game.wallet.coins).toBe(30);
    expect(bought.nextProgress.game.inventory['ch1-hello-sign']).toBe(1);
    expect(bought.newBadges).toContain('first-buy');

    // Place on slot 0
    const placed = placeIslandItem(bought.nextProgress, 0, 'ch1-hello-sign');
    expect(placed.game.island.slots['slot-0']).toBe('ch1-hello-sign');

    // Locked slot 10 cannot be placed at Lv.1 (6 unlocked slots)
    const blockedPlace = placeIslandItem(placed, 10, 'ch1-hello-sign');
    expect(blockedPlace.game.island.slots['slot-10']).toBeUndefined();

    // Move from slot 0 -> slot 2
    const moved = moveIslandItem(placed, 0, 2);
    expect(moved.game.island.slots['slot-0']).toBeNull();
    expect(moved.game.island.slots['slot-2']).toBe('ch1-hello-sign');

    // Recall from slot 2
    const recalled = removeIslandItem(moved, 2);
    expect(recalled.game.island.slots['slot-2']).toBeNull();

    // Undo purchase within 5 seconds rolls back coins & removes item
    const undone = undoShopPurchase(moved, bought.receipt, 3500);
    expect(undone.ok).toBe(true);
    expect(undone.nextProgress.game.wallet.coins).toBe(60);
    expect(undone.nextProgress.game.inventory['ch1-hello-sign']).toBeUndefined();
    expect(undone.nextProgress.game.island.slots['slot-2']).toBeNull();

    // Undo after > 5.5s is rejected
    const expiredUndo = undoShopPurchase(moved, bought.receipt, 8000);
    expect(expiredUndo.ok).toBe(false);
  });
});
