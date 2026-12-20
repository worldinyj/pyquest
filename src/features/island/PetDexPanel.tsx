import { useState } from 'react';
import { Cookie, Egg, Hand, Heart, Palmtree, Sparkles } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { ECONOMY } from '@/data/economy';
import { PET_CATALOG, type PetDefinition } from '@/data/pets';
import {
  getPetSetStatuses,
  getRegionSetStatuses,
  MAX_PET_HEARTS,
} from '@/features/game/petEngine';
import type { Progress } from '@/lib/schema';
import { cn } from '@/lib/utils';
import { Button } from '@/ui';

export interface PetDexPanelProps {
  progress: Progress;
  onHatchEgg: (source: 'egg' | 'coins') => void;
  onFeedPet: (petId: string) => void;
  onPetInteract: (petId: string) => void;
  onTogglePlacePet: (petId: string) => void;
}

/**
 * 03_UXUI SCR-11 펫 도감 탭:
 * - 보유 알 부화(무료) 또는 코인 200🪙 알 부화
 * - 12종 + 숨은 전설 '금빛 파이' 도감 그리드 (미보유 실루엣)
 * - 상세 카드: 파이썬 개념 연결 소개문, 친밀도 하트 5개, 중립 기분, [간식 주기], [쓰다듬기], [섬에 두기]
 * - 세트 완성 현황 (펫 세트 + 지역 소품 세트)
 */
export function PetDexPanel({
  progress,
  onHatchEgg,
  onFeedPet,
  onPetInteract,
  onTogglePlacePet,
}: PetDexPanelProps) {
  const { pets, eggs, wallet } = progress.game;
  const ownedIds = Object.keys(pets);
  const [selectedPetId, setSelectedPetId] = useState<string>(
    ownedIds[0] ?? PET_CATALOG[0].id,
  );

  const selectedPet: PetDefinition =
    PET_CATALOG.find((p) => p.id === selectedPetId) ?? PET_CATALOG[0];
  const selectedOwned = pets[selectedPet.id];

  const petSetStatuses = getPetSetStatuses(progress);
  const regionSetStatuses = getRegionSetStatuses(progress);
  const canAffordEgg = wallet.coins >= ECONOMY.eggPrice;
  const eggShortfall = Math.max(0, ECONOMY.eggPrice - wallet.coins);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      {/* Top Hatch & Snacks Bar */}
      <div className="flex flex-col gap-2 rounded-input border border-line bg-bg p-2.5">
        <div className="flex items-center justify-between gap-2 text-[13px] font-bold">
          <span className="text-ink">
            {COPY.pets.title} ·{' '}
            <span className="tabular-nums text-primary-ink">
              {COPY.pets.countSummary(ownedIds.length, PET_CATALOG.length)}
            </span>
          </span>
          <span className="tabular-nums text-ink-soft">
            {COPY.pets.snacksCounter(wallet.petSnacks)}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          {eggs > 0 ? (
            <Button
              variant="primary"
              size="md"
              className="h-11 min-h-[44px] w-full text-[14px]"
              leftIcon={<Egg className="h-4 w-4" />}
              onClick={() => onHatchEgg('egg')}
            >
              {COPY.pets.hatchFreeEggBtn(eggs)}
            </Button>
          ) : (
            <Button
              variant={canAffordEgg ? 'primary' : 'secondary'}
              size="md"
              disabled={!canAffordEgg}
              className="h-11 min-h-[44px] w-full text-[14px]"
              leftIcon={<Egg className="h-4 w-4" />}
              onClick={() => onHatchEgg('coins')}
            >
              {canAffordEgg
                ? COPY.pets.hatchCoinBtn(ECONOMY.eggPrice)
                : COPY.pets.hatchNeedCoins(eggShortfall)}
            </Button>
          )}
        </div>
      </div>

      {/* Scrollable Body: Dex Grid + Selected Detail + Sets */}
      <div className="pane-scroll flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1">
        {/* Selected Pet Detail Card */}
        <div className="flex flex-col gap-2.5 rounded-input border border-line bg-surface p-3">
          {selectedOwned ? (
            <>
              <div className="flex items-start gap-3">
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-input border-2 text-[34px]"
                  style={{
                    backgroundColor: selectedPet.art.bgVar,
                    borderColor: selectedPet.art.accentVar,
                  }}
                  aria-hidden="true"
                >
                  {selectedPet.art.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                    <span className="text-primary-ink">
                      {COPY.island.rarityLabels[selectedPet.rarity]}
                    </span>
                    <span aria-hidden="true" className="text-ink-soft">
                      ·
                    </span>
                    <span className="font-mono text-ink-soft">
                      {selectedPet.conceptTag}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[16px] font-extrabold text-ink">
                    {selectedPet.name}
                  </p>
                  <p className="text-[12px] font-medium text-ink-soft">
                    {selectedPet.neutralMoods[selectedOwned.hearts % selectedPet.neutralMoods.length]}
                  </p>
                </div>
              </div>

              <p className="rounded-input bg-bg px-3 py-2 text-[13px] font-semibold leading-snug text-ink">
                {selectedPet.conceptIntro}
              </p>

              {/* Hearts Meter (1~5) */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold text-ink-soft">
                  {COPY.pets.heartsLabel(selectedOwned.hearts)}
                </span>
                <div
                  className="flex items-center gap-1"
                  aria-label={COPY.pets.heartsLabel(selectedOwned.hearts)}
                >
                  {Array.from({ length: MAX_PET_HEARTS }, (_, i) => {
                    const filled = i < selectedOwned.hearts;
                    return (
                      <Heart
                        key={i}
                        className={cn(
                          'h-4 w-4',
                          filled
                            ? 'fill-danger text-danger'
                            : 'text-line',
                        )}
                        aria-hidden="true"
                      />
                    );
                  })}
                </div>
              </div>

              {/* Actions: Feed / Pet / Place */}
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <Button
                  variant="secondary"
                  size="md"
                  className="h-11 min-h-[44px] px-2.5 text-[13px]"
                  disabled={selectedOwned.hearts >= MAX_PET_HEARTS}
                  leftIcon={<Cookie className="h-4 w-4" />}
                  onClick={() => onFeedPet(selectedPet.id)}
                >
                  {selectedOwned.hearts >= MAX_PET_HEARTS
                    ? COPY.pets.feedMaxBtn
                    : COPY.pets.feedBtn}
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  className="h-11 min-h-[44px] px-2.5 text-[13px]"
                  leftIcon={<Hand className="h-4 w-4" />}
                  onClick={() => onPetInteract(selectedPet.id)}
                >
                  {COPY.pets.petBtn}
                </Button>
                <Button
                  variant={selectedOwned.placed ? 'ghost' : 'primary'}
                  size="md"
                  className="col-span-2 h-11 min-h-[44px] text-[13px]"
                  leftIcon={<Palmtree className="h-4 w-4" />}
                  onClick={() => onTogglePlacePet(selectedPet.id)}
                >
                  {selectedOwned.placed
                    ? COPY.pets.unplaceBtn
                    : COPY.pets.placeBtn}
                </Button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3 py-1">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-input border-2 border-dashed border-line bg-bg text-[24px] font-extrabold text-ink-soft"
                aria-hidden="true"
              >
                ?
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-bold text-ink-soft">
                  {COPY.island.rarityLabels[selectedPet.rarity]} ·{' '}
                  {selectedPet.chapter > 0
                    ? `Ch${selectedPet.chapter}`
                    : '숨은 전설'}
                </p>
                <p className="text-[15px] font-extrabold text-ink">
                  {COPY.pets.silhouetteLabel}
                </p>
                <p className="text-[12px] text-ink-soft">
                  {COPY.pets.silhouetteHint}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 13 Pet Cards Grid */}
        <div
          role="listbox"
          aria-label={COPY.pets.title}
          className="grid grid-cols-3 gap-2"
        >
          {PET_CATALOG.map((pet) => {
            const owned = pets[pet.id];
            const isSelected = pet.id === selectedPet.id;
            return (
              <button
                key={pet.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedPetId(pet.id)}
                className={cn(
                  'relative flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1 rounded-input border-2 p-2 text-center transition-colors',
                  isSelected
                    ? 'border-primary bg-primary-tint/50'
                    : owned
                      ? 'border-line bg-surface hover:border-primary/45'
                      : 'border-dashed border-line bg-bg/70 text-ink-soft hover:border-ink-soft/60',
                )}
              >
                {owned?.placed && (
                  <span
                    className="absolute right-1.5 top-1 text-[10px] font-extrabold text-success-ink"
                    title="섬 산책 중"
                  >
                    🏝️
                  </span>
                )}
                <span
                  className={cn(
                    'text-[26px] leading-none',
                    !owned && 'opacity-30 grayscale',
                  )}
                  aria-hidden="true"
                >
                  {owned ? pet.art.emoji : '🐾'}
                </span>
                <span className="w-full truncate text-[11px] font-extrabold text-ink">
                  {owned ? pet.name.split(' ')[0] : '???'}
                </span>
                <span className="text-[10px] font-bold text-ink-soft">
                  {pet.rarity}
                  {owned ? ` · ♥${owned.hearts}` : ''}
                </span>
              </button>
            );
          })}
        </div>

        {/* Set Completion Status (T-166) */}
        <div className="flex flex-col gap-1.5 rounded-input border border-line bg-bg p-2.5">
          <p className="flex items-center gap-1.5 text-[12px] font-extrabold text-ink">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>{COPY.pets.setsTitle}</span>
          </p>
          {[...petSetStatuses, ...regionSetStatuses].map((set) => (
            <div
              key={set.id}
              className="flex items-center justify-between gap-2 text-[12px]"
            >
              <span className="truncate font-semibold text-ink-soft">
                {set.name}
              </span>
              <span
                className={cn(
                  'shrink-0 font-extrabold tabular-nums',
                  set.completed ? 'text-success-ink' : 'text-ink',
                )}
              >
                {set.completed
                  ? COPY.pets.setCompletedBadge
                  : `${set.owned}/${set.total}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
