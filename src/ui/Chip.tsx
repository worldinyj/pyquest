import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type ChipVariant = 'code' | 'status';
export type ChipTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: ChipVariant;
  tone?: ChipTone;
  icon?: ReactNode;
  children: ReactNode;
}

const TONE_CLASSES: Record<ChipTone, string> = {
  info: 'bg-primary-tint text-primary-ink border-primary/25',
  success: 'bg-success-tint text-success-ink border-success/30',
  warning: 'bg-accent-tint text-accent-ink border-accent/40',
  danger: 'bg-danger-tint text-danger-ink border-danger/35',
  neutral: 'bg-bg text-ink-soft border-line',
};

export function Chip({
  variant = 'status',
  tone = 'neutral',
  icon,
  className,
  children,
  ...props
}: ChipProps) {
  if (variant === 'code') {
    return (
      <span
        className={cn(
          'inline-flex shrink-0 items-center whitespace-nowrap rounded-chip border border-line bg-code-bg px-2.5 py-0.5 font-mono text-[15px] font-medium text-ink',
          className,
        )}
        {...props}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-chip border px-3 py-1 text-[13px] font-bold leading-none',
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
