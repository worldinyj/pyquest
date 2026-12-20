import { useEffect } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { COPY } from '@/data/copy.ko';
import { cn } from '@/lib/utils';

export type ToastVariant = 'info' | 'success' | 'error';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastProps {
  open: boolean;
  variant?: ToastVariant;
  message: string;
  durationMs?: number;
  action?: ToastAction;
  onClose: () => void;
}

const VARIANT_STYLES: Record<
  ToastVariant,
  { container: string; Icon: typeof Info; iconColor: string }
> = {
  info: {
    container: 'border-primary/35 bg-surface-elevated text-ink',
    Icon: Info,
    iconColor: 'text-primary',
  },
  success: {
    container: 'border-success/45 bg-surface-elevated text-ink',
    Icon: CheckCircle2,
    iconColor: 'text-success',
  },
  error: {
    container: 'border-danger/45 bg-surface-elevated text-ink',
    Icon: AlertCircle,
    iconColor: 'text-danger',
  },
};

export function Toast({
  open,
  variant = 'info',
  message,
  durationMs = 3000,
  action,
  onClose,
}: ToastProps) {
  const prefersReducedMotion = useReducedMotion();
  const style = VARIANT_STYLES[variant];
  const Icon = style.Icon;

  useEffect(() => {
    if (!open || durationMs <= 0) return;
    const timer = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timer);
  }, [open, durationMs, onClose, message]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.18 }}
          className={cn(
            'fixed bottom-6 left-1/2 z-50 flex max-w-[90vw] -translate-x-1/2 items-center gap-3 rounded-card border px-4 py-3 shadow-modal',
            style.container,
          )}
        >
          <Icon className={cn('h-5 w-5 shrink-0', style.iconColor)} aria-hidden="true" />
          <span className="text-[15px] font-semibold">{message}</span>
          {action && (
            <button
              type="button"
              onClick={action.onClick}
              className="ml-1 shrink-0 cursor-pointer whitespace-nowrap rounded-button bg-primary-tint px-3 py-1.5 text-[13px] font-bold text-primary-ink hover:opacity-90"
            >
              {action.label}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={COPY.ui.close}
            className="-mr-2 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-button text-ink-soft hover:bg-line/40 hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
