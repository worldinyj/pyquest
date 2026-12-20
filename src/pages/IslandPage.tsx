import { useCallback, useState } from 'react';
import {
  ArrowLeftRight,
  Backpack,
  Camera,
  Palmtree,
  PawPrint,
  RotateCcw,
  ShoppingBag,
  X,
} from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { ECONOMY } from '@/data/economy';
import type { PetDefinition } from '@/data/pets';
import { getPetById } from '@/data/pets';
import { getRegionById } from '@/data/regions';
import { getShopItemById, type ShopItem } from '@/data/shop';
import { useIslandStayReminder } from '@/features/game/healthyUse';
import {
  getUnlockedSlotCount,
  moveIslandItem,
  placeIslandItem,
  purchaseShopItem,
  removeIslandItem,
  undoShopPurchase,
  type PurchaseReceipt,
} from '@/features/game/islandActions';
import {
  feedPetSnack,
  hatchPetEgg,
  petPetInteract,
  togglePlacePetOnIsland,
} from '@/features/game/petEngine';
import { exportIslandAsPng } from '@/features/island/exportIslandPng';
import { InventoryPanel } from '@/features/island/InventoryPanel';
import { IslandScene } from '@/features/island/IslandScene';
import { PetDexPanel } from '@/features/island/PetDexPanel';
import { PetHatchModal } from '@/features/island/PetHatchModal';
import { ShopPanel } from '@/features/island/ShopPanel';
import { useProgressStore } from '@/features/progress/progressStore';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';
import {
  Button,
  Card,
  ProgressBar,
  Toast,
  type MascotColor,
  type ToastAction,
  type ToastVariant,
} from '@/ui';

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

type IslandTab = 'shop' | 'pets' | 'inventory';

/**
 * SCR-09 파이 섬 + SCR-10 상점 / SCR-11 펫 도감 / 보관함 탭
 * 중요 규칙(02_TRD §6.9, NFR-09):
 * 이 화면에는 코인·보석·XP를 새로 증가시키는 로직이 전혀 없다.
 */
export function IslandPage() {
  const profile = useProgressStore((s) => s.profile);
  const progress = useProgressStore((s) => s.progress);
  const updateProgress = useProgressStore((s) => s.updateProgress);

  const [activeTab, setActiveTab] = useState<IslandTab>('shop');
  const [placingItemId, setPlacingItemId] = useState<string | null>(null);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number | null>(null);
  const [movingFromSlotIndex, setMovingFromSlotIndex] = useState<number | null>(
    null,
  );
  const [hatchedReveal, setHatchedReveal] = useState<{
    pet: PetDefinition;
    isNew: boolean;
    bonusSnacks: number;
  } | null>(null);
  const [toast, setToast] = useState<{
    open: boolean;
    variant: ToastVariant;
    message: string;
    durationMs: number;
    action?: ToastAction;
  }>({ open: false, variant: 'info', message: '', durationMs: 3000 });

  const mascotColor = safeMascotColor(profile?.avatarColor);
  const { wallet, inventory, island, pets } = progress.game;
  const unlockedSlots = getUnlockedSlotCount(progress);
  const neededXp = ECONOMY.levelXp(wallet.level);

  const placedCount = Object.values(island.slots).filter(Boolean).length;
  const ownedCount = Object.values(inventory).filter((c) => c > 0).length;
  const ownedPetsCount = Object.keys(pets).length;
  const placedPetIds = Object.entries(pets)
    .filter(([, st]) => st.placed)
    .map(([id]) => id);

  const showToast = useCallback(
    (
      variant: ToastVariant,
      message: string,
      durationMs = 3000,
      action?: ToastAction,
    ) => {
      setToast({ open: true, variant, message, durationMs, action });
    },
    [],
  );

  // T-152 건강한 사용: 섬/상점 5분 체류 시 부드러운 안내 토스트 1회 (차단 아님)
  useIslandStayReminder(() => {
    showToast('info', COPY.island.stayReminderToast, 5000);
  });

  const activeRegion = getRegionById(island.theme);
  const unlockedRegions = progress.game.regions.map((id) => getRegionById(id));

  const clearSelection = useCallback(() => {
    setPlacingItemId(null);
    setSelectedSlotIndex(null);
    setMovingFromSlotIndex(null);
  }, []);

  const handleUndoReceipt = useCallback(
    (receipt: PurchaseReceipt, itemName: string) => {
      let undone = false;
      updateProgress((prev) => {
        const res = undoShopPurchase(prev, receipt);
        undone = res.ok;
        return res.nextProgress;
      });
      if (undone) {
        clearSelection();
        showToast('info', COPY.island.undoneToast(itemName), 3000);
      }
    },
    [updateProgress, clearSelection, showToast],
  );

  const handleBuyItem = useCallback(
    (item: ShopItem) => {
      const result = purchaseShopItem(
        useProgressStore.getState().progress,
        item.id,
      );
      if (!result.ok) return;

      updateProgress(() => result.nextProgress);
      const receipt = result.receipt;
      showToast('success', COPY.island.boughtToast(item.name), 5000, {
        label: COPY.island.undoBtn,
        onClick: () => handleUndoReceipt(receipt, item.name),
      });
    },
    [updateProgress, showToast, handleUndoReceipt],
  );

  const handleGoPlaceFromShop = useCallback((itemId: string) => {
    setActiveTab('inventory');
    setSelectedSlotIndex(null);
    setMovingFromSlotIndex(null);
    setPlacingItemId(itemId);
  }, []);

  const handleSlotClick = useCallback(
    (slotIndex: number) => {
      const slotKey = `slot-${slotIndex}`;
      const existingItemId = progress.game.island.slots[slotKey] ?? null;

      // 1) 보관함에서 선택한 소품 배치 모드
      if (placingItemId) {
        const placingItem = getShopItemById(placingItemId);
        updateProgress((prev) => placeIslandItem(prev, slotIndex, placingItemId));
        setPlacingItemId(null);
        setSelectedSlotIndex(null);
        if (placingItem) {
          showToast('success', COPY.island.placedToast(placingItem.name), 2500);
        }
        return;
      }

      // 2) 섬 위 소품 이동 모드
      if (movingFromSlotIndex !== null) {
        if (movingFromSlotIndex === slotIndex) {
          setMovingFromSlotIndex(null);
          return;
        }
        const fromItemId =
          progress.game.island.slots[`slot-${movingFromSlotIndex}`];
        const fromItem = fromItemId ? getShopItemById(fromItemId) : undefined;
        updateProgress((prev) =>
          moveIslandItem(prev, movingFromSlotIndex, slotIndex),
        );
        setMovingFromSlotIndex(null);
        setSelectedSlotIndex(null);
        if (fromItem) {
          showToast('info', COPY.island.movedToast(fromItem.name), 2500);
        }
        return;
      }

      // 3) 배치된 소품 선택 / 해제
      if (existingItemId) {
        setSelectedSlotIndex((prev) => (prev === slotIndex ? null : slotIndex));
      } else {
        setSelectedSlotIndex(null);
        // 빈 슬롯을 누르면 보관함 탭으로 안내
        if (ownedCount > 0) {
          setActiveTab('inventory');
        }
      }
    },
    [
      progress.game.island.slots,
      placingItemId,
      movingFromSlotIndex,
      updateProgress,
      showToast,
      ownedCount,
    ],
  );

  const handleRemoveFromSlot = useCallback(
    (slotIndex: number) => {
      const itemId = progress.game.island.slots[`slot-${slotIndex}`];
      const item = itemId ? getShopItemById(itemId) : undefined;
      updateProgress((prev) => removeIslandItem(prev, slotIndex));
      clearSelection();
      if (item) {
        showToast('info', COPY.island.removedToast(item.name), 2500);
      }
    },
    [progress.game.island.slots, updateProgress, clearSelection, showToast],
  );

  const handleHatchEgg = useCallback(
    (source: 'egg' | 'coins') => {
      const current = useProgressStore.getState().progress;
      const res = hatchPetEgg(current, source);
      if (!res.ok) return;
      updateProgress(() => res.nextProgress);
      setHatchedReveal({
        pet: res.pet,
        isNew: res.isNew,
        bonusSnacks: res.bonusSnacks,
      });
    },
    [updateProgress],
  );

  const handleFeedPet = useCallback(
    (petId: string) => {
      const current = useProgressStore.getState().progress;
      const pet = getPetById(petId);
      const res = feedPetSnack(current, petId);
      if (!res.ok) {
        if (res.reason === 'no-snacks') {
          showToast('info', COPY.pets.noSnacksToast, 3200);
        }
        return;
      }
      updateProgress(() => res.nextProgress);
      playSfx('coin', current.settings.sound);
      if (pet) {
        showToast('success', COPY.pets.fedToast(pet.name, res.nextHearts), 2800);
      }
    },
    [updateProgress, showToast],
  );

  const handlePetInteract = useCallback(
    (petId: string) => {
      const current = useProgressStore.getState().progress;
      const pet = getPetById(petId);
      const res = petPetInteract(current, petId);
      updateProgress(() => res.nextProgress);
      playSfx('click', current.settings.sound);
      if (pet) {
        showToast('info', COPY.pets.pettedToast(pet.name, res.moodText), 2500);
      }
    },
    [updateProgress, showToast],
  );

  const handleTogglePlacePet = useCallback(
    (petId: string) => {
      const current = useProgressStore.getState().progress;
      const pet = getPetById(petId);
      const res = togglePlacePetOnIsland(current, petId);
      if (!res.ok) {
        if (res.reason === 'max-placed') {
          showToast('info', COPY.pets.maxPlacedToast, 3000);
        }
        return;
      }
      updateProgress(() => res.nextProgress);
      if (pet) {
        showToast(
          'success',
          res.placed
            ? COPY.pets.placedToast(pet.name)
            : COPY.pets.unplacedToast(pet.name),
          2500,
        );
      }
    },
    [updateProgress, showToast],
  );

  const handleSaveIslandPhoto = useCallback(() => {
    const res = exportIslandAsPng({
      nickname: profile?.nickname ?? COPY.step0.tempNickname,
      progress: useProgressStore.getState().progress,
    });
    if (res.ok) {
      playSfx('pass', useProgressStore.getState().progress.settings.sound);
      showToast('success', COPY.island.savedPhotoToast(res.filename), 3200);
    }
  }, [profile?.nickname, showToast]);

  const placingItem = placingItemId ? getShopItemById(placingItemId) : undefined;
  const movingItemId =
    movingFromSlotIndex !== null
      ? progress.game.island.slots[`slot-${movingFromSlotIndex}`]
      : null;
  const movingItem = movingItemId ? getShopItemById(movingItemId) : undefined;
  const selectedItemId =
    selectedSlotIndex !== null
      ? progress.game.island.slots[`slot-${selectedSlotIndex}`]
      : null;
  const selectedItem = selectedItemId ? getShopItemById(selectedItemId) : undefined;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5">
      {/* Island Header Bar (03_UXUI SCR-09) */}
      <Card padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-button bg-island-sky text-ink">
            <Palmtree className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-[22px] font-extrabold leading-tight text-ink">
              {COPY.island.titleWithName(
                profile?.nickname ?? COPY.step0.tempNickname,
              )}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] font-bold text-ink-soft">
              <span className="rounded-chip bg-primary-tint px-2.5 py-0.5 text-primary-ink">
                {COPY.wallet.levelLabel(wallet.level)}
              </span>
              <span>{COPY.island.slotsCounter(placedCount, unlockedSlots)}</span>
              <span aria-hidden="true">·</span>
              <span>
                {activeRegion.emoji} {activeRegion.name} ✔
              </span>
              {unlockedRegions.length > 1 && (
                <select
                  aria-label={COPY.island.themeSelectorLabel}
                  value={island.theme}
                  onChange={(e) => {
                    const nextTheme = e.target.value;
                    updateProgress((prev) => ({
                      ...prev,
                      game: {
                        ...prev.game,
                        island: { ...prev.game.island, theme: nextTheme },
                      },
                    }));
                  }}
                  className="h-7 cursor-pointer rounded-chip border border-line bg-bg px-2 text-[12px] font-bold text-ink"
                >
                  {unlockedRegions.map((reg) => (
                    <option key={reg.id} value={reg.id}>
                      {reg.emoji} {reg.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="w-full min-w-[200px] max-w-[240px]">
            <ProgressBar
              variant="linear"
              value={wallet.xp}
              max={neededXp}
              label={COPY.wallet.xpLabel(wallet.xp, neededXp)}
              tone="primary"
            />
          </div>
          <Button
            variant="secondary"
            size="md"
            className="h-11 min-h-[44px] px-3.5 text-[13px]"
            leftIcon={<Camera className="h-4 w-4" />}
            onClick={handleSaveIslandPhoto}
          >
            {COPY.island.savePhotoBtn}
          </Button>
        </div>
      </Card>

      {/* Main Split: Left 70% Island Scene / Right 30% Shop, Pets & Inventory */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Island Scene (8 of 12 cols ~ 67-70%) */}
        <div className="flex flex-col gap-3 lg:col-span-8">
          <IslandScene
            slots={island.slots}
            unlockedSlots={unlockedSlots}
            level={wallet.level}
            mascotColor={mascotColor}
            themeRegionId={island.theme}
            placedPets={placedPetIds}
            placingItemId={placingItemId}
            selectedSlotIndex={selectedSlotIndex}
            movingFromSlotIndex={movingFromSlotIndex}
            onSlotClick={handleSlotClick}
          />

          {/* Contextual Action Bar for Placing / Moving / Selected Slot */}
          {placingItem && (
            <Card
              padding="sm"
              className="flex flex-wrap items-center justify-between gap-3 border-primary bg-primary-tint/70"
            >
              <p className="text-[14px] font-bold text-primary-ink">
                {COPY.island.placingBanner(placingItem.name)}
              </p>
              <Button
                variant="ghost"
                size="md"
                className="h-9 min-h-[36px] px-3 text-[13px]"
                leftIcon={<X className="h-4 w-4" />}
                onClick={clearSelection}
              >
                {COPY.island.cancelBtn}
              </Button>
            </Card>
          )}

          {!placingItem && movingItem && (
            <Card
              padding="sm"
              className="flex flex-wrap items-center justify-between gap-3 border-primary bg-primary-tint/70"
            >
              <p className="text-[14px] font-bold text-primary-ink">
                {COPY.island.movingBanner(movingItem.name)}
              </p>
              <Button
                variant="ghost"
                size="md"
                className="h-9 min-h-[36px] px-3 text-[13px]"
                leftIcon={<X className="h-4 w-4" />}
                onClick={clearSelection}
              >
                {COPY.island.cancelBtn}
              </Button>
            </Card>
          )}

          {!placingItem && !movingItem && selectedItem && selectedSlotIndex !== null && (
            <Card
              padding="sm"
              className="flex flex-wrap items-center justify-between gap-3"
            >
              <p className="text-[15px] font-extrabold text-ink">
                {selectedItem.art.emoji} {COPY.island.selectedBanner(selectedItem.name)}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="md"
                  className="h-10 min-h-[40px] px-3.5 text-[14px]"
                  leftIcon={<ArrowLeftRight className="h-4 w-4" />}
                  onClick={() => {
                    setMovingFromSlotIndex(selectedSlotIndex);
                    setSelectedSlotIndex(null);
                  }}
                >
                  {COPY.island.moveBtn}
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  className="h-10 min-h-[40px] px-3.5 text-[14px]"
                  leftIcon={<RotateCcw className="h-4 w-4" />}
                  onClick={() => handleRemoveFromSlot(selectedSlotIndex)}
                >
                  {COPY.island.removeBtn}
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Right: Shop / Inventory Tabs (4 of 12 cols ~ 33%) */}
        <Card
          padding="md"
          className="flex max-h-[620px] min-h-[460px] flex-col gap-3 lg:col-span-4"
        >
          {/* Tabs: Shop / Pets / Inventory */}
          <div
            role="tablist"
            aria-label="파이 섬 메뉴"
            className="grid grid-cols-3 gap-1 rounded-button bg-bg p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'shop'}
              onClick={() => setActiveTab('shop')}
              className={cn(
                'flex h-11 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-button text-[13px] font-extrabold transition-colors',
                activeTab === 'shop'
                  ? 'bg-surface text-ink shadow-card'
                  : 'text-ink-soft hover:text-ink',
              )}
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{COPY.island.tabShop}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pets'}
              onClick={() => setActiveTab('pets')}
              className={cn(
                'flex h-11 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-button text-[13px] font-extrabold transition-colors',
                activeTab === 'pets'
                  ? 'bg-surface text-ink shadow-card'
                  : 'text-ink-soft hover:text-ink',
              )}
            >
              <PawPrint className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {COPY.island.tabPets} ({ownedPetsCount})
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'inventory'}
              onClick={() => setActiveTab('inventory')}
              className={cn(
                'flex h-11 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-button text-[13px] font-extrabold transition-colors',
                activeTab === 'inventory'
                  ? 'bg-surface text-ink shadow-card'
                  : 'text-ink-soft hover:text-ink',
              )}
            >
              <Backpack className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {COPY.island.tabInventory} ({ownedCount})
              </span>
            </button>
          </div>

          {activeTab === 'shop' ? (
            <ShopPanel
              coins={wallet.coins}
              inventory={inventory}
              onBuy={handleBuyItem}
              onGoPlaceItem={handleGoPlaceFromShop}
            />
          ) : activeTab === 'pets' ? (
            <PetDexPanel
              progress={progress}
              onHatchEgg={handleHatchEgg}
              onFeedPet={handleFeedPet}
              onPetInteract={handlePetInteract}
              onTogglePlacePet={handleTogglePlacePet}
            />
          ) : (
            <InventoryPanel
              inventory={inventory}
              slots={island.slots}
              placingItemId={placingItemId}
              onSelectForPlace={(itemId) => {
                setSelectedSlotIndex(null);
                setMovingFromSlotIndex(null);
                setPlacingItemId(itemId);
              }}
              onCancelPlace={clearSelection}
              onRecallFromSlot={handleRemoveFromSlot}
              onSwitchToShop={() => setActiveTab('shop')}
            />
          )}
        </Card>
      </div>

      <PetHatchModal
        open={Boolean(hatchedReveal)}
        pet={hatchedReveal?.pet ?? null}
        isNew={hatchedReveal?.isNew ?? true}
        bonusSnacks={hatchedReveal?.bonusSnacks ?? 0}
        soundEnabled={progress.settings.sound}
        onClose={() => setHatchedReveal(null)}
      />

      <Toast
        open={toast.open}
        variant={toast.variant}
        message={toast.message}
        durationMs={toast.durationMs}
        action={toast.action}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
