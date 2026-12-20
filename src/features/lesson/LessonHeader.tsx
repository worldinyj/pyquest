import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, HelpCircle } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { LessonTimer } from '@/features/lesson/LessonTimer';
import { Chip, ProgressBar } from '@/ui';

export interface LessonHeaderProps {
  day: number;
  title: string;
  currentStep: number;
  startedAt: number | null;
  dailyGoalMin?: 10 | 20;
  alreadyCompleted?: boolean;
  onOpenGuide?: () => void;
}

export function LessonHeader({
  day,
  title,
  currentStep,
  startedAt,
  dailyGoalMin = 10,
  alreadyCompleted = false,
  onOpenGuide,
}: LessonHeaderProps) {
  return (
    <header className="flex h-[56px] shrink-0 items-center justify-between gap-4 border-b border-line bg-surface px-4">
      {/* Left: Back Home + Day Title */}
      <div className="flex min-w-0 items-center gap-3">
        <Link
          to="/"
          className="inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-button px-2.5 text-[14px] font-bold text-ink-soft transition-colors hover:bg-bg hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{COPY.lesson.backHome}</span>
        </Link>

        <div className="h-5 w-px shrink-0 bg-line" aria-hidden="true" />

        <h1 className="truncate text-[17px] font-bold text-ink">
          {COPY.lesson.dayHeader(day, title)}
        </h1>

        {alreadyCompleted && (
          <Chip
            variant="status"
            tone="success"
            icon={<CheckCircle2 className="h-3.5 w-3.5" />}
            className="hidden sm:inline-flex"
          >
            {COPY.lesson.completedBadge}
          </Chip>
        )}
      </div>

      {/* Center: 4-step progress */}
      <div data-tour="lesson-header-steps" className="hidden lg:flex">
        <ProgressBar
          variant="step"
          steps={COPY.lesson.steps}
          currentStep={currentStep}
        />
      </div>

      {/* Right: Guide button + Reference timer (10 or 20 min) */}
      <div className="flex shrink-0 items-center gap-2">
        {onOpenGuide && (
          <button
            type="button"
            onClick={onOpenGuide}
            aria-label={COPY.tour.helpBtnAria}
            title={COPY.tour.helpBtnAria}
            className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-button border border-line bg-bg px-2.5 text-[12px] font-bold text-ink-soft transition-colors hover:border-primary/50 hover:bg-primary-tint hover:text-primary-ink"
          >
            <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{COPY.tour.helpBtnLabel}</span>
          </button>
        )}
        <div data-tour="lesson-timer" className="inline-flex items-center">
          <LessonTimer startedAt={startedAt} dailyGoalMin={dailyGoalMin} />
        </div>
      </div>
    </header>
  );
}
