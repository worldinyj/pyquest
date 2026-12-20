import { CalendarDays, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COPY } from '@/data/copy.ko';
import {
  CALENDAR_REWARDS,
  getCalendarStatus,
} from '@/features/game/calendarEngine';
import type { Progress } from '@/lib/schema';
import { cn } from '@/lib/utils';
import { Button, Card } from '@/ui';

export interface AttendanceCalendarProps {
  progress: Progress;
  compact?: boolean;
  onClaimToday?: () => void;
}

/**
 * 03_UXUI SCR-12 & SCR-02 7일 출석 달력 (놓쳐도 이어받기, T-162)
 */
export function AttendanceCalendar({
  progress,
  compact = false,
  onClaimToday,
}: AttendanceCalendarProps) {
  const status = getCalendarStatus(progress);

  return (
    <Card
      variant={compact ? 'tile' : 'default'}
      padding="md"
      className="flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-[17px] font-extrabold text-ink">
            <CalendarDays className="h-5 w-5 text-primary" aria-hidden="true" />
            <span>{COPY.calendar.title}</span>
          </h2>
          {!compact && (
            <p className="mt-0.5 text-[13px] text-ink-soft">
              {COPY.calendar.subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {status.canClaimToday && onClaimToday ? (
            <Button
              variant="primary"
              size="md"
              className="h-11 min-h-[44px] px-4 text-[14px]"
              onClick={onClaimToday}
            >
              {COPY.calendar.claimBtn}
            </Button>
          ) : status.claimedToday ? (
            <span className="inline-flex items-center gap-1 text-[13px] font-extrabold text-success-ink">
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>{COPY.calendar.claimedTodayBadge}</span>
            </span>
          ) : compact ? (
            <Link
              to="/quests"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-button border border-line bg-bg px-3 text-[13px] font-bold text-ink hover:bg-primary-tint hover:text-primary-ink"
            >
              {COPY.calendar.homeTileOpenLink}
            </Link>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {CALENDAR_REWARDS.map((slot) => {
          const isClaimed = slot.dayIndex <= status.claimedCount;
          const isTodayTarget =
            status.canClaimToday && status.nextClaimDayIndex === slot.dayIndex;

          return (
            <div
              key={slot.dayIndex}
              className={cn(
                'flex flex-col items-center justify-center gap-1 rounded-input border-2 p-2 text-center transition-colors',
                compact ? 'min-h-[72px]' : 'min-h-[88px]',
                isClaimed
                  ? 'border-success bg-success-tint/60 text-success-ink'
                  : isTodayTarget
                    ? 'border-primary bg-primary-tint text-primary-ink shadow-card'
                    : 'border-line bg-bg text-ink-soft',
              )}
            >
              <span className="text-[11px] font-bold tabular-nums">
                {COPY.calendar.dayLabel(slot.dayIndex)}
              </span>
              <span className="text-[22px] leading-none" aria-hidden="true">
                {isClaimed ? '✅' : slot.emoji}
              </span>
              <span className="w-full truncate text-[11px] font-extrabold text-ink">
                {slot.label}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
