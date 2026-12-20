import { Lock, Star } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { CHAPTER_META, type ChapterMeta } from '@/data/curriculum';
import type { Progress } from '@/lib/schema';
import { cn } from '@/lib/utils';
import { Card, ProgressBar } from '@/ui';

export interface RoadmapGridProps {
  progress: Progress;
  onSelectDay: (day: number) => void;
}

type DayKind = 'learn' | 'review' | 'project' | 'graduation';
type CellState = 'completed' | 'today' | 'next' | 'locked';

function formatDayId(day: number): string {
  return `d${String(day).padStart(3, '0')}`;
}

function getDayKind(day: number): DayKind {
  if (day === 365) return 'graduation';
  const dayInWeek = ((day - 1) % 7) + 1;
  if (dayInWeek === 6) return 'review';
  if (dayInWeek === 7) return 'project';
  return 'learn';
}

const DAY_KIND_ICON: Record<DayKind, string> = {
  learn: '📘',
  review: '🔁',
  project: '🎮',
  graduation: '🎓',
};

function getWeeksForChapter(meta: ChapterMeta): Array<{ week: number; days: number[] }> {
  const weeks: Array<{ week: number; days: number[] }> = [];
  for (let w = meta.startWeek; w <= meta.endWeek; w += 1) {
    const start = (w - 1) * 7 + 1;
    const end = Math.min(meta.endDay, w * 7);
    const days: number[] = [];
    for (let d = start; d <= end; d += 1) {
      days.push(d);
    }
    weeks.push({ week: w, days });
  }
  if (meta.chapter === 12) {
    weeks.push({ week: 53, days: [365] });
  }
  return weeks;
}

export function RoadmapGrid({ progress, onSelectDay }: RoadmapGridProps) {
  const currentDay = Math.min(365, Math.max(1, progress.currentDay));
  const totalCompleted = Object.keys(progress.completed).length;

  const scrollToChapter = (chapterNum: number) => {
    const el = document.getElementById(`roadmap-ch-${chapterNum}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      {/* Top Summary Card */}
      <Card padding="md" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-[24px] font-extrabold text-ink">
            {COPY.roadmap.title}
          </h1>
          <span className="text-[16px] font-extrabold tabular-nums text-primary-ink">
            {COPY.roadmap.totalSummary(totalCompleted)}
          </span>
        </div>

        <ProgressBar
          variant="linear"
          value={totalCompleted}
          max={365}
          showPercent
          tone="primary"
        />

        {/* Quick Chapter Jump */}
        <nav aria-label="챕터 바로가기" className="flex flex-wrap items-center gap-1.5 pt-1">
          {CHAPTER_META.map((meta) => {
            const isCurrentCh =
              currentDay >= meta.startDay && currentDay <= meta.endDay;
            return (
              <button
                key={meta.chapter}
                type="button"
                aria-current={isCurrentCh ? 'true' : undefined}
                aria-label={`챕터 ${meta.chapter} ${meta.title} (${meta.regionName})로 이동`}
                onClick={() => scrollToChapter(meta.chapter)}
                className={cn(
                  'h-9 cursor-pointer whitespace-nowrap rounded-button border px-3 text-[13px] font-bold transition-colors',
                  isCurrentCh
                    ? 'border-primary bg-primary-tint text-primary-ink'
                    : 'border-line bg-bg text-ink-soft hover:text-ink',
                )}
              >
                Ch{meta.chapter}
              </button>
            );
          })}
        </nav>
      </Card>

      {/* 12 Chapter Sections */}
      <div className="flex flex-col gap-5">
        {CHAPTER_META.map((meta) => {
          const totalInChapter = meta.endDay - meta.startDay + 1;
          let doneInChapter = 0;
          for (let d = meta.startDay; d <= meta.endDay; d += 1) {
            if (progress.completed[formatDayId(d)]) {
              doneInChapter += 1;
            }
          }

          const weeks = getWeeksForChapter(meta);

          return (
            <Card
              key={meta.chapter}
              id={`roadmap-ch-${meta.chapter}`}
              padding="md"
              className="scroll-mt-20 flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h2 className="text-[19px] font-extrabold text-ink">
                    Ch{meta.chapter} · {meta.title}
                  </h2>
                  <span className="text-[14px] font-semibold text-ink-soft">
                    {meta.regionName} · Day {meta.startDay}–{meta.endDay}
                  </span>
                </div>
                <span className="text-[14px] font-extrabold tabular-nums text-ink-soft">
                  {COPY.roadmap.chapterCount(doneInChapter, totalInChapter)}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {weeks.map(({ week, days }) => (
                  <div
                    key={week}
                    className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[64px_minmax(0,1fr)]"
                  >
                    <span className="text-[13px] font-bold tabular-nums text-ink-soft">
                      {week === 53
                        ? COPY.roadmap.typeLabels.graduation
                        : COPY.roadmap.weekLabel(week)}
                    </span>

                    <div className="grid grid-cols-7 gap-2">
                      {days.map((day) => {
                        const record = progress.completed[formatDayId(day)];
                        const kind = getDayKind(day);
                        const cellState: CellState = record
                          ? 'completed'
                          : day === currentDay
                            ? 'today'
                            : day === currentDay + 1
                              ? 'next'
                              : 'locked';

                        const isClickable =
                          cellState === 'completed' || cellState === 'today';

                        const tooltipText =
                          cellState === 'completed'
                            ? `Day ${day} (${COPY.roadmap.typeLabels[kind]}) · ★${record.stars} · ${COPY.roadmap.replayTooltip}`
                            : cellState === 'today'
                              ? `Day ${day} (${COPY.roadmap.typeLabels[kind]}) · ${COPY.roadmap.stateLabels.today}`
                              : `Day ${day} (${COPY.roadmap.typeLabels[kind]}) · ${COPY.roadmap.lockedTooltip}`;

                        return (
                          <button
                            key={day}
                            type="button"
                            disabled={!isClickable}
                            title={tooltipText}
                            aria-label={tooltipText}
                            onClick={() => isClickable && onSelectDay(day)}
                            className={cn(
                              'flex min-h-[68px] flex-col items-center justify-center gap-1 rounded-input border px-1.5 py-2 text-center transition-all',
                              cellState === 'completed' &&
                                'cursor-pointer border-success bg-success-tint text-success-ink hover:shadow-card',
                              cellState === 'today' &&
                                'cursor-pointer border-2 border-primary bg-primary-tint text-primary-ink shadow-card hover:-translate-y-0.5',
                              cellState === 'next' &&
                                'cursor-not-allowed border-primary/35 bg-surface text-ink-soft',
                              cellState === 'locked' &&
                                'cursor-not-allowed border-line bg-bg text-ink-soft/75',
                            )}
                          >
                            <div className="flex items-center gap-1 text-[13px] leading-none">
                              <span aria-hidden="true">{DAY_KIND_ICON[kind]}</span>
                              <span className="font-bold tabular-nums">D{day}</span>
                            </div>

                            {cellState === 'completed' && record ? (
                              <div
                                className="flex items-center gap-0.5"
                                aria-hidden="true"
                              >
                                {[1, 2, 3].map((n) => (
                                  <Star
                                    key={n}
                                    className={cn(
                                      'h-3 w-3',
                                      n <= record.stars
                                        ? 'fill-accent text-accent'
                                        : 'fill-transparent text-line',
                                    )}
                                  />
                                ))}
                              </div>
                            ) : cellState === 'today' ? (
                              <span className="text-[11px] font-extrabold text-primary-ink">
                                {COPY.roadmap.stateLabels.today}
                              </span>
                            ) : (
                              <Lock
                                className="h-3.5 w-3.5 opacity-60"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
