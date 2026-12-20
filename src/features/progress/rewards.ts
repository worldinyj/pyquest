import { CHAPTER_META } from '@/data/curriculum';
import { PET_SETS, STANDARD_PET_IDS } from '@/data/pets';
import { getRegionSetItemIds } from '@/data/shop';
import {
  applyQuestEvent,
  checkChapterRegionUnlock,
} from '@/features/game/questEngine';
import {
  applyReward,
  grantReward,
  type RewardBundle,
} from '@/features/game/rewardEngine';
import { updateStreak } from '@/features/progress/streak';
import { getLocalDateKey } from '@/lib/date';
import type { ChestTier, Lesson, Progress } from '@/lib/schema';

function formatDayId(day: number): string {
  return `d${String(day).padStart(3, '0')}`;
}

/**
 * 02_TRD §6.7 배지 판정 순수 함수 — 새로 획득한 배지 ID 배열 반환
 */
export function evaluateBadges(progress: Progress): string[] {
  const owned = new Set(progress.badges);
  const newlyEarned: string[] = [];

  const award = (badgeId: string) => {
    if (!owned.has(badgeId)) {
      owned.add(badgeId);
      newlyEarned.push(badgeId);
    }
  };

  const completedEntries = Object.entries(progress.completed);
  const completedKeys = new Set(completedEntries.map(([id]) => id));

  // Day 1 첫 인사
  if (completedKeys.has('d001')) {
    award('first-print');
  }

  // Ch2 첫 변수 (Day 29~56)
  if (
    completedEntries.some(([id]) => {
      const day = Number(id.replace(/^d/, ''));
      return day >= 29 && day <= 56;
    })
  ) {
    award('first-var');
  }

  // Ch3 첫 if (Day 57~84)
  if (
    completedEntries.some(([id]) => {
      const day = Number(id.replace(/^d/, ''));
      return day >= 57 && day <= 84;
    })
  ) {
    award('first-if');
  }

  // Ch4 첫 for (Day 85~119)
  if (
    completedEntries.some(([id]) => {
      const day = Number(id.replace(/^d/, ''));
      return day >= 85 && day <= 119;
    })
  ) {
    award('first-loop');
  }

  // 연속 출석 배지
  if (progress.streak.count >= 7) {
    award('streak-7');
  }
  if (progress.streak.count >= 30) {
    award('streak-30');
  }

  // 힌트 없이 10회 통과
  const noHintCount = completedEntries.filter(
    ([, record]) => record.hintsUsed === 0,
  ).length;
  if (noHintCount >= 10) {
    award('no-hint-10');
  }

  // 챕터 정복 배지 (1~12)
  for (const meta of CHAPTER_META) {
    let allDone = true;
    for (let d = meta.startDay; d <= meta.endDay; d += 1) {
      if (!completedKeys.has(formatDayId(d))) {
        allDone = false;
        break;
      }
    }
    if (allDone) {
      award(`chapter-${meta.chapter}`);
    }
  }

  // Day 365 졸업
  if (completedKeys.has('d365')) {
    award('graduate');
  }

  // 게임화 배지 (Step 6): 첫 소품 구매, 섬 레벨 5, 지역 세트 완성
  const ownedItemCount = Object.values(progress.game.inventory).reduce(
    (sum, count) => sum + (count > 0 ? 1 : 0),
    0,
  );
  if (ownedItemCount >= 1) {
    award('first-buy');
  }
  if (progress.game.wallet.level >= 5) {
    award('island-lv5');
  }

  for (const regionId of ['region-01', 'region-02'] as const) {
    const setIds = getRegionSetItemIds(regionId);
    if (
      setIds.length > 0 &&
      setIds.every((itemId) => (progress.game.inventory[itemId] ?? 0) > 0)
    ) {
      award('set-region');
      break;
    }
  }

  // 프로젝트 갤러리 10개 저장 배지
  if (progress.gallery.length >= 10) {
    award('project-10');
  }

  // 코드 펫 수집 & 세트 완성 배지 (Step 11: T-160, T-166)
  const ownedStandardPets = STANDARD_PET_IDS.filter((id) =>
    Boolean(progress.game.pets[id]),
  ).length;
  if (ownedStandardPets >= 5) {
    award('pet-5');
  }
  if (ownedStandardPets >= STANDARD_PET_IDS.length) {
    award('pet-all');
  }
  for (const petSet of PET_SETS) {
    if (petSet.petIds.every((id) => Boolean(progress.game.pets[id]))) {
      award(petSet.badgeId);
    }
  }

  // 코드 퍼즐 20개 완료 배지 (pz- 로 시작하는 완료 기록 집계)
  const completedPuzzles = completedEntries.filter(([id]) =>
    id.startsWith('pz-'),
  ).length;
  if (completedPuzzles >= 20) {
    award('puzzle-20');
  }

  return newlyEarned;
}

export interface CompleteLessonInput {
  lesson: Lesson;
  stars: 1 | 2 | 3;
  hintsUsed: number;
  durationSec: number;
  comboCount?: number;
  now?: Date;
}

export interface CompleteLessonOutcome {
  nextProgress: Progress;
  isFirstClear: boolean;
  newBadges: string[];
  streakIncreased: boolean;
  shieldUsed: boolean;
  lessonsCompletedToday: number;
  reward: RewardBundle;
  newlyCompletedQuestIds: string[];
  earnedChests: Array<{ id: string; tier: ChestTier }>;
  unlockedRegionId?: string;
}

/**
 * 02_TRD §6.7, §6.9, §6.10 레슨 완료 순수 처리:
 * completed 기록, currentDay 갱신, totalStars 합산, 연속 출석,
 * 코인/XP 보상 지급, 퀘스트 이벤트 반영, 챕터 지역 해금/상자, 배지 판정
 */
export function completeLessonProgress(
  prev: Progress,
  input: CompleteLessonInput,
): CompleteLessonOutcome {
  const now = input.now ?? new Date();
  const today = getLocalDateKey(now);
  const prevRecord = prev.completed[input.lesson.id];
  const isFirstClear = !prevRecord;
  const isVeryFirstLesson = Object.keys(prev.completed).length === 0;

  // 일일 감쇠는 이번 완료 이전의 오늘 완료 수를 기준으로 계산
  const reward = grantReward({
    lesson: input.lesson,
    stars: input.stars,
    isFirstClear,
    game: prev.game,
    now,
    comboCount: input.comboCount,
    isVeryFirstLesson,
  });

  const bestStars = prevRecord
    ? (Math.max(prevRecord.stars, input.stars) as 1 | 2 | 3)
    : input.stars;
  const bestHints = prevRecord
    ? Math.min(prevRecord.hintsUsed, input.hintsUsed)
    : input.hintsUsed;

  const nextCompleted: Progress['completed'] = {
    ...prev.completed,
    [input.lesson.id]: {
      stars: bestStars,
      hintsUsed: bestHints,
      completedAt: now.toISOString(),
      durationSec: Math.max(0, Math.round(input.durationSec)),
    },
  };

  const totalStars = Object.values(nextCompleted).reduce(
    (sum, item) => sum + item.stars,
    0,
  );

  const nextCurrentDay =
    input.lesson.day === prev.currentDay
      ? Math.min(365, prev.currentDay + 1)
      : prev.currentDay;

  const streakResult = updateStreak(prev.streak, now);

  const isSameLedgerDate = prev.game.dailyLedger.date === today;
  const prevLessonsToday = isSameLedgerDate
    ? prev.game.dailyLedger.lessonsCompleted
    : 0;
  const lessonsCompletedToday = isFirstClear
    ? prevLessonsToday + 1
    : Math.max(1, prevLessonsToday);

  const withReward = applyReward(prev, reward);

  const baseUpdated: Progress = {
    ...withReward,
    currentDay: nextCurrentDay,
    completed: nextCompleted,
    totalStars,
    streak: streakResult.streak,
    game: {
      ...withReward.game,
      dailyLedger: {
        date: today,
        lessonsCompleted: lessonsCompletedToday,
        chestsEarned: isSameLedgerDate
          ? withReward.game.dailyLedger.chestsEarned
          : 0,
      },
    },
  };

  const prevChestIds = new Set(baseUpdated.game.chests.map((c) => c.id));

  // 퀘스트 이벤트 반영 (일일/주간 퀘스트 + 일일/주간 상자)
  const questOutcome = applyQuestEvent(
    baseUpdated,
    {
      type: 'lesson.completed',
      amount: 1,
      meta: {
        day: input.lesson.day,
        stars: input.stars,
        hintsUsed: input.hintsUsed,
        isFirstClear,
        streakIncreased: streakResult.increased,
      },
    },
    now,
  );

  // 챕터 완료 시 다음 지역 해금 + 챕터 상자
  const regionOutcome = checkChapterRegionUnlock(
    questOutcome.nextProgress,
    input.lesson,
    now,
  );

  // 보스 프로젝트 완료 시 챕터 보물상자 + 첫 보스 격파 배지 (02_TRD §6.13, 03_UXUI §8)
  let candidateProgress = regionOutcome.nextProgress;
  let extraBossBadge: string | null = null;
  if (input.lesson.type === 'project' && input.lesson.project?.isBoss) {
    const bossChestId = `boss-ch${input.lesson.chapter}`;
    const alreadyHasBossChest = candidateProgress.game.chests.some(
      (c) => c.id === bossChestId,
    );
    if (isFirstClear && !alreadyHasBossChest) {
      candidateProgress = {
        ...candidateProgress,
        game: {
          ...candidateProgress.game,
          chests: [
            ...candidateProgress.game.chests,
            { id: bossChestId, tier: 'chapter', earnedAt: now.toISOString() },
          ],
        },
      };
    }
    if (!candidateProgress.badges.includes('boss-1')) {
      extraBossBadge = 'boss-1';
    }
  }

  const evaluatedBadges = evaluateBadges(candidateProgress);
  const newBadges =
    extraBossBadge && !evaluatedBadges.includes(extraBossBadge)
      ? [...evaluatedBadges, extraBossBadge]
      : evaluatedBadges;

  const nextProgress: Progress = {
    ...candidateProgress,
    badges: [...candidateProgress.badges, ...newBadges],
  };

  const earnedChests = nextProgress.game.chests
    .filter((c) => !prevChestIds.has(c.id))
    .map((c) => ({ id: c.id, tier: c.tier }));

  const enrichedReward: RewardBundle = {
    ...reward,
    chests: earnedChests.map((c) => c.tier),
    regionUnlock: regionOutcome.unlockedRegionId,
  };

  return {
    nextProgress,
    isFirstClear,
    newBadges,
    streakIncreased: streakResult.increased,
    shieldUsed: streakResult.shieldUsed,
    lessonsCompletedToday,
    reward: enrichedReward,
    newlyCompletedQuestIds: questOutcome.newlyCompletedIds,
    earnedChests,
    unlockedRegionId: regionOutcome.unlockedRegionId,
  };
}

export function getLessonsCompletedToday(
  progress: Progress,
  now: Date = new Date(),
): number {
  const today = getLocalDateKey(now);
  if (progress.game.dailyLedger.date === today) {
    return progress.game.dailyLedger.lessonsCompleted;
  }
  return 0;
}

export function hasStudiedToday(
  progress: Progress,
  now: Date = new Date(),
): boolean {
  const today = getLocalDateKey(now);
  return (
    progress.streak.lastDate === today ||
    getLessonsCompletedToday(progress, now) > 0
  );
}
