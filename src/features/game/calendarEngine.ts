import { getLocalDateKey } from '@/lib/date';
import type { ChestTier, Progress } from '@/lib/schema';

/* ==========================================================================
   01_PRD FR-23 & 03_UXUI SCR-12 7-Day Attendance Calendar (T-162)
   - 놓쳐도 초기화되지 않고 이어서 수령("놓쳐도 이어받기")
   - 하루 1칸 수령 가능 (calendar.lastClaimDate !== today)
   - 7칸 완료 후 다음 날 다시 1칸부터 새로운 7일 주기 시작
   ========================================================================== */

export type CalendarRewardKind = 'coins' | 'pet_snacks' | 'pet_egg' | 'chest';

export interface CalendarSlotDef {
  dayIndex: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  kind: CalendarRewardKind;
  amount: number;
  chestTier?: ChestTier;
  emoji: string;
  label: string;
}

export const CALENDAR_REWARDS: readonly CalendarSlotDef[] = [
  { dayIndex: 1, kind: 'coins', amount: 20, emoji: '🪙', label: '코인 20' },
  { dayIndex: 2, kind: 'pet_snacks', amount: 2, emoji: '🍪', label: '간식 ×2' },
  { dayIndex: 3, kind: 'pet_egg', amount: 1, emoji: '🥚', label: '펫 알 1개' },
  { dayIndex: 4, kind: 'coins', amount: 30, emoji: '🪙', label: '코인 30' },
  { dayIndex: 5, kind: 'pet_snacks', amount: 3, emoji: '🍪', label: '간식 ×3' },
  { dayIndex: 6, kind: 'coins', amount: 40, emoji: '🪙', label: '코인 40' },
  {
    dayIndex: 7,
    kind: 'chest',
    amount: 1,
    chestTier: 'weekly',
    emoji: '🎁',
    label: '주간 상자',
  },
] as const;

export interface CalendarStatus {
  claimedCount: number;
  claimedToday: boolean;
  canClaimToday: boolean;
  /** 오늘 받을 수 있는 다음 칸 (1~7), 이미 받았으면 null */
  nextClaimDayIndex: (1 | 2 | 3 | 4 | 5 | 6 | 7) | null;
}

/**
 * 현재 출석 달력 상태 계산 (놓친 날이 있어도 절대 초기화하지 않음)
 */
export function getCalendarStatus(
  progress: Progress,
  now: Date = new Date(),
): CalendarStatus {
  const today = getLocalDateKey(now);
  const { claimed, lastClaimDate } = progress.game.calendar;
  const claimedToday = lastClaimDate === today;

  // 7칸을 이전 날짜에 다 받았다면 오늘 새 주기(0 -> 1칸) 시작
  const effectiveClaimed = !claimedToday && claimed >= 7 ? 0 : claimed;
  const canClaimToday = !claimedToday;
  const nextClaimDayIndex = canClaimToday
    ? ((effectiveClaimed + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7)
    : null;

  return {
    claimedCount: effectiveClaimed,
    claimedToday,
    canClaimToday,
    nextClaimDayIndex,
  };
}

export type ClaimCalendarResult =
  | {
      ok: true;
      nextProgress: Progress;
      slot: CalendarSlotDef;
      chestId?: string;
    }
  | {
      ok: false;
      reason: 'already-claimed-today';
    };

/**
 * 오늘의 출석 칸을 수령한다. (순수 함수)
 */
export function claimCalendarToday(
  prev: Progress,
  now: Date = new Date(),
): ClaimCalendarResult {
  const status = getCalendarStatus(prev, now);
  if (!status.canClaimToday || status.nextClaimDayIndex === null) {
    return { ok: false, reason: 'already-claimed-today' };
  }

  const today = getLocalDateKey(now);
  const slot = CALENDAR_REWARDS[status.nextClaimDayIndex - 1];

  let nextCoins = prev.game.wallet.coins;
  let nextSnacks = prev.game.wallet.petSnacks;
  let nextEggs = prev.game.eggs;
  let nextChests = prev.game.chests;
  let chestId: string | undefined;

  if (slot.kind === 'coins') {
    nextCoins += slot.amount;
  } else if (slot.kind === 'pet_snacks') {
    nextSnacks += slot.amount;
  } else if (slot.kind === 'pet_egg') {
    nextEggs += slot.amount;
  } else if (slot.kind === 'chest') {
    chestId = `calendar-day7-${today}`;
    if (!nextChests.some((c) => c.id === chestId)) {
      nextChests = [
        ...nextChests,
        {
          id: chestId,
          tier: slot.chestTier ?? 'weekly',
          earnedAt: now.toISOString(),
        },
      ];
    }
  }

  return {
    ok: true,
    slot,
    chestId,
    nextProgress: {
      ...prev,
      game: {
        ...prev.game,
        wallet: {
          ...prev.game.wallet,
          coins: nextCoins,
          petSnacks: nextSnacks,
        },
        eggs: nextEggs,
        chests: nextChests,
        calendar: {
          claimed: status.nextClaimDayIndex,
          lastClaimDate: today,
        },
      },
    },
  };
}
