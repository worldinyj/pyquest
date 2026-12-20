import { ECONOMY } from '@/data/economy';
import { getShopItemById } from '@/data/shop';
import { evaluateBadges } from '@/features/progress/rewards';
import type { Progress } from '@/lib/schema';

/* ==========================================================================
   02_TRD §6.9 & §6.11 Island & Shop Pure State Actions
   중요 규칙(NFR-09):
   - 섬/상점에서는 코인·보석·XP를 절대 새로 늘리지 않는다.
   - 구매는 코인을 차감하고, 5초 Undo는 직전 구매 거래의 정확한 롤백만 수행한다.
   ========================================================================== */

export interface PurchaseReceipt {
  itemId: string;
  pricePaid: number;
  purchasedAt: number;
  previousBadges: string[];
}

export type PurchaseResult =
  | {
      ok: true;
      nextProgress: Progress;
      receipt: PurchaseReceipt;
      newBadges: string[];
    }
  | {
      ok: false;
      reason: 'not-found' | 'already-owned' | 'insufficient-coins';
      shortfall?: number;
    };

/**
 * 상점 소품 즉시 구매 (확인 모달 없음, 5초 Undo용 영수증 반환)
 */
export function purchaseShopItem(
  prev: Progress,
  itemId: string,
  nowMs: number = Date.now(),
): PurchaseResult {
  const item = getShopItemById(itemId);
  if (!item) {
    return { ok: false, reason: 'not-found' };
  }

  const ownedCount = prev.game.inventory[itemId] ?? 0;
  if (ownedCount > 0) {
    return { ok: false, reason: 'already-owned' };
  }

  const currentCoins = prev.game.wallet.coins;
  if (currentCoins < item.price) {
    return {
      ok: false,
      reason: 'insufficient-coins',
      shortfall: item.price - currentCoins,
    };
  }

  const candidate: Progress = {
    ...prev,
    game: {
      ...prev.game,
      wallet: {
        ...prev.game.wallet,
        coins: currentCoins - item.price,
      },
      inventory: {
        ...prev.game.inventory,
        [itemId]: ownedCount + 1,
      },
    },
  };

  const newBadges = evaluateBadges(candidate);
  const nextProgress: Progress = {
    ...candidate,
    badges: [...candidate.badges, ...newBadges],
  };

  return {
    ok: true,
    nextProgress,
    receipt: {
      itemId,
      pricePaid: item.price,
      purchasedAt: nowMs,
      previousBadges: prev.badges,
    },
    newBadges,
  };
}

/**
 * 5초 이내 직전 구매 롤백 (정확한 구매 원복: 소품 제거, 섬 배치되어 있으면 회수, 지불 코인 환불)
 */
export function undoShopPurchase(
  prev: Progress,
  receipt: PurchaseReceipt,
  nowMs: number = Date.now(),
): { ok: boolean; nextProgress: Progress } {
  // 5초 초과 시 되돌리기 불가
  if (nowMs - receipt.purchasedAt > 5500) {
    return { ok: false, nextProgress: prev };
  }

  const ownedCount = prev.game.inventory[receipt.itemId] ?? 0;
  if (ownedCount <= 0) {
    return { ok: false, nextProgress: prev };
  }

  const nextInventory = { ...prev.game.inventory };
  if (ownedCount <= 1) {
    delete nextInventory[receipt.itemId];
  } else {
    nextInventory[receipt.itemId] = ownedCount - 1;
  }

  // 혹시 5초 안에 섬에 배치했다면 함께 회수
  const nextSlots: Record<string, string | null> = { ...prev.game.island.slots };
  for (const [slotId, placedItemId] of Object.entries(nextSlots)) {
    if (placedItemId === receipt.itemId) {
      nextSlots[slotId] = null;
    }
  }

  return {
    ok: true,
    nextProgress: {
      ...prev,
      badges: receipt.previousBadges,
      game: {
        ...prev.game,
        wallet: {
          ...prev.game.wallet,
          coins: prev.game.wallet.coins + receipt.pricePaid,
        },
        inventory: nextInventory,
        island: {
          ...prev.game.island,
          slots: nextSlots,
        },
      },
    },
  };
}

export function getUnlockedSlotCount(progress: Progress): number {
  return Math.max(
    progress.game.island.unlockedSlots,
    ECONOMY.slots(progress.game.wallet.level),
  );
}

export function getPlacedSlotIdForItem(
  slots: Record<string, string | null>,
  itemId: string,
): string | null {
  for (const [slotId, placed] of Object.entries(slots)) {
    if (placed === itemId) return slotId;
  }
  return null;
}

/**
 * 보관함 소품을 해금된 섬 슬롯에 배치한다.
 */
export function placeIslandItem(
  prev: Progress,
  slotIndex: number,
  itemId: string,
): Progress {
  const unlocked = getUnlockedSlotCount(prev);
  if (slotIndex < 0 || slotIndex >= unlocked) return prev;
  if ((prev.game.inventory[itemId] ?? 0) <= 0) return prev;

  const slotKey = `slot-${slotIndex}`;
  const nextSlots: Record<string, string | null> = { ...prev.game.island.slots };

  // 이미 다른 슬롯에 놓여 있다면 기존 슬롯 비우기
  for (const [key, placed] of Object.entries(nextSlots)) {
    if (placed === itemId) {
      nextSlots[key] = null;
    }
  }

  nextSlots[slotKey] = itemId;

  return {
    ...prev,
    game: {
      ...prev.game,
      island: {
        ...prev.game.island,
        unlockedSlots: unlocked,
        slots: nextSlots,
      },
    },
  };
}

/**
 * 섬에 놓인 소품을 다른 해금 슬롯으로 이동(대상에 다른 소품이 있으면 자리 교체)한다.
 */
export function moveIslandItem(
  prev: Progress,
  fromSlotIndex: number,
  toSlotIndex: number,
): Progress {
  const unlocked = getUnlockedSlotCount(prev);
  if (
    fromSlotIndex < 0 ||
    fromSlotIndex >= unlocked ||
    toSlotIndex < 0 ||
    toSlotIndex >= unlocked ||
    fromSlotIndex === toSlotIndex
  ) {
    return prev;
  }

  const fromKey = `slot-${fromSlotIndex}`;
  const toKey = `slot-${toSlotIndex}`;
  const movingItem = prev.game.island.slots[fromKey] ?? null;
  if (!movingItem) return prev;

  const targetItem = prev.game.island.slots[toKey] ?? null;
  return {
    ...prev,
    game: {
      ...prev.game,
      island: {
        ...prev.game.island,
        unlockedSlots: unlocked,
        slots: {
          ...prev.game.island.slots,
          [fromKey]: targetItem,
          [toKey]: movingItem,
        },
      },
    },
  };
}

/**
 * 섬 슬롯에 놓인 소품을 회수해 보관함으로 돌려보낸다.
 */
export function removeIslandItem(prev: Progress, slotIndex: number): Progress {
  const slotKey = `slot-${slotIndex}`;
  if (!prev.game.island.slots[slotKey]) return prev;

  return {
    ...prev,
    game: {
      ...prev.game,
      island: {
        ...prev.game.island,
        slots: {
          ...prev.game.island.slots,
          [slotKey]: null,
        },
      },
    },
  };
}
