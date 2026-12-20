import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Circle,
  Clock,
  Eraser,
  Palette,
  Sparkles,
} from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import type { MissionGradeResult } from '@/features/grader';
import { TurtleCanvas } from '@/features/lesson/TurtleCanvas';
import type {
  LessonSessionError,
  LessonSessionStatus,
} from '@/features/lesson/useLessonSession';
import type { TurtleCommand, TurtleState } from '@/features/runner/types';
import { cn } from '@/lib/utils';
import {
  Button,
  Chip,
  Mascot,
  Pane,
  ProgressBar,
  StarRating,
  type MascotColor,
  type MascotState,
} from '@/ui';

export interface ProjectShowcaseConfig {
  title: string;
  saved: boolean;
  canSave: boolean;
  onSave: () => void;
}

export interface ResultPaneProps {
  status: LessonSessionStatus;
  output: string;
  isExampleRun: boolean;
  error: LessonSessionError | null;
  missionGrades: MissionGradeResult[];
  feedback: string | null;
  earnedStars: number;
  runnerProgress: number;
  showInputTab: boolean;
  showCanvasTab?: boolean;
  turtleCommands?: TurtleCommand[];
  turtleState?: TurtleState | null;
  stdinText: string;
  mascotColor?: MascotColor;
  projectShowcase?: ProjectShowcaseConfig;
  onChangeStdinText: (next: string) => void;
  onClearOutput: () => void;
  className?: string;
}

export function ResultPane({
  status,
  output,
  isExampleRun,
  error,
  missionGrades,
  feedback,
  earnedStars,
  runnerProgress,
  showInputTab,
  showCanvasTab = false,
  turtleCommands = [],
  turtleState = null,
  stdinText,
  mascotColor = 'mint',
  projectShowcase,
  onChangeStdinText,
  onClearOutput,
  className,
}: ResultPaneProps) {
  const [activeTab, setActiveTab] = useState<'output' | 'canvas' | 'input'>('output');
  const [pulseSuccess, setPulseSuccess] = useState(false);

  const hasTurtleDrawing = turtleCommands.length > 0 || Boolean(turtleState);
  const displayCanvasTab = showCanvasTab || hasTurtleDrawing;
  const showTabBar = showInputTab || displayCanvasTab;

  // Auto-switch to '그림' tab when turtle drawing commands are produced, otherwise '출력'
  useEffect(() => {
    if (
      status === 'success' ||
      status === 'passed' ||
      status === 'partial' ||
      status === 'error' ||
      status === 'timeout'
    ) {
      if (hasTurtleDrawing && status !== 'error' && status !== 'timeout') {
        setActiveTab('canvas');
      } else {
        setActiveTab('output');
      }
    }
  }, [status, output, error, hasTurtleDrawing, turtleCommands]);

  // 400ms mint border pulse on run success (03_UXUI §2.4, §4.4)
  useEffect(() => {
    if (status === 'success' || status === 'passed') {
      setPulseSuccess(true);
      const timer = window.setTimeout(() => setPulseSuccess(false), 400);
      return () => window.clearTimeout(timer);
    }
  }, [status, output, turtleCommands]);

  const mascotState: MascotState =
    status === 'running' || status === 'loading' || status === 'partial'
      ? 'think'
      : status === 'error' || status === 'timeout'
        ? 'oops'
        : status === 'passed' || status === 'success'
          ? 'cheer'
          : 'idle';

  const mascotMessage =
    feedback ??
    (status === 'loading'
      ? COPY.lesson.loadingPython(runnerProgress)
      : status === 'running'
        ? COPY.lesson.runningCode
        : status === 'error'
          ? COPY.lesson.errorMascot
          : status === 'timeout'
            ? COPY.lesson.timeoutMascot
            : status === 'partial'
              ? COPY.lesson.partialMascot
              : status === 'passed'
                ? COPY.lesson.passedMascot
                : status === 'success'
                  ? isExampleRun
                    ? COPY.lesson.exampleRunMascot
                    : COPY.lesson.runSuccessMascot
                  : COPY.lesson.idlePrompt);

  return (
    <Pane
      variant="result"
      ariaLive="polite"
      className={cn(
        'transition-shadow duration-[400ms]',
        pulseSuccess && 'ring-2 ring-success',
        className,
      )}
      headerRight={
        <div className="flex items-center gap-1.5">
          {showTabBar && (
            <div className="flex items-center gap-1 rounded-[10px] border border-pane-result/30 bg-surface p-0.5">
              <button
                type="button"
                onClick={() => setActiveTab('output')}
                className={cn(
                  'h-7 cursor-pointer whitespace-nowrap rounded-[8px] px-2.5 text-[12px] font-bold transition-colors',
                  activeTab === 'output'
                    ? 'bg-pane-result text-on-success'
                    : 'text-ink-soft hover:text-ink',
                )}
              >
                {COPY.lesson.tabOutput}
              </button>
              {displayCanvasTab && (
                <button
                  type="button"
                  onClick={() => setActiveTab('canvas')}
                  className={cn(
                    'h-7 cursor-pointer whitespace-nowrap rounded-[8px] px-2.5 text-[12px] font-bold transition-colors',
                    activeTab === 'canvas'
                      ? 'bg-pane-result text-on-success'
                      : 'text-ink-soft hover:text-ink',
                  )}
                >
                  {COPY.lesson.tabCanvas}
                </button>
              )}
              {showInputTab && (
                <button
                  type="button"
                  onClick={() => setActiveTab('input')}
                  className={cn(
                    'h-7 cursor-pointer whitespace-nowrap rounded-[8px] px-2.5 text-[12px] font-bold transition-colors',
                    activeTab === 'input'
                      ? 'bg-pane-result text-on-success'
                      : 'text-ink-soft hover:text-ink',
                  )}
                >
                  {COPY.lesson.tabInput}
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onClearOutput}
            aria-label={COPY.lesson.clearOutput}
            className="inline-flex h-8 cursor-pointer items-center gap-1 whitespace-nowrap rounded-[10px] px-2 text-[12px] font-bold text-pane-result-ink hover:bg-surface/60"
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{COPY.lesson.clearOutput}</span>
          </button>
        </div>
      }
      bodyClassName="relative flex flex-col gap-3 p-3.5"
    >
      {/* Thin top loading line while executing */}
      {status === 'running' && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 overflow-hidden bg-pane-result-tint"
        >
          <div className="h-full w-1/2 animate-pulse rounded-chip bg-pane-result" />
        </div>
      )}

      {activeTab === 'input' && showInputTab ? (
        <div className="flex flex-1 flex-col gap-2">
          <label
            htmlFor="lesson-stdin-input"
            className="text-[13px] font-bold text-ink-soft"
          >
            {COPY.lesson.stdinHelp}
          </label>
          <textarea
            id="lesson-stdin-input"
            value={stdinText}
            onChange={(e) => onChangeStdinText(e.target.value)}
            placeholder={COPY.runnerTest.stdinPlaceholder}
            className="w-full flex-1 resize-none rounded-input border border-line bg-code-bg p-3 font-mono text-[16px] leading-[1.6] text-ink"
          />
        </div>
      ) : activeTab === 'canvas' && displayCanvasTab ? (
        <div className="flex min-h-0 flex-1 flex-col gap-2.5">
          <TurtleCanvas commands={turtleCommands} turtleState={turtleState} />
          <div className="mt-auto flex items-center gap-3 rounded-input border border-line bg-bg px-3 py-2">
            <Mascot state={mascotState} color={mascotColor} size="sm" />
            <p className="text-[14px] font-semibold leading-snug text-ink">
              {mascotMessage}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col gap-3">
          {/* Pyodide loading progress */}
          {status === 'loading' && (
            <div className="rounded-input border border-line bg-bg p-3.5">
              <ProgressBar
                variant="linear"
                value={runnerProgress}
                label={COPY.lesson.loadingPython(runnerProgress)}
                showPercent
                tone="primary"
              />
            </div>
          )}

          {/* Example Run Label */}
          {isExampleRun && (status === 'success' || status === 'error') && (
            <div className="flex items-center">
              <Chip
                variant="status"
                tone="info"
                icon={<Sparkles className="h-3.5 w-3.5" />}
              >
                {COPY.lesson.exampleRunBadge}
              </Chip>
            </div>
          )}

          {/* Standard Output or Project Showcase Card */}
          {projectShowcase &&
          !isExampleRun &&
          (status === 'success' || status === 'passed' || status === 'partial') &&
          (output || status === 'passed') ? (
            <div className="flex flex-col overflow-hidden rounded-card border-2 border-primary/45 bg-surface shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-primary-tint/55 px-3.5 py-2">
                <div className="flex items-center gap-1.5 text-[14px] font-extrabold text-primary-ink">
                  <Palette className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{projectShowcase.title}</span>
                </div>
                <Button
                  variant={projectShowcase.saved ? 'success' : 'primary'}
                  size="md"
                  disabled={!projectShowcase.canSave}
                  onClick={projectShowcase.onSave}
                  className="h-9 min-h-[36px] px-3 text-[13px]"
                >
                  {projectShowcase.saved
                    ? COPY.project.savedToGalleryBtn
                    : COPY.project.saveToGalleryBtn}
                </Button>
              </div>
              <pre className="whitespace-pre-wrap break-words bg-code-bg px-4 py-3 font-mono text-[16px] leading-[1.6] text-ink">
                {output || '(출력 없음)'}
              </pre>
            </div>
          ) : (
            output && (
              <pre className="whitespace-pre-wrap break-words rounded-input border border-line bg-code-bg px-3.5 py-2.5 font-mono text-[16px] leading-[1.55] text-ink">
                {output}
              </pre>
            )
          )}

          {/* Error or Timeout Box */}
          {(status === 'error' || status === 'timeout') && error && (
            <div className="flex flex-col gap-1.5 rounded-input border border-danger/40 bg-danger-tint px-3.5 py-3 text-danger-ink">
              <div className="flex flex-wrap items-center gap-2">
                {status === 'timeout' ? (
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span className="text-[15px] font-bold">{error.kidMessage}</span>
                {error.line && (
                  <Chip variant="status" tone="danger">
                    {COPY.runnerTest.lineBadge(error.line)}
                  </Chip>
                )}
              </div>
              {error.tip && (
                <p className="text-[13px] font-medium opacity-90">{error.tip}</p>
              )}
            </div>
          )}

          {/* Mission Grading Results */}
          {(status === 'partial' || status === 'passed') &&
            missionGrades.length > 0 && (
              <div className="flex flex-col gap-2 rounded-input border border-line bg-bg px-3.5 py-2.5">
                {status === 'passed' && earnedStars > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-bold text-success-ink">
                      {COPY.lesson.passedToast(earnedStars)}
                    </span>
                    <StarRating rating={earnedStars} size="sm" animate />
                  </div>
                )}

                <ul className="flex flex-col gap-1">
                  {missionGrades.map((m) => (
                    <li key={m.id} className="flex flex-col gap-0.5 text-[14px]">
                      <div className="flex items-center gap-1.5 font-bold">
                        {m.passed ? (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-success"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="h-4 w-4 shrink-0 text-ink-soft"
                            aria-hidden="true"
                          />
                        )}
                        <span className={m.passed ? 'text-success-ink' : 'text-ink'}>
                          {m.label}
                        </span>
                      </div>
                      {!m.passed && m.message && (
                        <p className="pl-5 text-[13px] text-ink-soft">{m.message}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {/* Bottom Pie Mascot Speech Bubble */}
          <div className="mt-auto flex items-center gap-3 rounded-input border border-line bg-bg px-3 py-2">
            <Mascot state={mascotState} color={mascotColor} size="sm" />
            <p className="text-[14px] font-semibold leading-snug text-ink">
              {mascotMessage}
            </p>
          </div>
        </div>
      )}
    </Pane>
  );
}
