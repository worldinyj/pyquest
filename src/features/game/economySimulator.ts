import { CHAPTER_META } from '@/data/curriculum';
import { ECONOMY } from '@/data/economy';
import { SHOP_ITEMS } from '@/data/shop';
import { openChest } from '@/features/game/chestEngine';
import { purchaseShopItem } from '@/features/game/islandActions';
import {
  applyQuestEvent,
  claimQuestReward,
  syncQuestsForDate,
} from '@/features/game/questEngine';
import { saveProjectToGallery } from '@/features/project/projectEngine';
import { completeLessonProgress } from '@/features/progress/rewards';
import { createDefaultProgress, type Lesson } from '@/lib/schema';

export interface DailyEconomySnapshot {
  day: number;
  coinsEarnedToday: number;
  cumulativeCoinsEarned: number;
  walletCoins: number;
  gems: number;
  level: number;
  unlockedSlots: number;
  eggs: number;
  itemsOwned: number;
  totalSpent: number;
}

export interface EconomySimulationReport {
  days: number;
  avgDailyCoins: number;
  totalCoinsEarned: number;
  totalCoinsSpent: number;
  finalWalletCoins: number;
  finalGems: number;
  finalLevel: number;
  finalUnlockedSlots: number;
  totalEggsEarned: number;
  totalItemsOwned: number;
  shopCatalogTotal: number;
  day1CoinsEarned: number;
  firstPurchaseDay: number | null;
  firstRareReachDay: number | null;
  firstEpicReachDay: number | null;
  firstEggDay: number | null;
  allMvpItemsOwnedDay: number | null;
  milestones: Record<number, DailyEconomySnapshot>;
}

function makeSyntheticLesson(day: number): Lesson {
  const meta =
    CHAPTER_META.find((c) => day >= c.startDay && day <= c.endDay) ??
    CHAPTER_META[CHAPTER_META.length - 1];
  const dayInWeek = ((day - 1) % 7) + 1;
  const isBoss = day === meta.endDay && day < 365;
  const type: Lesson['type'] =
    day === 365
      ? 'graduation'
      : dayInWeek <= 5
        ? 'learn'
        : dayInWeek === 6
          ? 'review'
          : 'project';

  return {
    id: `d${String(day).padStart(3, '0')}`,
    day,
    chapter: meta.chapter,
    week: Math.min(52, Math.ceil(day / 7)),
    type,
    title: `Day ${day}`,
    goal: '시뮬레이션 레슨',
    explain: { blocks: [{ kind: 'text', body: '설명' }] },
    example: { code: 'print(1)', expectedOutput: '1' },
    practice: {
      instruction: '실습',
      starterCode: 'print(0)',
      missions: [{ id: 'm1', label: '미션' }],
      checks: [],
      hints: ['힌트1', '힌트2', '힌트3'],
      solution: 'print(1)',
    },
    project:
      type === 'project'
        ? {
            level: isBoss ? 'extend' : 'remix',
            baseCode: 'print(1)',
            remixSlots: [{ line: 1, label: '슬롯' }],
            showcase: { kind: 'text', title: '작품' },
            isBoss,
          }
        : undefined,
  };
}

/**
 * 02_TRD §4.6 / T-156 365일 경제 시뮬레이터
 * 가정: 매일 1레슨(평균 ★2~3, 주 1회 프로젝트 + 갤러리 저장) + 일일/주간 퀘스트 + 보물상자 개봉 + 상점 순차 구매
 */
export function simulate365Days(
  options: { seed?: number; averageStarsPattern?: Array<1 | 2 | 3> } = {},
): EconomySimulationReport {
  const startDate = new Date('2026-01-01T10:00:00');
  let progress = createDefaultProgress(startDate);
  progress = {
    ...progress,
    game: {
      ...progress.game,
      seed: options.seed ?? 20260101,
    },
  };

  const starPattern: Array<1 | 2 | 3> = options.averageStarsPattern ?? [
    3, 3, 2, 3, 2, 3, 3,
  ];
  const cheapestItemPrice = Math.min(...SHOP_ITEMS.map((i) => i.price));
  const cheapestRarePrice = Math.min(
    ...SHOP_ITEMS.filter((i) => i.rarity === 'R').map((i) => i.price),
  );
  const cheapestEpicPrice = Math.min(
    ...SHOP_ITEMS.filter((i) => i.rarity === 'E').map((i) => i.price),
  );
  const shopCatalogTotal = SHOP_ITEMS.reduce((sum, item) => sum + item.price, 0);
  const sortedShopByPrice = [...SHOP_ITEMS].sort((a, b) => a.price - b.price);

  let cumulativeCoinsEarned = 0;
  let totalCoinsSpent = 0;
  let day1CoinsEarned = 0;
  let firstPurchaseDay: number | null = null;
  let firstRareReachDay: number | null = null;
  let firstEpicReachDay: number | null = null;
  let firstEggDay: number | null = null;
  let allMvpItemsOwnedDay: number | null = null;

  const milestoneDays = new Set([1, 3, 7, 14, 28, 56, 180, 365]);
  const milestones: Record<number, DailyEconomySnapshot> = {};

  for (let day = 1; day <= 365; day += 1) {
    const now = new Date(startDate.getTime() + (day - 1) * 24 * 60 * 60 * 1000);
    progress = {
      ...progress,
      game: syncQuestsForDate(progress.game, now),
    };

    const coinsBeforeDay = progress.game.wallet.coins;
    const lesson = makeSyntheticLesson(day);
    const stars = starPattern[(day - 1) % starPattern.length];
    const hintsUsed = stars === 3 ? 0 : 1;

    // 1) Simulate 3 successful runs during the lesson + occasional error fix
    for (let r = 0; r < 3; r += 1) {
      progress = applyQuestEvent(
        progress,
        { type: 'run.success', amount: 1 },
        now,
      ).nextProgress;
    }
    if (day % 2 === 0) {
      progress = applyQuestEvent(
        progress,
        { type: 'error.fixed', amount: 1 },
        now,
      ).nextProgress;
    }

    // 2) Complete today's lesson
    const lessonOutcome = completeLessonProgress(progress, {
      lesson,
      stars,
      hintsUsed,
      durationSec: 480,
      comboCount: 1,
      now,
    });
    progress = lessonOutcome.nextProgress;

    // 3) Save project to gallery on Day 7 of each week
    if (lesson.type === 'project') {
      progress = saveProjectToGallery(
        progress,
        lesson,
        `print("day ${day} remix")`,
        now,
      ).nextProgress;
    }

    // 4) Claim completed daily & weekly quests
    for (const q of progress.game.quests.daily) {
      if (q.progress >= q.goal && !q.claimed) {
        progress = claimQuestReward(progress, 'daily', q.id, now).nextProgress;
      }
    }
    for (const q of progress.game.quests.weekly) {
      if (q.progress >= q.goal && !q.claimed) {
        progress = claimQuestReward(progress, 'weekly', q.id, now).nextProgress;
      }
    }

    // 5) Open any waiting chests
    while (progress.game.chests.length > 0) {
      const chest = progress.game.chests[0];
      const opened = openChest(progress.game, chest.tier, chest.id);
      progress = {
        ...progress,
        game: opened.game,
      };
    }

    const coinsEarnedToday = progress.game.wallet.coins - coinsBeforeDay;
    cumulativeCoinsEarned += Math.max(0, coinsEarnedToday);

    if (day === 1) {
      day1CoinsEarned = coinsEarnedToday;
    }
    if (firstRareReachDay === null && cumulativeCoinsEarned >= cheapestRarePrice) {
      firstRareReachDay = day;
    }
    if (firstEpicReachDay === null && cumulativeCoinsEarned >= cheapestEpicPrice) {
      firstEpicReachDay = day;
    }
    if (firstEggDay === null && progress.game.eggs > 0) {
      firstEggDay = day;
    }

    // 6) Simulate steady island shopping (buy next affordable unowned item)
    for (const item of sortedShopByPrice) {
      const owned = (progress.game.inventory[item.id] ?? 0) > 0;
      if (!owned && progress.game.wallet.coins >= item.price) {
        const bought = purchaseShopItem(progress, item.id, now.getTime());
        if (bought.ok) {
          progress = bought.nextProgress;
          totalCoinsSpent += item.price;
          if (firstPurchaseDay === null) {
            firstPurchaseDay = day;
          }
          break; // Buy at most 1 item/day for realistic pacing
        }
      }
    }

    const itemsOwned = Object.values(progress.game.inventory).filter(
      (count) => count > 0,
    ).length;

    if (allMvpItemsOwnedDay === null && itemsOwned >= SHOP_ITEMS.length) {
      allMvpItemsOwnedDay = day;
    }

    if (milestoneDays.has(day)) {
      milestones[day] = {
        day,
        coinsEarnedToday,
        cumulativeCoinsEarned,
        walletCoins: progress.game.wallet.coins,
        gems: progress.game.wallet.gems,
        level: progress.game.wallet.level,
        unlockedSlots: progress.game.island.unlockedSlots,
        eggs: progress.game.eggs,
        itemsOwned,
        totalSpent: totalCoinsSpent,
      };
    }
  }

  // Fallback check if day 1 already afforded cheapest item even before shopping
  if (firstPurchaseDay === null && day1CoinsEarned >= cheapestItemPrice) {
    firstPurchaseDay = 1;
  }

  return {
    days: 365,
    avgDailyCoins: Math.round((cumulativeCoinsEarned / 365) * 10) / 10,
    totalCoinsEarned: cumulativeCoinsEarned,
    totalCoinsSpent,
    finalWalletCoins: progress.game.wallet.coins,
    finalGems: progress.game.wallet.gems,
    finalLevel: progress.game.wallet.level,
    finalUnlockedSlots: progress.game.island.unlockedSlots,
    totalEggsEarned: progress.game.eggs,
    totalItemsOwned: Object.values(progress.game.inventory).filter((c) => c > 0)
      .length,
    shopCatalogTotal,
    day1CoinsEarned,
    firstPurchaseDay,
    firstRareReachDay,
    firstEpicReachDay,
    firstEggDay,
    allMvpItemsOwnedDay,
    milestones,
  };
}

export function getEconomyBalanceSummary(report: EconomySimulationReport): {
  inTargetDailyBand: boolean;
  targetBand: [number, number];
  recommendation: string;
} {
  const targetBand: [number, number] = [55, 70];
  const inTargetDailyBand =
    report.avgDailyCoins >= targetBand[0] &&
    report.avgDailyCoins <= targetBand[1];

  const recommendation = inTargetDailyBand
    ? `일 평균 ${report.avgDailyCoins}🪙로 02_TRD §4.6 목표(55~70🪙/일) 구간에 정확히 부합합니다.`
    : report.avgDailyCoins > targetBand[1]
      ? `일 평균 ${report.avgDailyCoins}🪙로 목표(55~70🪙)보다 다소 높습니다. 릴리스 1.1에서 상점 소품 확장(Ch3~12)과 펫 알(200🪙) 소비처를 추가하거나 ECONOMY.questCoins를 8🪙로 미세 조정하는 것을 권장합니다.`
      : `일 평균 ${report.avgDailyCoins}🪙로 목표(55~70🪙)보다 낮습니다. ECONOMY.lessonCoins[3] 또는 일일 상자 코인을 +5~10🪙 상향하는 것을 권장합니다.`;

  return {
    inTargetDailyBand,
    targetBand,
    recommendation,
  };
}

export { ECONOMY };
