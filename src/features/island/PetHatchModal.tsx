import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COPY } from '@/data/copy.ko';
import type { PetDefinition } from '@/data/pets';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';
import { Button, Modal } from '@/ui';

export interface PetHatchModalProps {
  open: boolean;
  pet: PetDefinition | null;
  isNew: boolean;
  bonusSnacks: number;
  soundEnabled: boolean;
  onClose: () => void;
}

/**
 * T-160 알 부화 연출 모달:
 * - 알 흔들림(1.2초) -> 부화 공개 (reduced-motion 시 즉시 공개, 항상 [건너뛰기] 제공)
 */
export function PetHatchModal({
  open,
  pet,
  isNew,
  bonusSnacks,
  soundEnabled,
  onClose,
}: PetHatchModalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [revealed, setRevealed] = useState(prefersReducedMotion);

  useEffect(() => {
    if (!open || !pet) return;
    if (prefersReducedMotion) {
      setRevealed(true);
      playSfx(pet.rarity === 'E' || pet.rarity === 'L' ? 'rare' : 'chest', soundEnabled);
      return;
    }
    setRevealed(false);
    playSfx('chest', soundEnabled);
    const timer = window.setTimeout(() => {
      setRevealed(true);
      playSfx(
        pet.rarity === 'E' || pet.rarity === 'L' ? 'rare' : 'pass',
        soundEnabled,
      );
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [open, pet, prefersReducedMotion, soundEnabled]);

  if (!pet) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="center"
      title={COPY.pets.hatchModalTitle}
      footer={
        revealed ? (
          <Button variant="primary" size="lg" onClick={onClose}>
            {COPY.pets.hatchDoneBtn}
          </Button>
        ) : (
          <Button variant="ghost" onClick={() => setRevealed(true)}>
            {COPY.pets.hatchSkipBtn}
          </Button>
        )
      }
    >
      <div className="flex flex-col items-center gap-4 py-2 text-center">
        {!revealed ? (
          <>
            <motion.div
              animate={{ rotate: [-10, 10, -12, 12, -6, 6, 0] }}
              transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-28 w-28 items-center justify-center rounded-card border-2 border-accent bg-accent-tint text-[64px]"
              aria-hidden="true"
            >
              🥚
            </motion.div>
            <p className="text-[16px] font-bold text-ink">
              {COPY.pets.hatchShakingText}
            </p>
          </>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            className="flex flex-col items-center gap-3"
          >
            <div
              className="flex h-28 w-28 items-center justify-center rounded-card border-2 text-[64px]"
              style={{
                backgroundColor: pet.art.bgVar,
                borderColor: pet.art.accentVar,
              }}
              aria-hidden="true"
            >
              {pet.art.emoji}
            </div>

            <div className="flex items-center gap-2 text-[13px] font-extrabold text-ink-soft">
              <span
                className={cn(
                  'rounded-chip border px-2 py-0.5',
                  pet.rarity === 'L'
                    ? 'border-rarity-l bg-accent-tint text-accent-ink'
                    : pet.rarity === 'E'
                      ? 'border-rarity-e bg-pane-explain-tint text-pane-explain-ink'
                      : pet.rarity === 'R'
                        ? 'border-rarity-r bg-pane-example-tint text-pane-example-ink'
                        : 'border-rarity-c bg-bg text-ink-soft',
                )}
              >
                {COPY.island.rarityLabels[pet.rarity]}
              </span>
              <span>{pet.conceptTag}</span>
            </div>

            <h3 className="flex items-center gap-1.5 text-[22px] font-extrabold text-ink">
              <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
              <span>{pet.name}</span>
            </h3>

            <p className="max-w-sm text-[15px] font-medium leading-relaxed text-ink">
              {pet.conceptIntro}
            </p>

            <p className="rounded-input bg-primary-tint px-3.5 py-2 text-[13px] font-bold text-primary-ink">
              {isNew
                ? COPY.pets.hatchRevealNew
                : COPY.pets.hatchRevealDup(bonusSnacks)}
            </p>
          </motion.div>
        )}
      </div>
    </Modal>
  );
}
