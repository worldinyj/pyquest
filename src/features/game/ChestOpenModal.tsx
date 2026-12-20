import { useState } from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COPY } from '@/data/copy.ko';
import type { Rarity } from '@/data/economy';
import { openChest, type ChestDrop } from '@/features/game/chestEngine';
import { ItemArt } from '@/features/game/ItemArt';
import { useProgressStore } from '@/features/progress/progressStore';
import type { ChestTier } from '@/lib/schema';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';
import { Button, Modal } from '@/ui';

export interface ChestOpenModalProps {
  open: boolean;
  chestId: string;
  tier: ChestTier;
  onClose: () => void;
}

const RARITY_CARD_STYLE: Record<Rarity, string> = {
  C: 'border-rarity-c/60 bg-bg',
  R: 'border-rarity-r/75 bg-pane-example-tint',
  E: 'border-rarity-e/80 bg-pane-explain-tint',
  L: 'border-rarity-l/90 bg-accent-tint',
};

const TIER_EMOJI: Record<ChestTier, string> = {
  daily: '🎁',
  weekly: '🎁',
  chapter: '👑',
  welcome: '🎁',
};

/**
 * 03_UXUI §6 ChestOpen / T-148:
 * 보물상자 흔들림 -> [열기] -> 시드 RNG 개봉 & 즉시 저장 -> 희귀도별 드롭 카드 공개
 */
export function ChestOpenModal({
  open,
  chestId,
  tier,
  onClose,
}: ChestOpenModalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const soundEnabled = useProgressStore((s) => s.progress.settings.sound);
  const updateProgress = useProgressStore((s) => s.updateProgress);

  const [drops, setDrops] = useState<ChestDrop[] | null>(null);
  const [pityTriggered, setPityTriggered] = useState(false);

  const handleOpenChest = () => {
    const currentProgress = useProgressStore.getState().progress;
    const result = openChest(currentProgress.game, tier, chestId);
    updateProgress((prev) => ({
      ...prev,
      game: result.game,
    }));

    const hasRare = result.drops.some(
      (d) => d.rarity === 'R' || d.rarity === 'E' || d.rarity === 'L',
    );
    playSfx(hasRare ? 'rare' : 'chest', soundEnabled);
    setDrops(result.drops);
    setPityTriggered(result.pityTriggered);
  };

  const handleClose = () => {
    setDrops(null);
    setPityTriggered(false);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      variant="center"
      title={drops ? COPY.chest.openedTitle : COPY.chest.tiers[tier]}
      footer={
        drops ? (
          <Button variant="primary" size="md" onClick={handleClose}>
            {COPY.chest.confirmBtn}
          </Button>
        ) : (
          <Button
            variant="primary"
            size="lg"
            leftIcon={<Gift className="h-5 w-5" />}
            onClick={handleOpenChest}
          >
            {COPY.chest.openNowBtn}
          </Button>
        )
      }
    >
      {!drops ? (
        <div className="flex flex-col items-center gap-4 py-4 text-center">
          <motion.button
            type="button"
            onClick={handleOpenChest}
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [-4, 4, -3, 3, 0], scale: [1, 1.04, 1] }
            }
            transition={{ repeat: Infinity, repeatDelay: 1.1, duration: 0.55 }}
            aria-label={COPY.chest.openNowBtn}
            className="flex h-28 w-28 cursor-pointer items-center justify-center rounded-card border-2 border-accent bg-accent-tint text-[56px] shadow-card"
          >
            <span aria-hidden="true">{TIER_EMOJI[tier]}</span>
          </motion.button>
          <p className="text-[16px] font-bold text-ink">
            {COPY.chest.tapToOpen}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {pityTriggered && (
            <p className="flex items-center justify-center gap-1.5 rounded-chip bg-primary-tint px-3 py-1 text-[13px] font-extrabold text-primary-ink">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{COPY.chest.pityNote}</span>
            </p>
          )}

          <div className="flex flex-col gap-2.5">
            {drops.map((drop, idx) => (
              <motion.div
                key={`${drop.kind}-${idx}`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.9, y: 8 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.22 }}
                className={cn(
                  'flex items-center gap-3 rounded-input border-2 px-3.5 py-3',
                  RARITY_CARD_STYLE[drop.rarity],
                )}
              >
                {drop.kind === 'item' || drop.kind === 'duplicate_coins' ? (
                  <ItemArt item={drop.item} size="sm" />
                ) : (
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-button bg-surface text-[24px]"
                    aria-hidden="true"
                  >
                    {drop.kind === 'coins'
                      ? '🪙'
                      : drop.kind === 'gems'
                        ? '💎'
                        : drop.kind === 'pet_egg'
                          ? '🥚'
                          : '🍪'}
                  </span>
                )}

                <div className="min-w-0 flex-1 text-left">
                  <span className="inline-block rounded-chip border border-line bg-surface px-2 py-0.5 text-[11px] font-extrabold text-ink-soft">
                    {COPY.island.rarityLabels[drop.rarity]}
                  </span>
                  <p className="mt-1 text-[15px] font-extrabold text-ink">
                    {drop.kind === 'coins'
                      ? COPY.chest.dropCoins(drop.amount)
                      : drop.kind === 'gems'
                        ? COPY.chest.dropGems(drop.amount)
                        : drop.kind === 'pet_egg'
                          ? COPY.chest.dropPetEgg(drop.amount)
                          : drop.kind === 'pet_snacks'
                            ? COPY.chest.dropPetSnacks(drop.amount)
                            : drop.kind === 'item'
                              ? COPY.chest.dropItem(drop.item.name)
                              : COPY.chest.dropDuplicate(
                                  drop.item.name,
                                  drop.coins,
                                )}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
}
