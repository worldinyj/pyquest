import {
  daysBetweenDateKeys,
  getLocalDateKey,
  getLocalWeekKey,
} from '@/lib/date';
import type { Progress } from '@/lib/schema';

export interface StreakUpdateResult {
  streak: Progress['streak'];
  increased: boolean;
  shieldUsed: boolean;
}

/**
 * 02_TRD §6.7 연속 출석 (로컬 자정 기준, 주 1회 쉬는 날 보호권 자동 적용)
 */
export function updateStreak(
  prev: Progress['streak'],
  now: Date = new Date(),
): StreakUpdateResult {
  const today = getLocalDateKey(now);
  const weekKey = getLocalWeekKey(now);

  if (!prev.lastDate) {
    return {
      streak: {
        count: 1,
        lastDate: today,
        shieldUsedWeek: prev.shieldUsedWeek,
      },
      increased: true,
      shieldUsed: false,
    };
  }

  const diff = daysBetweenDateKeys(prev.lastDate, today);

  // 같은 날 또는 기기 시계가 뒤로 간 경우 — 연속 출석 유지
  if (diff <= 0) {
    return {
      streak: prev,
      increased: false,
      shieldUsed: false,
    };
  }

  // 어제 이어서 오늘 학습
  if (diff === 1) {
    return {
      streak: {
        count: prev.count + 1,
        lastDate: today,
        shieldUsedWeek: prev.shieldUsedWeek,
      },
      increased: true,
      shieldUsed: false,
    };
  }

  // 하루 건너뛰었지만 이번 주 보호권이 남아있으면 자동 보호!
  if (diff === 2 && prev.shieldUsedWeek !== weekKey) {
    return {
      streak: {
        count: prev.count + 1,
        lastDate: today,
        shieldUsedWeek: weekKey,
      },
      increased: true,
      shieldUsed: true,
    };
  }

  // 그 외에는 1일부터 다시 시작 (죄책감 없는 새 출발)
  return {
    streak: {
      count: 1,
      lastDate: today,
      shieldUsedWeek: prev.shieldUsedWeek,
    },
    increased: true,
    shieldUsed: false,
  };
}

/**
 * 이번 주(월~일) 7일 중 학습 기록이 있는 요일 배열 반환
 */
export function getCurrentWeekActivity(
  completed: Progress['completed'],
  now: Date = new Date(),
): boolean[] {
  const dayOfWeek = now.getDay(); // 0=Sun, 1=Mon, ...
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + diffToMonday,
  );

  const completedDates = new Set<string>();
  Object.values(completed).forEach((entry) => {
    const dt = new Date(entry.completedAt);
    if (!Number.isNaN(dt.getTime())) {
      completedDates.add(getLocalDateKey(dt));
    }
  });

  return Array.from({ length: 7 }, (_, idx) => {
    const d = new Date(
      monday.getFullYear(),
      monday.getMonth(),
      monday.getDate() + idx,
    );
    return completedDates.has(getLocalDateKey(d));
  });
}
