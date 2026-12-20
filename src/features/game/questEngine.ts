import { CHAPTER_META } from '@/data/curriculum';
import { ECONOMY } from '@/data/economy';
import {
  DAILY_QUEST_POOL,
  getQuestDefinition,
  WEEKLY_QUEST_DEFS,
  type QuestDifficulty,
} from '@/data/quests';
import type { QuestEvent } from '@/features/game/rewardEngine';
import { getLocalDateKey, getLocalWeekKey } from '@/lib/date';
import type { ChestTier, GameState, Lesson, Progress, QuestState } from '@/lib/schema';

/* ==========================================================================
   02_TRD §6.10 Quest Engine (Event Bus + Date-Seeded Generation)
   - 일일 3개(쉬움 1 · 보통 1 · 선택 1), 날짜 시드 생성, 못 해도 불이익 없음
   - 주간 3개(5일 학습 · 프로젝트 1개 · ★ 12개), 주 키(YYYY-Www) 재생성
   - 상자 일일 상한 ECONOMY.maxChestsPerDay(2개) 준수
   ========================================================================== */

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickDailyByDifficulty(
  dateKey: string,
  difficulty: QuestDifficulty,
): QuestState {
  const pool = DAILY_QUEST_POOL.filter((q) => q.difficulty === difficulty);
  const idx = hashString(`${dateKey}:${difficulty}`) % pool.length;
  const chosen = pool[idx];
  return {
    id: chosen.id,
    progress: 0,
    goal: chosen.goal,
    claimed: false,
  };
}

export function generateDailyQuests(dateKey: string): QuestState[] {
  return [
    pickDailyByDifficulty(dateKey, 'easy'),
    pickDailyByDifficulty(dateKey, 'medium'),
    pickDailyByDifficulty(dateKey, 'optional'),
  ];
}

export function generateWeeklyQuests(): QuestState[] {
  return WEEKLY_QUEST_DEFS.map((q) => ({
    id: q.id,
    progress: 0,
    goal: q.goal,
    claimed: false,
  }));
}

/**
 * 날짜/주차가 바뀌었거나 퀘스트가 비어 있으면 자동 재생성 (불이익 없음)
 */
export function syncQuestsForDate(
  game: GameState,
  now: Date = new Date(),
): GameState {
  const today = getLocalDateKey(now);
  const weekKey = getLocalWeekKey(now);

  const needsDaily = game.quests.date !== today || game.quests.daily.length === 0;
  const needsWeekly =
    game.quests.weekKey !== weekKey || game.quests.weekly.length === 0;
  const needsLedger = game.dailyLedger.date !== today;

  if (!needsDaily && !needsWeekly && !needsLedger) {
    return game;
  }

  return {
    ...game,
    quests: {
      date: today,
      daily: needsDaily ? generateDailyQuests(today) : game.quests.daily,
      weekKey,
      weekly: needsWeekly ? generateWeeklyQuests() : game.quests.weekly,
    },
    dailyLedger: needsLedger
      ? { date: today, lessonsCompleted: 0, chestsEarned: 0 }
      : game.dailyLedger,
  };
}

function computeIncrement(
  quest: QuestState,
  event: QuestEvent,
  streakIncreasedToday: boolean,
): number {
  const def = getQuestDefinition(quest.id);
  if (!def || def.eventType !== event.type) return 0;

  if (def.requireNoHint && event.meta?.hintsUsed !== 0) {
    return 0;
  }
  if (def.requireThreeStars && event.meta?.stars !== 3) {
    return 0;
  }
  if (def.countUniqueDay) {
    return streakIncreasedToday ? 1 : 0;
  }
  if (def.countByStars) {
    const stars = Number(event.meta?.stars ?? 0);
    return Number.isFinite(stars) && stars > 0 ? stars : 0;
  }
  return Math.max(1, event.amount ?? 1);
}

export interface QuestEventOutcome {
  nextProgress: Progress;
  progressedIds: string[];
  newlyCompletedIds: string[];
  chestAwarded?: ChestTier;
}

/**
 * 학습 이벤트(lesson.completed, run.success, error.fixed, hint.used 등)를 퀘스트에 반영
 */
export function applyQuestEvent(
  prev: Progress,
  event: QuestEvent,
  now: Date = new Date(),
): QuestEventOutcome {
  const syncedGame = syncQuestsForDate(prev.game, now);
  const today = getLocalDateKey(now);
  const streakIncreasedToday = Boolean(event.meta?.streakIncreased);

  const progressedIds: string[] = [];
  const newlyCompletedIds: string[] = [];

  const updateList = (list: QuestState[]): QuestState[] =>
    list.map((q) => {
      if (q.progress >= q.goal) return q;
      const delta = computeIncrement(q, event, streakIncreasedToday);
      if (delta <= 0) return q;

      const nextVal = Math.min(q.goal, q.progress + delta);
      if (nextVal > q.progress) {
        progressedIds.push(q.id);
        if (nextVal >= q.goal) {
          newlyCompletedIds.push(q.id);
        }
      }
      return { ...q, progress: nextVal };
    });

  const nextDaily = updateList(syncedGame.quests.daily);
  const nextWeekly = updateList(syncedGame.quests.weekly);

  // 일일 퀘스트 3개 모두 완료 시 일일 보물상자 자동 지급 (일 상한 2개 준수)
  const allDailyComplete =
    nextDaily.length > 0 && nextDaily.every((q) => q.progress >= q.goal);
  const dailyChestId = `daily-${today}`;
  const alreadyHasDailyChest = syncedGame.chests.some(
    (c) => c.id === dailyChestId,
  );
  const canEarnChestToday =
    syncedGame.dailyLedger.chestsEarned < ECONOMY.maxChestsPerDay;

  let nextChests = syncedGame.chests;
  let chestsEarnedToday = syncedGame.dailyLedger.chestsEarned;
  let chestAwarded: ChestTier | undefined;

  if (allDailyComplete && !alreadyHasDailyChest && canEarnChestToday) {
    // 오늘 이미 일일 상자를 열었는지 추적하기 위해 dailyChestId 체크 + chestsEarned 체크
    // (오늘 하루 최대 2상자 제한 내에서 일일 퀘스트 최초 완주 시 1회 지급)
    const wasAllCompleteBefore =
      syncedGame.quests.daily.length > 0 &&
      syncedGame.quests.daily.every((q) => q.progress >= q.goal);

    if (!wasAllCompleteBefore) {
      nextChests = [
        ...nextChests,
        { id: dailyChestId, tier: 'daily', earnedAt: now.toISOString() },
      ];
      chestsEarnedToday += 1;
      chestAwarded = 'daily';
    }
  }

  // 주간 5일 학습 퀘스트 완료 시 주간 상자 지급
  const weekly5Days = nextWeekly.find((q) => q.id === 'weekly-5days');
  const prevWeekly5Days = syncedGame.quests.weekly.find(
    (q) => q.id === 'weekly-5days',
  );
  if (
    weekly5Days &&
    prevWeekly5Days &&
    prevWeekly5Days.progress < prevWeekly5Days.goal &&
    weekly5Days.progress >= weekly5Days.goal &&
    chestsEarnedToday < ECONOMY.maxChestsPerDay
  ) {
    const weeklyChestId = `weekly-${syncedGame.quests.weekKey}`;
    if (!nextChests.some((c) => c.id === weeklyChestId)) {
      nextChests = [
        ...nextChests,
        { id: weeklyChestId, tier: 'weekly', earnedAt: now.toISOString() },
      ];
      chestsEarnedToday += 1;
      chestAwarded = chestAwarded ?? 'weekly';
    }
  }

  return {
    nextProgress: {
      ...prev,
      game: {
        ...syncedGame,
        quests: {
          ...syncedGame.quests,
          daily: nextDaily,
          weekly: nextWeekly,
        },
        chests: nextChests,
        dailyLedger: {
          ...syncedGame.dailyLedger,
          chestsEarned: chestsEarnedToday,
        },
      },
    },
    progressedIds,
    newlyCompletedIds,
    chestAwarded,
  };
}

/**
 * 완료된 퀘스트 보상 코인 수령 (학습으로 달성한 퀘스트에 한해 1회 수령)
 */
export function claimQuestReward(
  prev: Progress,
  scope: 'daily' | 'weekly',
  questId: string,
  now: Date = new Date(),
): { nextProgress: Progress; coinsAwarded: number } {
  const syncedGame = syncQuestsForDate(prev.game, now);
  const targetList =
    scope === 'daily' ? syncedGame.quests.daily : syncedGame.quests.weekly;
  const target = targetList.find((q) => q.id === questId);

  if (!target || target.claimed || target.progress < target.goal) {
    return { nextProgress: prev, coinsAwarded: 0 };
  }

  const def = getQuestDefinition(questId);
  const rewardCoins = def?.rewardCoins ?? ECONOMY.questCoins;

  const updatedList = targetList.map((q) =>
    q.id === questId ? { ...q, claimed: true } : q,
  );

  return {
    nextProgress: {
      ...prev,
      game: {
        ...syncedGame,
        wallet: {
          ...syncedGame.wallet,
          coins: syncedGame.wallet.coins + rewardCoins,
        },
        quests: {
          ...syncedGame.quests,
          daily: scope === 'daily' ? updatedList : syncedGame.quests.daily,
          weekly: scope === 'weekly' ? updatedList : syncedGame.quests.weekly,
        },
      },
    },
    coinsAwarded: rewardCoins,
  };
}

/**
 * 챕터의 모든 레슨을 완료했을 때 다음 지역 해금 + 챕터 보물상자 + 💎5 지급
 */
export function checkChapterRegionUnlock(
  progress: Progress,
  lesson: Lesson,
  now: Date = new Date(),
): {
  nextProgress: Progress;
  unlockedRegionId?: string;
  chapterChestAwarded: boolean;
} {
  const meta = CHAPTER_META.find((c) => c.chapter === lesson.chapter);
  if (!meta) {
    return { nextProgress: progress, chapterChestAwarded: false };
  }

  for (let d = meta.startDay; d <= meta.endDay; d += 1) {
    const id = `d${String(d).padStart(3, '0')}`;
    if (!progress.completed[id]) {
      return { nextProgress: progress, chapterChestAwarded: false };
    }
  }

  const nextChapter = Math.min(12, meta.chapter + 1);
  const nextRegionId = `region-${String(nextChapter).padStart(2, '0')}`;
  if (progress.game.regions.includes(nextRegionId)) {
    return { nextProgress: progress, chapterChestAwarded: false };
  }

  const chestId = `chapter-${meta.chapter}`;
  const alreadyHasChest = progress.game.chests.some((c) => c.id === chestId);

  return {
    nextProgress: {
      ...progress,
      game: {
        ...progress.game,
        wallet: {
          ...progress.game.wallet,
          gems: progress.game.wallet.gems + ECONOMY.chapterGems,
        },
        regions: [...progress.game.regions, nextRegionId],
        island: {
          ...progress.game.island,
          theme: nextRegionId,
        },
        chests: alreadyHasChest
          ? progress.game.chests
          : [
              ...progress.game.chests,
              { id: chestId, tier: 'chapter', earnedAt: now.toISOString() },
            ],
      },
    },
    unlockedRegionId: nextRegionId,
    chapterChestAwarded: !alreadyHasChest,
  };
}
