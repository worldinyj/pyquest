import { ArrowRight, Check, Lightbulb, Play, RotateCcw } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { cn } from '@/lib/utils';
import { Button } from '@/ui';

export interface ActionBarProps {
  hintsUsed: number;
  highlightHint?: boolean;
  isLoadingPython: boolean;
  isRunning: boolean;
  canGoNext: boolean;
  onOpenHint: () => void;
  onReset: () => void;
  onRun: () => void;
  onSubmit: () => void;
  onNext: () => void;
}

export function ActionBar({
  hintsUsed,
  highlightHint = false,
  isLoadingPython,
  isRunning,
  canGoNext,
  onOpenHint,
  onReset,
  onRun,
  onSubmit,
  onNext,
}: ActionBarProps) {
  const execDisabled = isLoadingPython || isRunning;

  return (
    <footer className="flex h-[64px] shrink-0 items-center justify-between gap-3 border-t border-line bg-surface px-4">
      {/* Left: Hint & Reset */}
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="md"
          data-tour="lesson-btn-hint"
          leftIcon={<Lightbulb className="h-4 w-4 text-pane-practice" />}
          onClick={onOpenHint}
          title="Alt+H"
          className={cn(
            highlightHint && 'ring-2 ring-accent border-pane-practice',
          )}
        >
          {COPY.lesson.hintButton(hintsUsed)}
        </Button>

        <Button
          variant="ghost"
          size="md"
          data-tour="lesson-btn-reset"
          leftIcon={<RotateCcw className="h-4 w-4" />}
          onClick={onReset}
          disabled={isRunning}
        >
          {COPY.lesson.resetButton}
        </Button>
      </div>

      {/* Center: Primary Run & Submit */}
      <div className="flex items-center gap-2.5">
        <Button
          variant="primary"
          size="lg"
          data-tour="lesson-btn-run"
          disabled={execDisabled}
          loading={isRunning}
          leftIcon={<Play className="h-4 w-4" />}
          onClick={onRun}
          title="Ctrl/⌘+Enter"
          className="h-[46px] min-w-[116px]"
        >
          {COPY.lesson.runButton}
        </Button>

        <Button
          variant="success"
          size="lg"
          data-tour="lesson-btn-submit"
          disabled={execDisabled}
          loading={isRunning}
          leftIcon={<Check className="h-4 w-4" />}
          onClick={onSubmit}
          title="Ctrl/⌘+Shift+Enter"
          className="h-[46px] min-w-[116px]"
        >
          {COPY.lesson.submitButton}
        </Button>
      </div>

      {/* Right: Next Lesson */}
      <div className="flex items-center">
        <Button
          variant={canGoNext ? 'primary' : 'secondary'}
          size="md"
          data-tour="lesson-btn-next"
          disabled={!canGoNext}
          rightIcon={<ArrowRight className="h-4 w-4" />}
          onClick={onNext}
          title="Alt+→"
        >
          {COPY.lesson.nextButton}
        </Button>
      </div>
    </footer>
  );
}
