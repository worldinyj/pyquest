import { CheckCircle2, Circle, Flame, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COPY } from '@/data/copy.ko';
import { CodeEditor } from '@/features/editor';
import { RemixChips } from '@/features/project/RemixChips';
import type { LessonProject } from '@/lib/schema';
import { Chip, Pane } from '@/ui';

export interface PracticeMissionItem {
  id: string;
  label: string;
}

export interface PracticePaneProps {
  instruction: string;
  code: string;
  missions: PracticeMissionItem[];
  missionResults: Record<string, boolean>;
  comboCount?: number;
  errorLine?: number;
  isProject?: boolean;
  remixSlots?: LessonProject['remixSlots'];
  onPickRemixOption?: (line: number, option: string) => void;
  onChangeCode: (nextCode: string) => void;
  onRunShortcut: () => void;
  onSubmitShortcut: () => void;
  className?: string;
}

export function PracticePane({
  instruction,
  code,
  missions,
  missionResults,
  comboCount = 0,
  errorLine,
  isProject = false,
  remixSlots,
  onPickRemixOption,
  onChangeCode,
  onRunShortcut,
  onSubmitShortcut,
  className,
}: PracticePaneProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const passedCount = missions.filter((m) => missionResults[m.id]).length;
  const allPassed = missions.length > 0 && passedCount === missions.length;
  const highlightLines = remixSlots?.map((slot) => slot.line);

  return (
    <Pane
      variant="practice"
      className={className}
      headerRight={
        <div className="flex items-center gap-1.5">
          {isProject && (
            <Chip
              variant="status"
              tone="info"
              icon={<Sparkles className="h-3.5 w-3.5" />}
            >
              {COPY.project.oneChangeRule}
            </Chip>
          )}

          {comboCount >= 2 && (
            <Chip
              variant="status"
              tone="info"
              icon={<Flame className="h-3.5 w-3.5 text-danger" />}
            >
              {COPY.sequence.comboChip(comboCount)}
            </Chip>
          )}

          <Chip
            variant="status"
            tone={allPassed ? 'success' : 'warning'}
            icon={
              allPassed ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <Circle className="h-3.5 w-3.5" />
              )
            }
          >
            {COPY.lesson.missionProgress(passedCount, missions.length)}
          </Chip>
        </div>
      }
      bodyClassName="flex flex-col gap-2.5 overflow-hidden p-3.5"
    >
      <p className="shrink-0 text-[15px] font-semibold text-ink">{instruction}</p>

      <div className="min-h-0 flex-1">
        <CodeEditor
          value={code}
          onChange={onChangeCode}
          errorLine={errorLine}
          highlightLines={highlightLines}
          onRunShortcut={onRunShortcut}
          onSubmitShortcut={onSubmitShortcut}
        />
      </div>

      {isProject && remixSlots && onPickRemixOption && (
        <RemixChips remixSlots={remixSlots} onPickOption={onPickRemixOption} />
      )}

      {/* Mission Checklist with gentle pass sparkle (T-153, <= 2 flashes/sec) */}
      <ul
        aria-label="미션 체크리스트"
        className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 rounded-input border border-line bg-bg px-3.5 py-2"
      >
        {missions.map((mission) => {
          const passed = Boolean(missionResults[mission.id]);
          return (
            <motion.li
              key={`${mission.id}-${passed ? 'pass' : 'todo'}`}
              initial={
                passed && !prefersReducedMotion ? { scale: 0.92 } : false
              }
              animate={{ scale: 1 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-1.5 text-[14px] font-semibold"
            >
              {passed ? (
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
              <span className={passed ? 'text-success-ink' : 'text-ink'}>
                {mission.label}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </Pane>
  );
}
