import type { ReactNode } from 'react';
import { BookOpen, Eye, PencilLine, Terminal } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { cn } from '@/lib/utils';

export type PaneVariant = 'explain' | 'example' | 'practice' | 'result';

export interface PaneProps {
  variant: PaneVariant;
  title?: string;
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  ariaLive?: 'off' | 'polite' | 'assertive';
}

interface PaneMeta {
  stepNumber: string;
  defaultTitle: string;
  Icon: typeof BookOpen;
  headerBg: string;
  headerInk: string;
  accentDot: string;
  borderAccent: string;
}

const PANE_META: Record<PaneVariant, PaneMeta> = {
  explain: {
    stepNumber: '①',
    defaultTitle: COPY.ui.panes.explain,
    Icon: BookOpen,
    headerBg: 'bg-pane-explain-tint',
    headerInk: 'text-pane-explain-ink',
    accentDot: 'text-pane-explain',
    borderAccent: 'border-pane-explain/25',
  },
  example: {
    stepNumber: '②',
    defaultTitle: COPY.ui.panes.example,
    Icon: Eye,
    headerBg: 'bg-pane-example-tint',
    headerInk: 'text-pane-example-ink',
    accentDot: 'text-pane-example',
    borderAccent: 'border-pane-example/25',
  },
  practice: {
    stepNumber: '③',
    defaultTitle: COPY.ui.panes.practice,
    Icon: PencilLine,
    headerBg: 'bg-pane-practice-tint',
    headerInk: 'text-pane-practice-ink',
    accentDot: 'text-pane-practice',
    borderAccent: 'border-pane-practice/30',
  },
  result: {
    stepNumber: '④',
    defaultTitle: COPY.ui.panes.result,
    Icon: Terminal,
    headerBg: 'bg-pane-result-tint',
    headerInk: 'text-pane-result-ink',
    accentDot: 'text-pane-result',
    borderAccent: 'border-pane-result/30',
  },
};

export function Pane({
  variant,
  title,
  headerRight,
  children,
  className,
  bodyClassName,
  ariaLive,
}: PaneProps) {
  const meta = PANE_META[variant];
  const resolvedTitle = title ?? meta.defaultTitle;
  const Icon = meta.Icon;

  return (
    <section
      role="region"
      aria-label={`${meta.stepNumber} ${resolvedTitle}`}
      className={cn(
        'flex min-h-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card',
        className,
      )}
    >
      <header
        className={cn(
          'flex shrink-0 items-center justify-between gap-3 border-b px-4 py-2.5',
          meta.headerBg,
          meta.borderAccent,
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={cn('text-[16px] font-extrabold leading-none', meta.accentDot)}
            aria-hidden="true"
          >
            {meta.stepNumber}
          </span>
          <Icon className={cn('h-4 w-4 shrink-0', meta.headerInk)} aria-hidden="true" />
          <h2
            className={cn(
              'truncate text-[15px] font-bold leading-tight',
              meta.headerInk,
            )}
          >
            {resolvedTitle}
          </h2>
        </div>
        {headerRight && (
          <div className="flex shrink-0 items-center gap-2">{headerRight}</div>
        )}
      </header>

      <div
        aria-live={ariaLive}
        className={cn(
          'pane-scroll min-h-0 flex-1 overflow-y-auto p-4',
          bodyClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
