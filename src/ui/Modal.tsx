import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { COPY } from '@/data/copy.ko';
import { cn } from '@/lib/utils';

export type ModalVariant = 'center' | 'bottom';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  variant?: ModalVariant;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export function Modal({
  open,
  onClose,
  title,
  variant = 'center',
  children,
  footer,
  className,
}: ModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move keyboard focus into dialog for screen-reader & keyboard users
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  const isBottom = variant === 'bottom';

  return (
    <AnimatePresence>
      {open && (
        <div
          className={cn(
            'fixed inset-0 z-50 flex p-4',
            isBottom ? 'items-end justify-center pb-6' : 'items-center justify-center',
          )}
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-overlay-scrim"
          />

          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : isBottom
                  ? { opacity: 0, y: 24 }
                  : { opacity: 0, scale: 0.96, y: 8 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : isBottom
                  ? { opacity: 1, y: 0 }
                  : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : isBottom
                  ? { opacity: 0, y: 18 }
                  : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={{ duration: 0.18 }}
            className={cn(
              'relative z-10 flex max-h-[90vh] w-full flex-col rounded-card border border-line bg-surface-elevated text-ink shadow-modal focus:outline-none',
              isBottom ? 'max-w-2xl' : 'max-w-md',
              className,
            )}
          >
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-6 py-4">
              <h2 className="text-[19px] font-bold leading-snug text-ink">{title}</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={COPY.ui.close}
                className="-mr-2 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-button text-ink-soft hover:bg-line/40 hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            <div className="pane-scroll overflow-y-auto px-6 py-5 text-[16px] leading-relaxed text-ink">
              {children}
            </div>

            {footer && (
              <footer className="flex shrink-0 items-center justify-end gap-3 border-t border-line px-6 py-4">
                {footer}
              </footer>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
