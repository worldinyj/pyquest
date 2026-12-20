import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FastForward,
  Flame,
  Gift,
  Home,
  MapPin,
  Palmtree,
  Shield,
  Sparkles,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { getBadgeById } from '@/data/badges';
import { COPY } from '@/data/copy.ko';
import { ECONOMY } from '@/data/economy';
import { getRegionById } from '@/data/regions';
import { ChestOpenModal } from '@/features/game/ChestOpenModal';
import {
  NextRewardGauge,
  TomorrowPreviewCard,
} from '@/features/game/NextRewardGauge';
import type { RewardBundle } from '@/features/game/rewardEngine';
import type { ChestTier, Progress } from '@/lib/schema';
import { playSfx } from '@/lib/sfx';
import {
  Button,
  Mascot,
  Modal,
  StarRating,
  type MascotColor,
} from '@/ui';

export interface LessonCompleteModalProps {
  open: boolean;
  day: number;
  lessonTitle: string;
  stars: 1 | 2 | 3;
  streakCount: number;
  shieldUsed: boolean;
  newBadgeIds: string[];
  lessonsCompletedToday: number;
  reward: RewardBundle;
  newlyCompletedQuestIds: string[];
  earnedChests: Array<{ id: string; tier: ChestTier }>;
  unlockedRegionId?: string;
  updatedProgress: Progress;
  soundEnabled: boolean;
  canAffordNewItem: boolean;
  mascotColor?: MascotColor;
  onClose: () => void;
  onGoHome: () => void;
  onGoIsland: () => void;
  onGoNextLesson: () => void;
  onOpenCertificate?: () => void;
}

const FINAL_STAGE = 6;

/**
 * SCR-05 보상 연출 시퀀스 (T-149, 총 <= 6초, [건너뛰기] 항상 표시):
 * 1. ★ 별 팝 -> 2. 코인 카운트업 -> 3. 퀘스트 완료 알림 -> 4. 보물상자 열기
 * -> 5. 레벨업/지역 해금/배지 -> 6. 다음 보상 게이지 + 내일 미리보기
 * (모든 보상은 이미 저장 완료되어 건너뛰어도 손실 없음)
 */
export function LessonCompleteModal({
  open,
  day,
  lessonTitle,
  stars,
  streakCount,
  shieldUsed,
  newBadgeIds,
  lessonsCompletedToday,
  reward,
  newlyCompletedQuestIds,
  earnedChests,
  unlockedRegionId,
  updatedProgress,
  soundEnabled,
  canAffordNewItem,
  mascotColor = 'mint',
  onClose,
  onGoHome,
  onGoIsland,
  onGoNextLesson,
  onOpenCertificate,
}: LessonCompleteModalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [stage, setStage] = useState(1);
  const [displayCoins, setDisplayCoins] = useState(0);
  const [softLimitOpen, setSoftLimitOpen] = useState(false);
  const [openingChest, setOpeningChest] = useState<{
    id: string;
    tier: ChestTier;
  } | null>(null);
  const [openedChestIds, setOpenedChestIds] = useState<string[]>([]);

  // 시퀀스 타이머 (총 ~3.4초 완료 <= 6초 상한)
  useEffect(() => {
    if (!open) return;

    playSfx('pass', soundEnabled);

    if (prefersReducedMotion) {
      setStage(FINAL_STAGE);
      setDisplayCoins(reward.coins);
      return;
    }

    setStage(1);
    setDisplayCoins(0);

    try {
      void confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.56 },
        disableForReducedMotion: true,
      });
    } catch {
      // Ignore canvas unavailability in tests
    }

    const timers: number[] = [];
    timers.push(
      window.setTimeout(() => {
        setStage((s) => Math.max(s, 2));
        if (reward.coins > 0) playSfx('coin', soundEnabled);
      }, 650),
    );
    timers.push(window.setTimeout(() => setStage((s) => Math.max(s, 3)), 1350));
    timers.push(window.setTimeout(() => setStage((s) => Math.max(s, 4)), 1950));
    timers.push(window.setTimeout(() => setStage((s) => Math.max(s, 5)), 2550));
    timers.push(window.setTimeout(() => setStage((s) => Math.max(s, FINAL_STAGE)), 3150));

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [open, prefersReducedMotion, reward.coins, soundEnabled]);

  // 코인 숫자 카운트업 (Stage 2 도달 시)
  useEffect(() => {
    if (!open || stage < 2) return;
    if (prefersReducedMotion || stage === FINAL_STAGE) {
      setDisplayCoins(reward.coins);
      return;
    }

    const start = performance.now();
    const duration = 550;
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayCoins(Math.round(reward.coins * eased));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayCoins(reward.coins);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [open, stage, reward.coins, prefersReducedMotion]);

  const handleSkip = () => {
    setStage(FINAL_STAGE);
    setDisplayCoins(reward.coins);
  };

  const badges = newBadgeIds
    .map((id) => getBadgeById(id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const unlockedRegion = unlockedRegionId
    ? getRegionById(unlockedRegionId)
    : undefined;

  const remainingEarnedChests = earnedChests.filter(
    (c) => !openedChestIds.includes(c.id),
  );

  const handleNextClick = () => {
    if (lessonsCompletedToday >= 1) {
      setSoftLimitOpen(true);
      return;
    }
    onGoNextLesson();
  };

  return (
    <>
      <Modal
        open={open && !softLimitOpen && !openingChest}
        onClose={onClose}
        variant="center"
        title={COPY.complete.title}
        footer={
          <div className="flex w-full flex-wrap items-center justify-between gap-2">
            <Button
              variant="ghost"
              size="md"
              leftIcon={<Home className="h-4 w-4" />}
              onClick={onGoHome}
            >
              {COPY.complete.goHomeBtn}
            </Button>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={canAffordNewItem ? 'success' : 'secondary'}
                size="md"
                leftIcon={<Palmtree className="h-4 w-4" />}
                onClick={onGoIsland}
              >
                {COPY.complete.goIslandBtn}
              </Button>
              {onOpenCertificate ? (
                <Button
                  variant="primary"
                  size="md"
                  leftIcon={<Award className="h-4 w-4" />}
                  onClick={onOpenCertificate}
                >
                  {COPY.graduation.openCertBtn}
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={handleNextClick}
                >
                  {COPY.complete.nextLessonBtn}
                </Button>
              )}
            </div>
          </div>
        }
      >
        <div className="relative flex flex-col items-center gap-3.5 text-center">
          {/* 항상 표시되는 [건너뛰기] 버튼 (NFR-10) */}
          {stage < FINAL_STAGE && (
            <div className="flex w-full justify-end">
              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-chip border border-line bg-bg px-3 text-[12px] font-bold text-ink-soft hover:text-ink"
              >
                <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{COPY.sequence.skipBtn}</span>
              </button>
            </div>
          )}

          {/* Stage 1: Mascot + Subtitle + Star Pop */}
          <Mascot state="cheer" color={mascotColor} size="sm" />
          <p className="text-[14px] font-bold text-ink-soft">
            {COPY.complete.subtitle(day, lessonTitle)}
          </p>
          <StarRating rating={stars} size="lg" animate />

          {/* Stage 2: Coin Count-Up + XP */}
          {stage >= 2 && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="flex w-full flex-col items-center gap-2 rounded-input border border-line bg-bg px-4 py-3"
            >
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-chip border border-coin/40 bg-accent-tint px-3.5 py-1 text-[16px] font-extrabold tabular-nums text-accent-ink">
                  <span aria-hidden="true">🪙</span>
                  <span>{COPY.complete.coinsEarned(displayCoins)}</span>
                </span>

                {reward.xp > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-chip border border-xp/40 bg-primary-tint px-3.5 py-1 text-[15px] font-extrabold tabular-nums text-primary-ink">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>{COPY.complete.xpEarned(reward.xp)}</span>
                  </span>
                )}

                <span className="inline-flex items-center gap-1 rounded-chip border border-line bg-surface px-3 py-1 text-[13px] font-bold text-ink">
                  <Flame className="h-3.5 w-3.5 text-danger" aria-hidden="true" />
                  <span>{COPY.complete.streakBonus(streakCount)}</span>
                </span>
              </div>

              {reward.firstLessonBonus > 0 && (
                <p className="text-[13px] font-bold text-success-ink">
                  {COPY.complete.firstLessonBonusNote(reward.firstLessonBonus)}
                </p>
              )}

              {reward.decayMultiplier < 1 && (
                <p className="text-[12px] font-medium text-ink-soft">
                  {COPY.complete.decayNote(Math.round(reward.decayMultiplier * 100))}
                </p>
              )}

              {shieldUsed && (
                <p className="flex items-center gap-1 text-[12px] font-semibold text-primary-ink">
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{COPY.complete.shieldNote}</span>
                </p>
              )}
            </motion.div>
          )}

          {/* Stage 3: Quest Completion Notice */}
          {stage >= 3 && newlyCompletedQuestIds.length > 0 && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22 }}
              className="flex w-full items-center justify-center gap-2 rounded-input border border-success/45 bg-success-tint px-3.5 py-2 text-[14px] font-extrabold text-success-ink"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{COPY.sequence.questProgressed(newlyCompletedQuestIds.length)}</span>
            </motion.div>
          )}

          {/* Stage 4: Earned Treasure Chest Open Prompt */}
          {stage >= 4 && remainingEarnedChests.length > 0 && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22 }}
              className="flex w-full flex-col gap-2 rounded-input border-2 border-accent bg-accent-tint/70 px-3.5 py-3"
            >
              <p className="text-[14px] font-extrabold text-accent-ink">
                {COPY.sequence.chestEarned}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {remainingEarnedChests.map((chest) => (
                  <Button
                    key={chest.id}
                    variant="primary"
                    size="md"
                    className="h-10 min-h-[40px] px-4 text-[14px]"
                    leftIcon={<Gift className="h-4 w-4" />}
                    onClick={() => setOpeningChest(chest)}
                  >
                    {COPY.chest.tiers[chest.tier]} {COPY.quests.openChestBtn}
                  </Button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Stage 5: Level-Up, Region Unlock, and New Badges */}
          {stage >= 5 && (reward.levelUp || unlockedRegion || badges.length > 0) && (
            <div className="flex w-full flex-col gap-2 text-left">
              {reward.levelUp && (
                <div className="rounded-input bg-primary-tint px-3.5 py-2 text-center text-[13px] font-extrabold text-primary-ink">
                  {COPY.complete.levelUpNotice(
                    reward.levelUp,
                    ECONOMY.slots(reward.levelUp),
                  )}
                </div>
              )}

              {unlockedRegion && (
                <div className="flex items-center gap-2 rounded-input border border-primary/40 bg-primary-tint px-3.5 py-2.5 text-[13px] font-extrabold text-primary-ink">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{COPY.sequence.regionUnlocked(unlockedRegion.name)}</span>
                </div>
              )}

              {badges.map((badge, idx) => (
                <motion.div
                  key={badge.id}
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -14 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.2 }}
                  className="flex items-center gap-3 rounded-input border border-accent/45 bg-accent-tint px-3.5 py-2 text-accent-ink"
                >
                  <span className="text-[22px] leading-none" aria-hidden="true">
                    {badge.emoji}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-extrabold">{badge.name}</p>
                    <p className="text-[12px] font-medium opacity-90">
                      {badge.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Stage 6: Next Reward Gauge + Tomorrow Preview */}
          {stage >= FINAL_STAGE && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.22 }}
              className="flex w-full flex-col gap-2.5 pt-1"
            >
              <div className="rounded-input border border-line bg-bg px-3.5 py-2.5 text-left">
                <NextRewardGauge progress={updatedProgress} />
              </div>
              <TomorrowPreviewCard currentDay={updatedProgress.currentDay} />
            </motion.div>
          )}
        </div>
      </Modal>

      {/* Inline Chest Opening Modal */}
      {openingChest && (
        <ChestOpenModal
          open={Boolean(openingChest)}
          chestId={openingChest.id}
          tier={openingChest.tier}
          onClose={() => {
            setOpenedChestIds((prev) => [...prev, openingChest.id]);
            setOpeningChest(null);
          }}
        />
      )}

      {/* Soft Limit Confirmation Modal (T-074 + Decay Notice T-152) */}
      <Modal
        open={softLimitOpen}
        onClose={() => setSoftLimitOpen(false)}
        variant="center"
        title={COPY.complete.softLimitTitle}
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setSoftLimitOpen(false);
                onGoHome();
              }}
            >
              {COPY.complete.softLimitTomorrow}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setSoftLimitOpen(false);
                onGoNextLesson();
              }}
            >
              {COPY.complete.softLimitContinue}
            </Button>
          </>
        }
      >
        <div className="flex items-center gap-4">
          <Mascot state="sleep" color={mascotColor} size="sm" />
          <div className="flex flex-1 flex-col gap-1.5">
            <p className="text-[15px] leading-relaxed text-ink">
              {COPY.complete.softLimitBody}
            </p>
            <p className="text-[13px] font-semibold text-ink-soft">
              {COPY.nextGoal.decayNotice}
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}
