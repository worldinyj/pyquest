import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ProgressTone = 'primary' | 'success' | 'xp' | 'accent';

export interface LinearProgressProps {
  variant?: 'linear';
  value: number;
  max?: number;
  label?: string;
  showPercent?: boolean;
  tone?: ProgressTone;
  className?: string;
}

export interface StepProgressProps {
  variant: 'step';
  steps: readonly string[];
  currentStep: number;
  className?: string;
}

export type ProgressBarProps = LinearProgressProps | StepProgressProps;

const TONE_FILL: Record<ProgressTone, string> = {
  primary: 'bg-primary',
  success: 'bg-success',
  xp: 'bg-xp',
  accent: 'bg-accent',
};

export function ProgressBar(props: ProgressBarProps) {
  if (props.variant === 'step') {
    const { steps, currentStep, className } = props;
    const safeCurrent = Math.max(0, Math.min(currentStep, steps.length - 1));

    return (
      <ol
        aria-label="진행 단계"
        className={cn('flex items-center gap-2', className)}
      >
        {steps.map((stepLabel, idx) => {
          const isCompleted = idx < safeCurrent;
          const isActive = idx === safeCurrent;

          return (
            <li
              key={stepLabel}
              aria-current={isActive ? 'step' : undefined}
              className="flex items-center gap-2"
            >
              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-chip text-[12px] font-bold tabular-nums transition-colors duration-[160ms]',
                    isCompleted && 'bg-success text-on-success',
                    isActive && 'bg-primary text-on-primary ring-2 ring-primary/30',
                    !isCompleted && !isActive && 'border border-line bg-bg text-ink-soft',
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  ) : (
                    idx + 1
                  )}
                </span>
                <span
                  className={cn(
                    'whitespace-nowrap text-[13px] font-bold',
                    isActive && 'text-ink',
                    isCompleted && 'text-success-ink',
                    !isActive && !isCompleted && 'text-ink-soft',
                  )}
                >
                  {stepLabel}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-[2px] w-6 rounded-chip transition-colors duration-[160ms]',
                    idx < safeCurrent ? 'bg-success' : 'bg-line',
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    );
  }

  const {
    value,
    max = 100,
    label,
    showPercent = false,
    tone = 'primary',
    className,
  } = props;

  const percent = max > 0 ? Math.max(0, Math.min(100, Math.round((value / max) * 100))) : 0;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between gap-2 text-[13px] font-bold">
          {label && <span className="text-ink-soft">{label}</span>}
          {showPercent && (
            <span className="tabular-nums text-ink">{percent}%</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label ?? '진행률'}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(max, Math.max(0, value))}
        className="h-3 w-full overflow-hidden rounded-chip bg-line/70"
      >
        <div
          className={cn(
            'h-full rounded-chip transition-[width] duration-[240ms]',
            TONE_FILL[tone],
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
