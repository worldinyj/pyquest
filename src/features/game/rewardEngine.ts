import { applyXpGain, ECONOMY, getDailyDecayMultiplier } from '@/data/economy';
import { getLocalDateKey } from '@/lib/date';
import type { ChestTier, GameState, Lesson, Progress } from '@/lib/schema';

/* ==========================================================================
   02_TRD §6.9 Reward Engine (Pure Functions)
   재화는 학습 이벤트에서만 증가하며, 섬/상점 화면에서는 절대 호출하지 않는다.
   ========================================================================== */

export type QuestEventType =
  | 'lesson.completed'
  | 'run.success'
  | 'hint.used'
  | 'error.fixed'
  | 'puzzle.completed'
  | 'project.saved'
  | 'pet.petted';

export interface QuestEvent {
  type: QuestEventType;
  amount?: number;
  meta?: Record<string, string | number | boolean>;
}

export interface GrantRewardContext {
  lesson: Lesson;
  stars: 1 | 2 | 3;
  isFirstClear: boolean;
  game: GameState;
  now?: Date;
  /** 연속 통과 콤보 횟수 (선택) */
  comboCount?: number;
  /** 사용자의 생애 첫 레슨 완료 여부 (Day 1 첫 구매 보너스) */
  isVeryFirstLesson?: boolean;
}

export interface RewardBundle {
  coins: number;
  baseCoins: number;
  firstLessonBonus: number;
  xp: number;
  comboBonusXp: number;
  gems: number;
  decayMultiplier: number;
  chests: ChestTier[];
  questEvents: QuestEvent[];
  levelUp?: number;
  regionUnlock?: string;
}

/**
 * 레슨 완료 시 지급할 보상을 순수하게 계산한다. (상태 변경 없음)
 */
export function grantReward(ctx: GrantRewardContext): RewardBundle {
  const now = ctx.now ?? new Date();
  const today = getLocalDateKey(now);
  const sameDay = ctx.game.dailyLedger.date === today;
  const priorLessonsToday = sameDay ? ctx.game.dailyLedger.lessonsCompleted : 0;
  const decayMultiplier = getDailyDecayMultiplier(priorLessonsToday);

  let rawCoins = 0;
  let rawXp = 0;

  if (ctx.isFirstClear) {
    if (ctx.lesson.type === 'project') {
      rawCoins = ECONOMY.projectCoins;
      rawXp = ECONOMY.xp.project;
    } else if (ctx.lesson.type === 'puzzle') {
      rawCoins = ECONOMY.puzzleCoins.base + ctx.stars * ECONOMY.puzzleCoins.perStar;
      rawXp = ECONOMY.xp.puzzle;
    } else {
      rawCoins = ECONOMY.lessonCoins[ctx.stars];
      rawXp = ECONOMY.xp.lesson;
    }
  } else {
    rawCoins = ECONOMY.replayCoins;
    rawXp = 0;
  }

  const baseCoins = Math.round(rawCoins * decayMultiplier);
  const firstLessonBonus =
    ctx.isFirstClear && (ctx.isVeryFirstLesson ?? ctx.lesson.day === 1)
      ? ECONOMY.firstLessonBonus
      : 0;
  const coins = baseCoins + firstLessonBonus;

  const comboBonusXp =
    ctx.isFirstClear && (ctx.comboCount ?? 0) > 0
      ? Math.floor(ctx.comboCount ?? 0) * ECONOMY.xp.combo
      : 0;
  const xp = ctx.isFirstClear
    ? Math.round((rawXp + comboBonusXp) * decayMultiplier)
    : 0;

  const gems = 0;

  const levelResult = applyXpGain(
    ctx.game.wallet.level,
    ctx.game.wallet.xp,
    xp,
  );

  const questEvents: QuestEvent[] = [
    {
      type: 'lesson.completed',
      amount: 1,
      meta: {
        day: ctx.lesson.day,
        stars: ctx.stars,
        isFirstClear: ctx.isFirstClear,
        lessonType: ctx.lesson.type,
      },
    },
  ];

  if (ctx.lesson.type === 'puzzle') {
    questEvents.push({
      type: 'puzzle.completed',
      amount: 1,
      meta: { day: ctx.lesson.day, stars: ctx.stars },
    });
  }

  return {
    coins,
    baseCoins,
    firstLessonBonus,
    xp,
    comboBonusXp,
    gems,
    decayMultiplier,
    chests: [],
    questEvents,
    levelUp: levelResult.leveledUp ? levelResult.level : undefined,
  };
}

/**
 * 계산된 RewardBundle을 Progress에 반영해 새 Progress를 반환한다. (순수 함수)
 */
export function applyReward(
  progress: Progress,
  bundle: RewardBundle,
): Progress {
  const levelResult = applyXpGain(
    progress.game.wallet.level,
    progress.game.wallet.xp,
    bundle.xp,
  );

  const nextRegions =
    bundle.regionUnlock && !progress.game.regions.includes(bundle.regionUnlock)
      ? [...progress.game.regions, bundle.regionUnlock]
      : progress.game.regions;

  return {
    ...progress,
    game: {
      ...progress.game,
      wallet: {
        ...progress.game.wallet,
        coins: progress.game.wallet.coins + Math.max(0, bundle.coins),
        gems: progress.game.wallet.gems + Math.max(0, bundle.gems),
        xp: levelResult.xp,
        level: levelResult.level,
      },
      island: {
        ...progress.game.island,
        unlockedSlots: Math.max(
          progress.game.island.unlockedSlots,
          levelResult.unlockedSlots,
        ),
      },
      regions: nextRegions,
    },
  };
}
