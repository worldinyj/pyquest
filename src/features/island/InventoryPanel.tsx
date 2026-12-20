import { PackageOpen, RotateCcw, ShoppingBag } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { getShopItemById, type ShopItem } from '@/data/shop';
import { getPlacedSlotIdForItem } from '@/features/game/islandActions';
import { ItemArt } from '@/features/game/ItemArt';
import { cn } from '@/lib/utils';
import { Button } from '@/ui';

export interface InventoryPanelProps {
  inventory: Record<string, number>;
  slots: Record<string, string | null>;
  placingItemId: string | null;
  onSelectForPlace: (itemId: string) => void;
  onCancelPlace: () => void;
  onRecallFromSlot: (slotIndex: number) => void;
  onSwitchToShop: () => void;
}

/**
 * SCR-09 보관함 탭:
 * 보유 중인 소품 목록, 배치됨/보관 중 상태, 탭하여 섬 슬롯에 배치 또는 회수
 */
export function InventoryPanel({
  inventory,
  slots,
  placingItemId,
  onSelectForPlace,
  onCancelPlace,
  onRecallFromSlot,
  onSwitchToShop,
}: InventoryPanelProps) {
  const ownedItems: ShopItem[] = Object.entries(inventory)
    .filter(([, count]) => count > 0)
    .map(([id]) => getShopItemById(id))
    .filter((item): item is ShopItem => Boolean(item));

  if (ownedItems.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-input border border-dashed border-line bg-bg/70 p-6 text-center">
        <PackageOpen className="h-9 w-9 text-ink-soft" aria-hidden="true" />
        <p className="text-[16px] font-extrabold text-ink">
          {COPY.island.inventoryEmptyTitle}
        </p>
        <p className="text-[13px] text-ink-soft">
          {COPY.island.inventoryEmptyBody}
        </p>
        <Button
          variant="primary"
          size="md"
          leftIcon={<ShoppingBag className="h-4 w-4" />}
          onClick={onSwitchToShop}
        >
          {COPY.island.goShopBtn}
        </Button>
      </div>
    );
  }

  return (
    <div className="pane-scroll flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto pr-1">
      {ownedItems.map((item) => {
        const placedSlotKey = getPlacedSlotIdForItem(slots, item.id);
        const isPlaced = placedSlotKey !== null;
        const isSelecting = placingItemId === item.id;
        const slotIndex =
          placedSlotKey !== null ? Number(placedSlotKey.replace('slot-', '')) : -1;

        return (
          <div
            key={item.id}
            className={cn(
              'flex items-center gap-3 rounded-input border-2 bg-surface p-3 transition-colors',
              isSelecting
                ? 'border-primary bg-primary-tint/50'
                : 'border-line',
            )}
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-input bg-bg">
              <ItemArt item={item} size="sm" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-extrabold text-ink">
                {item.name}
              </p>
              <span
                className={cn(
                  'mt-0.5 inline-flex items-center rounded-chip px-2 py-0.5 text-[11px] font-bold',
                  isPlaced
                    ? 'bg-success-tint text-success-ink'
                    : 'bg-bg text-ink-soft',
                )}
              >
                {isPlaced ? COPY.island.statusPlaced : COPY.island.statusStored}
              </span>
            </div>

            {isPlaced ? (
              <Button
                variant="ghost"
                size="md"
                className="h-10 min-h-[40px] shrink-0 px-3 text-[13px]"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={() => onRecallFromSlot(slotIndex)}
              >
                {COPY.island.recallBtn}
              </Button>
            ) : isSelecting ? (
              <Button
                variant="secondary"
                size="md"
                className="h-10 min-h-[40px] shrink-0 px-3 text-[13px]"
                onClick={onCancelPlace}
              >
                {COPY.island.cancelBtn}
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                className="h-10 min-h-[40px] shrink-0 px-3 text-[13px]"
                onClick={() => onSelectForPlace(item.id)}
              >
                {COPY.island.selectToPlaceBtn}
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}
