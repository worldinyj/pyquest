import { Gift, Sparkles } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { ECONOMY } from '@/data/economy';
import { getRegionByChapter } from '@/data/regions';
import { getChapterNumberForDay } from '@/data/curriculum';
import type { Progress } from '@/lib/schema';
import { ProgressBar } from '@/ui';

export interface NextRewardGoal {
  label: string;
  current: number;
  max: number;
  emoji: string;
}

/**
 * 03_UXUI SCR-02 / T-150:
 * 가장 가까운 다음 목표 1개만 골라 반환 (일일 상자 / 섬 레벨업 / 별 목표 중 달성률이 가장 높은 것)
 */
export function computeClosestRewardGoal(progress: Progress): NextRewardGoal {
  const { wallet, quests } = progress.game;
  const neededXp = ECONOMY.levelXp(wallet.level);
  const xpLeft = Math.max(1, neededXp - wallet.xp);

  const dailyTotal = quests.daily.length || 3;
  const dailyDone = quests.daily.filter((q) => q.progress >= q.goal).length;
  const dailyLeft = Math.max(0, dailyTotal - dailyDone);

  const candidates: Array<NextRewardGoal & { ratio: number }> = [];

  if (dailyLeft > 0) {
    candidates.push({
      label: COPY.nextGoal.toDailyChest(dailyLeft),
      current: dailyDone,
      max: dailyTotal,
      emoji: '🎁',
      ratio: dailyDone / dailyTotal,
    });
  }

  candidates.push({
    label: COPY.nextGoal.toLevelUp(xpLeft, wallet.level + 1),
    current: wallet.xp,
    max: neededXp,
    emoji: '🏝️',
    ratio: wallet.xp / neededXp,
  });

  // 다음 별 마일스톤 (15, 30, 50, 100, ...)
  const starStep = 15;
  const nextStarTarget =
    (Math.floor(progress.totalStars / starStep) + 1) * starStep;
  const starsLeft = nextStarTarget - progress.totalStars;
  const starsInBucket = progress.totalStars % starStep;
  candidates.push({
    label: COPY.nextGoal.toNextBadgeStars(starsLeft),
    current: starsInBucket,
    max: starStep,
    emoji: '⭐',
    ratio: starsInBucket / starStep,
  });

  candidates.sort((a, b) => b.ratio - a.ratio);
  const best = candidates[0];
  return {
    label: best.label,
    current: best.current,
    max: best.max,
    emoji: best.emoji,
  };
}

export interface NextRewardGaugeProps {
  progress: Progress;
  compact?: boolean;
}

export function NextRewardGauge({ progress, compact = false }: NextRewardGaugeProps) {
  const goal = computeClosestRewardGoal(progress);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-ink">
          <span aria-hidden="true">{goal.emoji}</span>
          <span>{compact ? goal.label : COPY.nextGoal.title}</span>
        </span>
        {!compact && (
          <span className="text-[13px] font-bold text-primary-ink">
            {goal.label}
          </span>
        )}
      </div>
      <ProgressBar
        variant="linear"
        value={goal.current}
        max={goal.max}
        showPercent
        tone="primary"
      />
    </div>
  );
}

export interface TomorrowPreviewCardProps {
  currentDay: number;
}

export function TomorrowPreviewCard({ currentDay }: TomorrowPreviewCardProps) {
  const currentChapter = getChapterNumberForDay(currentDay);
  const nextRegion = getRegionByChapter(Math.min(12, currentChapter + 1));

  return (
    <div className="flex items-center gap-3 rounded-input border border-dashed border-primary/40 bg-primary-tint/55 px-3.5 py-3 text-left">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-surface text-[22px] shadow-card">
        <Gift className="h-5 w-5 text-primary" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-[13px] font-extrabold text-primary-ink">
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{COPY.nextGoal.tomorrowTitle}</span>
        </div>
        <p className="mt-0.5 text-[13px] leading-snug text-ink-soft">
          {COPY.nextGoal.tomorrowBody(nextRegion.name)}
        </p>
      </div>
    </div>
  );
}
