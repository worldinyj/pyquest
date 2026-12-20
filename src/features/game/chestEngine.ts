import type { Rarity } from '@/data/economy';
import { SHOP_ITEMS, type ShopItem } from '@/data/shop';
import type { ChestTier, GameState } from '@/lib/schema';

/* ==========================================================================
   02_TRD §4.6 & §6.9 Seeded Chest Engine (openChest)
   - 시드 기반 RNG (game.seed 갱신 -> 새로고침 리롤 꼼수 방지)
   - 확률표:
     daily:   코인 20~40 (60%) · 소품 (25%) · 펫 알 (10%) · 펫 간식 ×2 (5%)
     weekly:  코인 60~100 (40%) · 소품 R이상 가능 (30%) · 펫 알 (20%) · 💎1 (10%)
     chapter: 고정 소품 1 + 펫 알 1 + 💎3 + 코인 80
     welcome: 고정 코인 50 + 소품 1
   - 천장(pity):
     daily 6회 연속 펫 알 미획득 -> 다음 daily 상자 펫 알 보장
     weekly 3회 연속 R 이상 미획득 -> 다음 weekly 상자 R 이상 소품 보장
   - 중복 소품: 가격 50% 코인 환산
   ========================================================================== */

export type ChestDrop =
  | { kind: 'coins'; amount: number; rarity: Rarity }
  | { kind: 'gems'; amount: number; rarity: Rarity }
  | { kind: 'pet_egg'; amount: number; rarity: Rarity }
  | { kind: 'pet_snacks'; amount: number; rarity: Rarity }
  | { kind: 'item'; item: ShopItem; rarity: Rarity }
  | { kind: 'duplicate_coins'; item: ShopItem; coins: number; rarity: Rarity };

export interface OpenChestResult {
  game: GameState;
  drops: ChestDrop[];
  pityTriggered: boolean;
}

/**
 * 결정적 시드 PRNG (Mulberry32 1-step): [0, 1) 부동소수 + 다음 시드 반환
 */
export function nextSeededRandom(seed: number): { value: number; nextSeed: number } {
  const nextSeed = (Math.imul(seed | 0, 1664525) + 1013904223) >>> 0;
  let t = (nextSeed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return { value, nextSeed: nextSeed === 0 ? 1234567 : nextSeed };
}

function randomInt(
  seed: number,
  min: number,
  max: number,
): { value: number; nextSeed: number } {
  const { value, nextSeed } = nextSeededRandom(seed);
  const picked = min + Math.floor(value * (max - min + 1));
  return { value: Math.min(max, picked), nextSeed };
}

function pickItemFromPool(
  seed: number,
  pool: readonly ShopItem[],
): { item: ShopItem; nextSeed: number } {
  const safePool = pool.length > 0 ? pool : SHOP_ITEMS;
  const { value, nextSeed } = randomInt(seed, 0, safePool.length - 1);
  return { item: safePool[value], nextSeed };
}

function grantItemOrDuplicate(
  game: GameState,
  item: ShopItem,
): { game: GameState; drop: ChestDrop } {
  const alreadyOwned = (game.inventory[item.id] ?? 0) > 0;
  if (alreadyOwned) {
    const refund = Math.max(10, Math.round(item.price * 0.5));
    return {
      game: {
        ...game,
        wallet: {
          ...game.wallet,
          coins: game.wallet.coins + refund,
        },
      },
      drop: {
        kind: 'duplicate_coins',
        item,
        coins: refund,
        rarity: item.rarity,
      },
    };
  }

  return {
    game: {
      ...game,
      inventory: {
        ...game.inventory,
        [item.id]: 1,
      },
    },
    drop: {
      kind: 'item',
      item,
      rarity: item.rarity,
    },
  };
}

/**
 * 지정한 티어의 보물상자 1개를 개봉한다. (순수 함수)
 * chestId가 주어지면 game.chests 목록에서 해당 상자를 제거한다.
 */
export function openChest(
  inputGame: GameState,
  tier: ChestTier,
  chestId?: string,
): OpenChestResult {
  let seed = inputGame.seed || 123456;
  let game: GameState = {
    ...inputGame,
    wallet: { ...inputGame.wallet },
    inventory: { ...inputGame.inventory },
    chestPity: { ...inputGame.chestPity },
    chests: chestId
      ? inputGame.chests.filter((c) => c.id !== chestId)
      : [...inputGame.chests],
  };

  const drops: ChestDrop[] = [];
  let pityTriggered = false;

  const commonAndRarePool = SHOP_ITEMS.filter(
    (i) => i.rarity === 'C' || i.rarity === 'R',
  );
  const rareOrHigherPool = SHOP_ITEMS.filter(
    (i) => i.rarity === 'R' || i.rarity === 'E' || i.rarity === 'L',
  );

  if (tier === 'daily') {
    // 천장: daily 6회 연속 펫 알 미획득 -> 다음 상자 펫 알 보장
    if (game.chestPity.eggMiss >= 6) {
      pityTriggered = true;
      game.eggs += 1;
      game.chestPity.eggMiss = 0;
      drops.push({ kind: 'pet_egg', amount: 1, rarity: 'R' });
    } else {
      const roll = nextSeededRandom(seed);
      seed = roll.nextSeed;

      if (roll.value < 0.6) {
        // 코인 20~40 (60%)
        const c = randomInt(seed, 20, 40);
        seed = c.nextSeed;
        game.wallet.coins += c.value;
        game.chestPity.eggMiss += 1;
        drops.push({ kind: 'coins', amount: c.value, rarity: 'C' });
      } else if (roll.value < 0.85) {
        // 소품 (25%)
        const picked = pickItemFromPool(seed, commonAndRarePool);
        seed = picked.nextSeed;
        const applied = grantItemOrDuplicate(game, picked.item);
        game = applied.game;
        game.chestPity.eggMiss += 1;
        drops.push(applied.drop);
      } else if (roll.value < 0.95) {
        // 펫 알 (10%)
        game.eggs += 1;
        game.chestPity.eggMiss = 0;
        drops.push({ kind: 'pet_egg', amount: 1, rarity: 'R' });
      } else {
        // 펫 간식 x2 (5%)
        game.wallet.petSnacks += 2;
        game.chestPity.eggMiss += 1;
        drops.push({ kind: 'pet_snacks', amount: 2, rarity: 'C' });
      }
    }
  } else if (tier === 'weekly') {
    // 천장: weekly 3회 연속 R 이상 미획득 -> R 이상 보장
    if (game.chestPity.rareMiss >= 3) {
      pityTriggered = true;
      const picked = pickItemFromPool(seed, rareOrHigherPool);
      seed = picked.nextSeed;
      const applied = grantItemOrDuplicate(game, picked.item);
      game = applied.game;
      game.chestPity.rareMiss = 0;
      drops.push(applied.drop);
    } else {
      const roll = nextSeededRandom(seed);
      seed = roll.nextSeed;

      if (roll.value < 0.4) {
        // 코인 60~100 (40%)
        const c = randomInt(seed, 60, 100);
        seed = c.nextSeed;
        game.wallet.coins += c.value;
        game.chestPity.rareMiss += 1;
        drops.push({ kind: 'coins', amount: c.value, rarity: 'C' });
      } else if (roll.value < 0.7) {
        // 소품 R 이상 가능 (30%)
        const picked = pickItemFromPool(seed, rareOrHigherPool);
        seed = picked.nextSeed;
        const applied = grantItemOrDuplicate(game, picked.item);
        game = applied.game;
        game.chestPity.rareMiss = 0;
        drops.push(applied.drop);
      } else if (roll.value < 0.9) {
        // 펫 알 (20%)
        game.eggs += 1;
        game.chestPity.rareMiss = 0;
        drops.push({ kind: 'pet_egg', amount: 1, rarity: 'R' });
      } else {
        // 보석 1 (10%)
        game.wallet.gems += 1;
        game.chestPity.rareMiss = 0;
        drops.push({ kind: 'gems', amount: 1, rarity: 'E' });
      }
    }
  } else if (tier === 'chapter') {
    // 고정: 소품 1(R 이상 우선, 미보유 우선) + 펫 알 1 + 💎3 + 코인 80
    const unownedRare = rareOrHigherPool.filter(
      (i) => (game.inventory[i.id] ?? 0) === 0,
    );
    const picked = pickItemFromPool(
      seed,
      unownedRare.length > 0 ? unownedRare : rareOrHigherPool,
    );
    seed = picked.nextSeed;
    const applied = grantItemOrDuplicate(game, picked.item);
    game = applied.game;
    drops.push(applied.drop);

    game.eggs += 1;
    drops.push({ kind: 'pet_egg', amount: 1, rarity: 'R' });

    game.wallet.gems += 3;
    drops.push({ kind: 'gems', amount: 3, rarity: 'E' });

    game.wallet.coins += 80;
    drops.push({ kind: 'coins', amount: 80, rarity: 'R' });
  } else {
    // welcome: 고정 코인 50 + 소품 1
    game.wallet.coins += 50;
    drops.push({ kind: 'coins', amount: 50, rarity: 'C' });

    const unownedStarter = commonAndRarePool.filter(
      (i) => (game.inventory[i.id] ?? 0) === 0,
    );
    const picked = pickItemFromPool(
      seed,
      unownedStarter.length > 0 ? unownedStarter : commonAndRarePool,
    );
    seed = picked.nextSeed;
    const applied = grantItemOrDuplicate(game, picked.item);
    game = applied.game;
    drops.push(applied.drop);
  }

  game.seed = seed;
  return { game, drops, pityTriggered };
}
