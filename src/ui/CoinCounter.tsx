import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { COPY } from '@/data/copy.ko';
import { ECONOMY } from '@/data/economy';
import { cn } from '@/lib/utils';
import { ProgressBar } from './ProgressBar';

export interface CoinCounterProps {
  coins: number;
  gems: number;
  level: number;
  xp: number;
  unlockedSlots: number;
  className?: string;
}

function useRollingNumber(target: number, disabled: boolean): {
  display: number;
  bouncing: boolean;
} {
  const [display, setDisplay] = useState(target);
  const [bouncing, setBouncing] = useState(false);
  const prevRef = useRef(target);

  useEffect(() => {
    const startValue = prevRef.current;
    if (startValue === target) return;

    const increased = target > startValue;
    prevRef.current = target;

    if (disabled) {
      setDisplay(target);
      return;
    }

    if (increased) {
      setBouncing(true);
    }

    const duration = 380;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(startValue + (target - startValue) * eased);
      setDisplay(nextVal);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
        setBouncing(false);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, disabled]);

  return { display, bouncing };
}

/**
 * 03_UXUI §6 CoinCounter:
 * 상단바 코인/보석 카운터 — 숫자 롤링, 획득 시 튀는 효과, 클릭 시 보유 현황 팝오버
 */
export function CoinCounter({
  coins,
  gems,
  level,
  xp,
  unlockedSlots,
  className,
}: CoinCounterProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const rollingCoins = useRollingNumber(coins, prefersReducedMotion);
  const rollingGems = useRollingNumber(gems, prefersReducedMotion);
  const neededXp = ECONOMY.levelXp(level);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={COPY.wallet.openAria}
        className="flex h-10 cursor-pointer items-center gap-3 rounded-chip border border-line bg-bg px-3.5 text-[15px] font-extrabold tabular-nums text-ink transition-colors hover:border-primary/40 hover:bg-primary-tint/50"
      >
        <span
          className={cn(
            'inline-flex items-center gap-1 whitespace-nowrap transition-transform duration-200',
            rollingCoins.bouncing && 'scale-110',
          )}
        >
          <span aria-hidden="true">🪙</span>
          <span>{rollingCoins.display.toLocaleString('ko-KR')}</span>
        </span>
        <span className="h-3.5 w-px bg-line" aria-hidden="true" />
        <span
          className={cn(
            'inline-flex items-center gap-1 whitespace-nowrap transition-transform duration-200',
            rollingGems.bouncing && 'scale-110',
          )}
        >
          <span aria-hidden="true">💎</span>
          <span>{rollingGems.display.toLocaleString('ko-KR')}</span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={COPY.wallet.popoverTitle}
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-64 rounded-card border border-line bg-surface p-4 shadow-modal"
        >
          <div className="flex items-center justify-between gap-2 pb-3">
            <p className="text-[15px] font-extrabold text-ink">
              {COPY.wallet.popoverTitle}
            </p>
            <span className="rounded-chip bg-primary-tint px-2.5 py-0.5 text-[12px] font-extrabold text-primary-ink">
              {COPY.wallet.levelLabel(level)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pb-3">
            <div className="rounded-input border border-line bg-bg px-3 py-2">
              <span className="block text-[11px] font-bold text-ink-soft">
                {COPY.wallet.coinsLabel}
              </span>
              <span className="text-[17px] font-extrabold tabular-nums text-ink">
                🪙 {coins.toLocaleString('ko-KR')}
              </span>
            </div>
            <div className="rounded-input border border-line bg-bg px-3 py-2">
              <span className="block text-[11px] font-bold text-ink-soft">
                {COPY.wallet.gemsLabel}
              </span>
              <span className="text-[17px] font-extrabold tabular-nums text-ink">
                💎 {gems.toLocaleString('ko-KR')}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 pb-3">
            <ProgressBar
              variant="linear"
              value={xp}
              max={neededXp}
              label={COPY.wallet.xpLabel(xp, neededXp)}
              tone="primary"
            />
            <p className="text-[12px] font-semibold text-ink-soft">
              {COPY.wallet.slotsLabel(unlockedSlots)}
            </p>
          </div>

          <p className="border-t border-line pt-2.5 text-[12px] text-ink-soft">
            {COPY.wallet.popoverTip}
          </p>
        </div>
      )}
    </div>
  );
}
