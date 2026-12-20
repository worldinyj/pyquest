import { useEffect, useRef } from 'react';
import { daysBetweenDateKeys, getLocalDateKey } from '@/lib/date';
import type { Progress } from '@/lib/schema';

/* ==========================================================================
   02_TRD §6.15 Healthy Use Guardrails (NFR-09)
   - 3일 이상 쉬었다 복귀 시 복귀 환영 상자(welcome) 지급 (죄책감 문구 금지)
   - 파이 섬/상점 5분 체류 시 부드러운 안내 토스트 1회 (차단 없음)
   ========================================================================== */

export const RETURN_WELCOME_DAYS = 3;
export const ISLAND_STAY_REMINDER_MS = 5 * 60 * 1000; // 5분

export interface ReturnWelcomeStatus {
  shouldWelcome: boolean;
  daysAway: number;
}

/**
 * 마지막 학습일로부터 3일 이상 지났고, 아직 오늘 복귀 상자를 받지 않았는지 판정
 */
export function checkReturnWelcome(
  progress: Progress,
  now: Date = new Date(),
): ReturnWelcomeStatus {
  const lastDate = progress.streak.lastDate;
  if (!lastDate || Object.keys(progress.completed).length === 0) {
    return { shouldWelcome: false, daysAway: 0 };
  }

  const today = getLocalDateKey(now);
  const diff = daysBetweenDateKeys(lastDate, today);
  if (diff < RETURN_WELCOME_DAYS) {
    return { shouldWelcome: false, daysAway: Math.max(0, diff) };
  }

  // 이미 오늘 복귀 환영 상자가 지급되었거나 이미 대기 중인 복귀 상자가 있으면 중복 지급 금지
  const welcomeId = `welcome-${today}`;
  const alreadyGranted =
    progress.game.calendar.lastClaimDate === welcomeId ||
    progress.game.chests.some((c) => c.tier === 'welcome');

  if (alreadyGranted) {
    return { shouldWelcome: false, daysAway: diff };
  }

  return { shouldWelcome: true, daysAway: diff };
}

/**
 * 복귀 환영 상자 지급 (순수 함수)
 */
export function grantWelcomeChest(
  progress: Progress,
  now: Date = new Date(),
): { nextProgress: Progress; chestId: string } {
  const today = getLocalDateKey(now);
  const chestId = `welcome-${today}`;

  return {
    chestId,
    nextProgress: {
      ...progress,
      game: {
        ...progress.game,
        calendar: {
          ...progress.game.calendar,
          lastClaimDate: chestId,
        },
        chests: [
          ...progress.game.chests,
          { id: chestId, tier: 'welcome', earnedAt: now.toISOString() },
        ],
      },
    },
  };
}

/**
 * 섬/상점 화면 활성 체류 시간 5분 초과 시 1회 안내 콜백 실행 (차단 없음)
 */
export function useIslandStayReminder(
  onRemind: () => void,
  limitMs: number = ISLAND_STAY_REMINDER_MS,
): void {
  const firedRef = useRef(false);
  const elapsedRef = useRef(0);
  const onRemindRef = useRef(onRemind);
  onRemindRef.current = onRemind;

  useEffect(() => {
    firedRef.current = false;
    elapsedRef.current = 0;

    let lastTick = Date.now();
    const interval = window.setInterval(() => {
      if (firedRef.current) return;
      const now = Date.now();
      if (document.visibilityState === 'visible') {
        elapsedRef.current += now - lastTick;
      }
      lastTick = now;

      if (elapsedRef.current >= limitMs) {
        firedRef.current = true;
        onRemindRef.current();
      }
    }, 5000);

    return () => window.clearInterval(interval);
  }, [limitMs]);
}
