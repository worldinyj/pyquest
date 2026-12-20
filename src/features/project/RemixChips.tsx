import { Wand2 } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import type { LessonProject } from '@/lib/schema';

export interface RemixChipsProps {
  remixSlots: LessonProject['remixSlots'];
  onPickOption: (line: number, option: string) => void;
}

/**
 * 03_UXUI §4.8 & §6 RemixChips:
 * 프로젝트 데이에서 타이핑 부담 없이 한 번 눌러 바꿀 수 있는 선택 칩
 */
export function RemixChips({ remixSlots, onPickOption }: RemixChipsProps) {
  const slotsWithOptions = remixSlots.filter(
    (slot) => slot.options && slot.options.length > 0,
  );
  if (slotsWithOptions.length === 0) return null;

  return (
    <div className="flex shrink-0 flex-col gap-1.5 rounded-input border border-pane-practice/45 bg-pane-practice-tint/60 px-3 py-2">
      <div className="flex items-center gap-1.5 text-[12px] font-extrabold text-pane-practice-ink">
        <Wand2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{COPY.project.remixChipsTitle}</span>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        {slotsWithOptions.map((slot) => (
          <div
            key={`${slot.line}-${slot.label}`}
            className="flex flex-wrap items-center gap-1.5"
          >
            <span className="text-[12px] font-bold text-ink-soft">
              {COPY.project.lineTag(slot.line)} {slot.label}:
            </span>
            {slot.options?.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => onPickOption(slot.line, opt)}
                className="h-7 cursor-pointer rounded-chip border border-pane-practice/50 bg-surface px-2.5 text-[12px] font-bold text-ink transition-colors hover:border-primary hover:bg-primary-tint hover:text-primary-ink"
              >
                {opt}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
