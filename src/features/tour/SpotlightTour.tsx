import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, Check, Sparkles, X } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { useProgressStore } from '@/features/progress/progressStore';
import { playSfx } from '@/lib/sfx';
import { Button, Mascot, type MascotColor } from '@/ui';
import { useTourStore } from './tourStore';
import {
  type LessonTourMobileTab,
  TOUR_STEPS_MAP,
  type TourId,
  type TourPlacement,
} from './tourTypes';

const VALID_COLORS = new Set<MascotColor>([
  'mint',
  'sky',
  'lavender',
  'peach',
  'lemon',
  'berry',
]);

function safeMascotColor(color?: string): MascotColor {
  return color && VALID_COLORS.has(color as MascotColor)
    ? (color as MascotColor)
    : 'mint';
}

interface RectBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

const SPOTLIGHT_PADDING = 8;
const VIEWPORT_MARGIN = 16;
const CARD_GAP = 14;
const CARD_MAX_WIDTH = 360;

function isElementVisible(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;
  const style = window.getComputedStyle(el);
  return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
}

function findVisibleTarget(selector?: string): HTMLElement | null {
  if (!selector || typeof document === 'undefined') return null;
  const candidates = document.querySelectorAll<HTMLElement>(selector);
  for (const el of candidates) {
    if (isElementVisible(el)) return el;
  }
  return null;
}

function computeTooltipCoords(
  targetRect: RectBox | null,
  cardWidth: number,
  cardHeight: number,
  preferred: TourPlacement,
): { top: number; left: number } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  if (!targetRect || preferred === 'center') {
    return {
      top: Math.max(VIEWPORT_MARGIN, Math.round((vh - cardHeight) / 2)),
      left: Math.max(VIEWPORT_MARGIN, Math.round((vw - cardWidth) / 2)),
    };
  }

  const clampLeft = (x: number) =>
    Math.max(VIEWPORT_MARGIN, Math.min(x, vw - cardWidth - VIEWPORT_MARGIN));
  const clampTop = (y: number) =>
    Math.max(VIEWPORT_MARGIN, Math.min(y, vh - cardHeight - VIEWPORT_MARGIN));

  const spaceBottom = vh - (targetRect.top + targetRect.height) - VIEWPORT_MARGIN;
  const spaceTop = targetRect.top - VIEWPORT_MARGIN;
  const spaceRight = vw - (targetRect.left + targetRect.width) - VIEWPORT_MARGIN;
  const spaceLeft = targetRect.left - VIEWPORT_MARGIN;

  const order: TourPlacement[] =
    preferred === 'top'
      ? ['top', 'bottom', 'right', 'left']
      : preferred === 'left'
        ? ['left', 'right', 'bottom', 'top']
        : preferred === 'right'
          ? ['right', 'left', 'bottom', 'top']
          : ['bottom', 'top', 'right', 'left'];

  for (const dir of order) {
    if (dir === 'bottom' && spaceBottom >= cardHeight + CARD_GAP) {
      return {
        top: targetRect.top + targetRect.height + CARD_GAP,
        left: clampLeft(targetRect.left + targetRect.width / 2 - cardWidth / 2),
      };
    }
    if (dir === 'top' && spaceTop >= cardHeight + CARD_GAP) {
      return {
        top: targetRect.top - cardHeight - CARD_GAP,
        left: clampLeft(targetRect.left + targetRect.width / 2 - cardWidth / 2),
      };
    }
    if (dir === 'right' && spaceRight >= cardWidth + CARD_GAP) {
      return {
        top: clampTop(targetRect.top + targetRect.height / 2 - cardHeight / 2),
        left: targetRect.left + targetRect.width + CARD_GAP,
      };
    }
    if (dir === 'left' && spaceLeft >= cardWidth + CARD_GAP) {
      return {
        top: clampTop(targetRect.top + targetRect.height / 2 - cardHeight / 2),
        left: targetRect.left - cardWidth - CARD_GAP,
      };
    }
  }

  // Fallback: place cleanly inside viewport without overlapping center too harshly
  return {
    top: clampTop(
      spaceBottom >= spaceTop
        ? Math.min(targetRect.top + targetRect.height + CARD_GAP, vh - cardHeight - VIEWPORT_MARGIN)
        : VIEWPORT_MARGIN,
    ),
    left: clampLeft(targetRect.left + targetRect.width / 2 - cardWidth / 2),
  };
}

export interface SpotlightTourProps {
  /** Only renders when this tourId is the active tour in useTourStore */
  tourId: TourId;
  /** Optional callback to switch narrow-screen lesson tabs when step changes */
  onRequestMobileTab?: (tab: LessonTourMobileTab) => void;
}

/**
 * Interactive Spotlight Onboarding Tour (Coachmarks)
 * - Dims viewport with a rounded SVG cutout mask spotlighting the live target element
 * - Smoothly scrolls target into view and keeps Mascot Pie guide card inside viewport bounds
 * - Keyboard accessible (Escape to skip, Left/Right arrows to step)
 */
export function SpotlightTour({ tourId, onRequestMobileTab }: SpotlightTourProps) {
  const activeTour = useTourStore((s) => s.activeTour);
  const stepIndex = useTourStore((s) => s.stepIndex);
  const nextStep = useTourStore((s) => s.nextStep);
  const prevStep = useTourStore((s) => s.prevStep);
  const skipTour = useTourStore((s) => s.skipTour);

  const profile = useProgressStore((s) => s.profile);
  const soundEnabled = useProgressStore((s) => s.progress.settings.sound);
  const mascotColor = safeMascotColor(profile?.avatarColor);

  const isOpen = activeTour === tourId;
  const steps = TOUR_STEPS_MAP[tourId];
  const step = isOpen ? steps[stepIndex] ?? null : null;

  const maskId = useId();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [targetRect, setTargetRect] = useState<RectBox | null>(null);
  const [cardPos, setCardPos] = useState<{ top: number; left: number }>({
    top: 120,
    left: 24,
  });

  const measureAndPosition = useCallback(() => {
    if (!step) return;
    const targetEl = findVisibleTarget(step.target);
    let nextRect: RectBox | null = null;

    if (targetEl) {
      const r = targetEl.getBoundingClientRect();
      nextRect = {
        top: Math.max(4, r.top - SPOTLIGHT_PADDING),
        left: Math.max(4, r.left - SPOTLIGHT_PADDING),
        width: Math.min(window.innerWidth - 8, r.width + SPOTLIGHT_PADDING * 2),
        height: Math.min(window.innerHeight - 8, r.height + SPOTLIGHT_PADDING * 2),
      };
    }

    setTargetRect(nextRect);

    const cardWidth = Math.min(
      CARD_MAX_WIDTH,
      cardRef.current?.offsetWidth || CARD_MAX_WIDTH,
      window.innerWidth - VIEWPORT_MARGIN * 2,
    );
    const cardHeight = cardRef.current?.offsetHeight || 230;
    setCardPos(
      computeTooltipCoords(nextRect, cardWidth, cardHeight, step.placement ?? 'bottom'),
    );
  }, [step]);

  // Switch mobile lesson tab if needed, scroll target into view, and measure
  useEffect(() => {
    if (!isOpen || !step) return;

    if (step.mobileTab && onRequestMobileTab) {
      onRequestMobileTab(step.mobileTab);
    }

    const scrollTimer = window.setTimeout(() => {
      const el = findVisibleTarget(step.target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      }
      measureAndPosition();
    }, 60);

    const settleTimer = window.setTimeout(() => {
      measureAndPosition();
    }, 340);

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(settleTimer);
    };
  }, [isOpen, step, onRequestMobileTab, measureAndPosition]);

  // Re-measure on resize, scroll, and card size updates
  useLayoutEffect(() => {
    if (!isOpen || !step) return;
    measureAndPosition();

    const handleUpdate = () => measureAndPosition();
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('scroll', handleUpdate, true);

    return () => {
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('scroll', handleUpdate, true);
    };
  }, [isOpen, step, measureAndPosition]);

  const handleNext = useCallback(() => {
    const result = nextStep();
    playSfx(result === 'finished' ? 'pass' : 'click', soundEnabled);
  }, [nextStep, soundEnabled]);

  const handlePrev = useCallback(() => {
    prevStep();
    playSfx('click', soundEnabled);
  }, [prevStep, soundEnabled]);

  const handleSkip = useCallback(() => {
    skipTour();
    playSfx('click', soundEnabled);
  }, [skipTour, soundEnabled]);

  // Keyboard navigation: Escape / ArrowRight / ArrowLeft
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleSkip();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleNext, handlePrev, handleSkip]);

  if (!isOpen || !step || typeof document === 'undefined') {
    return null;
  }

  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;

  return createPortal(
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spotlight-tour-title"
      aria-describedby="spotlight-tour-body"
    >
      {/* SVG Spotlight Mask Backdrop */}
      <svg
        className="pointer-events-auto fixed inset-0 h-full w-full"
        aria-hidden="true"
        onClick={handleSkip}
      >
        <defs>
          <mask id={maskId}>
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            {targetRect && (
              <rect
                x={targetRect.left}
                y={targetRect.top}
                width={targetRect.width}
                height={targetRect.height}
                rx="16"
                ry="16"
                fill="black"
                className="transition-all duration-[220ms] ease-out"
              />
            )}
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgba(15, 23, 42, 0.62)"
          mask={`url(#${maskId})`}
        />
      </svg>

      {/* Highlight Ring around Spotlighted Target */}
      {targetRect && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed rounded-[16px] border-2 border-primary ring-4 ring-primary/30 transition-all duration-[220ms] ease-out"
          style={{
            top: targetRect.top,
            left: targetRect.left,
            width: targetRect.width,
            height: targetRect.height,
          }}
        />
      )}

      {/* Floating Mascot Guide Card */}
      <div
        ref={cardRef}
        style={{
          top: cardPos.top,
          left: cardPos.left,
          width: `min(${CARD_MAX_WIDTH}px, calc(100vw - ${VIEWPORT_MARGIN * 2}px))`,
        }}
        className="fixed z-10 rounded-card border-2 border-primary/50 bg-surface p-5 text-ink shadow-lift transition-[top,left] duration-[220ms] ease-out"
      >
        {/* Top Row: Category + Step Progress Pill + Close/Skip */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-chip bg-primary-tint px-2.5 py-1 text-[12px] font-extrabold text-primary-ink tabular-nums">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {COPY.tour.stepCounter(stepIndex + 1, steps.length)}
              </span>
            </span>
            <span className="truncate rounded-chip border border-line bg-bg px-2 py-0.5 text-[11px] font-bold text-ink-soft">
              {step.category}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-button px-2 text-[12px] font-bold text-ink-soft transition-colors hover:bg-bg hover:text-ink"
            aria-label={COPY.tour.skipBtn}
          >
            <span>{COPY.tour.skipBtn}</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Body with Mascot Pie */}
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-card border border-line bg-bg">
            <Mascot
              state={step.mascotState ?? 'cheer'}
              color={mascotColor}
              size="sm"
              className="h-10 w-10"
            />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <h2
              id="spotlight-tour-title"
              className="text-[16px] font-extrabold leading-snug text-ink"
            >
              {step.title}
            </h2>
            <p
              id="spotlight-tour-body"
              className="text-[14px] leading-relaxed text-ink-soft"
            >
              {step.body}
            </p>
            {step.tip && (
              <p className="rounded-button bg-accent-tint/70 px-2.5 py-1.5 text-[12px] font-bold text-accent-ink">
                💡 {step.tip}
              </p>
            )}
          </div>
        </div>

        {/* Smooth Progress Bar + Navigation Buttons */}
        <div className="mt-4 flex flex-col gap-3 border-t border-line pt-3.5">
          <div
            className="h-1.5 w-full overflow-hidden rounded-chip bg-line/70"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-chip bg-primary transition-[width] duration-[220ms] ease-out"
              style={{ width: `${Math.round(((stepIndex + 1) / steps.length) * 100)}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-bold tabular-nums text-ink-soft">
              {Math.round(((stepIndex + 1) / steps.length) * 100)}% 완료
            </span>

            <div className="flex items-center gap-2">
              {!isFirst && (
                <Button
                  variant="ghost"
                  size="md"
                  onClick={handlePrev}
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                  className="h-9 px-3 text-[13px]"
                >
                  {COPY.tour.prevBtn}
                </Button>
              )}
              <Button
                variant={isLast ? 'success' : 'primary'}
                size="md"
                onClick={handleNext}
                rightIcon={
                  isLast ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />
                }
                className="h-9 px-3.5 text-[13px]"
              >
                {isLast ? COPY.tour.doneBtn : COPY.tour.nextBtn}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
