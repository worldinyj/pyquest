import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Play, Puzzle, Star } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { CHAPTER_META } from '@/data/curriculum';
import { PUZZLE_LESSONS } from '@/data/puzzles';
import { useProgressStore } from '@/features/progress/progressStore';
import { cn } from '@/lib/utils';
import { Button, Card, ProgressBar } from '@/ui';

type ChapterFilter = 0 | 1 | 2 | 3 | 4;

/**
 * T-164 코드 퍼즐 놀이터 (/puzzles):
 * - Ch1~Ch4 총 24개 Parsons 코드 퍼즐 목록
 * - 완료 별점, 코인 보상 안내, 퍼즐 장인(20개) 진행률 표시
 * - 클릭 시 SCR-13 4분할 퍼즐 화면(/puzzle/:puzzleId)으로 바로 진입
 */
export function PuzzlesPage() {
  const navigate = useNavigate();
  const progress = useProgressStore((s) => s.progress);
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>(0);

  const completedCount = PUZZLE_LESSONS.filter((p) =>
    Boolean(progress.completed[p.id]),
  ).length;

  const visiblePuzzles =
    chapterFilter === 0
      ? PUZZLE_LESSONS
      : PUZZLE_LESSONS.filter((p) => p.chapter === chapterFilter);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-[26px] font-extrabold text-ink">
            <Puzzle className="h-7 w-7 text-primary" aria-hidden="true" />
            <span>{COPY.puzzle.pageTitle}</span>
          </h1>
          <p className="mt-1 text-[15px] text-ink-soft">
            {COPY.puzzle.pageSubtitle}
          </p>
        </div>

        <div className="w-full max-w-[260px]">
          <ProgressBar
            variant="linear"
            value={completedCount}
            max={PUZZLE_LESSONS.length}
            label={COPY.puzzle.completedSummary(
              completedCount,
              PUZZLE_LESSONS.length,
            )}
            showPercent
            tone="primary"
          />
        </div>
      </div>

      {/* Chapter Filter Segmented Control */}
      <div
        role="tablist"
        aria-label="챕터별 퍼즐 보기"
        className="flex flex-wrap items-center gap-2"
      >
        {([0, 1, 2, 3, 4] as const).map((ch) => {
          const active = chapterFilter === ch;
          const meta = CHAPTER_META.find((c) => c.chapter === ch);
          return (
            <button
              key={ch}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setChapterFilter(ch)}
              className={cn(
                'h-11 cursor-pointer whitespace-nowrap rounded-button border px-4 text-[14px] font-extrabold transition-colors',
                active
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-line bg-surface text-ink-soft hover:border-primary/45 hover:text-ink',
              )}
            >
              {ch === 0
                ? `${COPY.puzzle.chapterFilterAll} (${PUZZLE_LESSONS.length})`
                : `${COPY.puzzle.chapterFilter(ch)} · ${meta?.title ?? ''}`}
            </button>
          );
        })}
      </div>

      {/* Puzzle Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visiblePuzzles.map((lesson) => {
          const record = progress.completed[lesson.id];
          const blockCount = lesson.puzzle?.blocks.length ?? 0;
          const hasDistractor = Boolean(lesson.puzzle?.distractors?.length);

          return (
            <Card
              key={lesson.id}
              variant="tile"
              padding="md"
              className={cn(
                'flex flex-col justify-between gap-3 border-2',
                record ? 'border-success/70 bg-success-tint/20' : 'border-line',
              )}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-[12px] font-bold text-ink-soft">
                  <span>
                    Ch{lesson.chapter} · 블록 {blockCount}개
                    {hasDistractor ? ' · 방해 블록 있음' : ''}
                  </span>
                  {record ? (
                    <span className="inline-flex items-center gap-0.5 text-success-ink">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span className="tabular-nums">★{record.stars}</span>
                    </span>
                  ) : (
                    <span className="tabular-nums text-accent-ink">
                      🪙 20~30
                    </span>
                  )}
                </div>

                <h2 className="text-[17px] font-extrabold leading-snug text-ink">
                  {lesson.title}
                </h2>
                <p className="text-[13px] leading-relaxed text-ink-soft">
                  {lesson.goal}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[1, 2, 3].map((n) => (
                    <Star
                      key={n}
                      className={cn(
                        'h-4 w-4',
                        record && record.stars >= n
                          ? 'fill-accent text-accent'
                          : 'text-line',
                      )}
                    />
                  ))}
                </div>

                <Button
                  variant={record ? 'secondary' : 'primary'}
                  size="md"
                  className="h-11 min-h-[44px] px-4 text-[14px]"
                  leftIcon={<Play className="h-4 w-4" />}
                  onClick={() => navigate(`/puzzle/${lesson.id}`)}
                >
                  {record ? COPY.puzzle.replayBtn : COPY.puzzle.startBtn}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
