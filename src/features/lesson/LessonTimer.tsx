import { useEffect, useState } from 'react';
import { COPY } from '@/data/copy.ko';

export interface LessonTimerProps {
  startedAt: number | null;
  dailyGoalMin?: 10 | 20;
}

export function LessonTimer({ startedAt, dailyGoalMin = 10 }: LessonTimerProps) {
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  useEffect(() => {
    if (!startedAt) {
      setElapsedSec(0);
      return;
    }

    const update = () => {
      setElapsedSec(Math.max(0, Math.floor((Date.now() - startedAt) / 1000)));
    };
    update();
    const interval = window.setInterval(update, 15000);
    return () => window.clearInterval(interval);
  }, [startedAt]);

  const targetSeconds = dailyGoalMin * 60;
  const elapsedMinutes = Math.floor(elapsedSec / 60);
  const progress = Math.min(1, elapsedSec / targetSeconds);
  const radius = 11;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const label =
    elapsedMinutes >= dailyGoalMin
      ? COPY.lesson.timerOverGoal(dailyGoalMin)
      : COPY.lesson.timerMinutes(Math.max(1, dailyGoalMin - elapsedMinutes));

  return (
    <div
      role="status"
      aria-label={COPY.lesson.timerAria(elapsedMinutes)}
      title={COPY.lesson.timerAria(elapsedMinutes)}
      className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-chip border border-line bg-bg px-3 py-1.5 text-[13px] font-bold tabular-nums text-ink-soft"
    >
      <svg className="h-6 w-6 -rotate-90" viewBox="0 0 28 28" aria-hidden="true">
        <circle
          cx="14"
          cy="14"
          r={radius}
          fill="none"
          stroke="var(--line)"
          strokeWidth="3"
        />
        <circle
          cx="14"
          cy="14"
          r={radius}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span>{label}</span>
    </div>
  );
}
