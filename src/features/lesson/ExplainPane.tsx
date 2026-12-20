import { Fragment } from 'react';
import { Lightbulb, Palette, Sparkles } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import type { ExplainBlock, LessonProject } from '@/lib/schema';
import { Chip, Pane } from '@/ui';

export interface ExplainPaneProps {
  goal: string;
  blocks: ExplainBlock[];
  project?: LessonProject;
  className?: string;
}

const INLINE_CODE_REGEX = /(`[^`]+`|\b(?:print|input|int|str|float|len|range)\(\))/g;

function renderTextWithCodeChips(body: string) {
  const parts = body.split(INLINE_CODE_REGEX);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <Chip key={idx} variant="code" className="mx-0.5 align-baseline text-[14px]">
          {part.slice(1, -1)}
        </Chip>
      );
    }
    if (/^(?:print|input|int|str|float|len|range)\(\)$/.test(part)) {
      return (
        <Chip key={idx} variant="code" className="mx-0.5 align-baseline text-[14px]">
          {part}
        </Chip>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export function ExplainPane({ goal, blocks, project, className }: ExplainPaneProps) {
  return (
    <Pane
      variant="explain"
      className={className}
      bodyClassName="flex flex-col gap-3"
    >
      {project && (
        <div className="flex flex-col gap-2">
          {project.isBoss && (
            <div className="rounded-input border border-accent/60 bg-accent-tint px-3 py-2 text-[13px] font-extrabold text-accent-ink">
              {COPY.project.bossBanner}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            <Chip
              variant="status"
              tone="info"
              icon={<Palette className="h-3.5 w-3.5" />}
            >
              {COPY.project.todayWorkBadge}
            </Chip>
            <Chip variant="status" tone="warning">
              {COPY.project.levels[project.level]}
            </Chip>
            <Chip
              variant="status"
              tone="success"
              icon={<Sparkles className="h-3.5 w-3.5" />}
            >
              {COPY.project.oneChangeRule}
            </Chip>
          </div>
        </div>
      )}

      <p className="text-[14px] font-bold text-pane-explain-ink">{goal}</p>

      {blocks.map((block, idx) => {
        if (block.kind === 'text') {
          return (
            <p key={idx} className="text-[16px] leading-[1.6] text-ink">
              {renderTextWithCodeChips(block.body)}
            </p>
          );
        }

        if (block.kind === 'analogy') {
          return (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-input border border-line bg-bg px-3.5 py-2.5"
            >
              <span className="text-[24px] leading-none" aria-hidden="true">
                {block.emoji}
              </span>
              <p className="text-[15px] font-semibold leading-[1.55] text-ink">
                {renderTextWithCodeChips(block.body)}
              </p>
            </div>
          );
        }

        return (
          <div
            key={idx}
            className="flex items-start gap-2.5 rounded-input border border-accent/35 bg-accent-tint px-3.5 py-2.5 text-accent-ink"
          >
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="text-[14px] font-semibold leading-[1.5]">
              {renderTextWithCodeChips(block.body)}
            </p>
          </div>
        );
      })}

      {project && project.remixSlots.length > 0 && (
        <div className="flex flex-col gap-1.5 rounded-input border border-pane-practice/45 bg-pane-practice-tint/60 px-3.5 py-2.5">
          <span className="text-[12px] font-extrabold text-pane-practice-ink">
            {COPY.project.remixGuideTitle}
          </span>
          <ul className="flex flex-col gap-1 text-[13px] font-semibold text-ink">
            {project.remixSlots.map((slot) => (
              <li key={`${slot.line}-${slot.label}`} className="flex items-center gap-2">
                <span className="rounded-chip bg-pane-practice/20 px-2 py-0.5 font-mono text-[12px] font-bold text-pane-practice-ink">
                  {COPY.project.lineTag(slot.line)}
                </span>
                <span>{slot.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Pane>
  );
}
