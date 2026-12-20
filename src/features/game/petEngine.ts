import { ECONOMY } from '@/data/economy';
import {
  getPetById,
  PET_CATALOG,
  PET_SETS,
  STANDARD_PET_IDS,
  type PetDefinition,
} from '@/data/pets';
import { getRegionSetItemIds, REGION_SETS } from '@/data/shop';
import { nextSeededRandom } from '@/features/game/chestEngine';
import { applyQuestEvent } from '@/features/game/questEngine';
import { evaluateBadges } from '@/features/progress/rewards';
import type { Progress } from '@/lib/schema';

/* ==========================================================================
   02_TRD §6.11 & 01_PRD FR-20 Code Pet Engine (Pure Functions)
   규칙(NFR-09):
   - 섬/펫 화면에서는 코인·보석·XP를 새로 늘리지 않는다.
   - 알 부화는 보유 알(eggs) 1개 소모 또는 코인(200🪙) 차감으로만 수행.
   - 펫에는 배고픔·병·사라짐 등 부정적 상태가 전혀 없다.
   ========================================================================== */

export const MAX_PLACED_PETS = 4;
export const MAX_PET_HEARTS = 5;

export type HatchPetResult =
  | {
      ok: true;
      nextProgress: Progress;
      pet: PetDefinition;
      isNew: boolean;
      bonusSnacks: number;
      usedSource: 'egg' | 'coins';
      newBadges: string[];
    }
  | {
      ok: false;
      reason: 'no-egg' | 'insufficient-coins';
      shortfall?: number;
    };

/**
 * 보유 중인 펫 알(source='egg') 또는 코인 200🪙(source='coins')로 펫 알을 부화시킨다.
 * - 시드 기반 결정적 추첨 (game.seed 갱신)
 * - 미보유 일반/레어/에픽 펫을 우선 추첨, 12종 모두 수집 시 전설 '금빛 파이' 확정 등장
 * - 이미 보유한 펫이 나오면 펫 간식 +2로 정성스럽게 환원 (코인 증식 없음)
 */
export function hatchPetEgg(
  prev: Progress,
  source: 'egg' | 'coins',
  now: Date = new Date(),
): HatchPetResult {
  if (source === 'egg' && prev.game.eggs <= 0) {
    return { ok: false, reason: 'no-egg' };
  }
  if (source === 'coins' && prev.game.wallet.coins < ECONOMY.eggPrice) {
    return {
      ok: false,
      reason: 'insufficient-coins',
      shortfall: ECONOMY.eggPrice - prev.game.wallet.coins,
    };
  }

  let seed = prev.game.seed || 123456;
  const roll1 = nextSeededRandom(seed);
  seed = roll1.nextSeed;

  const ownedIds = new Set(Object.keys(prev.game.pets));
  const standardPets = PET_CATALOG.filter((p) => p.chapter > 0);
  const legendaryPet = PET_CATALOG.find((p) => p.rarity === 'L')!;
  const unownedStandard = standardPets.filter((p) => !ownedIds.has(p.id));
  const ownsAllStandard = unownedStandard.length === 0;

  let chosen: PetDefinition;

  if (ownsAllStandard && !ownedIds.has(legendaryPet.id)) {
    // 12종을 모두 모으면 전설 '금빛 파이' 확정 등장!
    chosen = legendaryPet;
  } else if (!ownedIds.has(legendaryPet.id) && ownedIds.size >= 3 && roll1.value < 0.06) {
    // 3종 이상 보유 시 6% 확률로 숨은 전설 '금빛 파이' 깜짝 등장
    chosen = legendaryPet;
  } else if (unownedStandard.length > 0 && roll1.value < 0.85) {
    // 85% 확률로 미보유 펫 우선 부화 (수집의 즐거움)
    const roll2 = nextSeededRandom(seed);
    seed = roll2.nextSeed;
    chosen =
      unownedStandard[
        Math.min(
          unownedStandard.length - 1,
          Math.floor(roll2.value * unownedStandard.length),
        )
      ];
  } else {
    const roll2 = nextSeededRandom(seed);
    seed = roll2.nextSeed;
    chosen =
      standardPets[
        Math.min(
          standardPets.length - 1,
          Math.floor(roll2.value * standardPets.length),
        )
      ];
  }

  const isNew = !ownedIds.has(chosen.id);
  const bonusSnacks = isNew ? 0 : 2;

  const placedCount = Object.values(prev.game.pets).filter((p) => p.placed).length;
  const nextPets = isNew
    ? {
        ...prev.game.pets,
        [chosen.id]: {
          hearts: 1,
          placed: placedCount < MAX_PLACED_PETS,
          hatchedAt: now.toISOString(),
        },
      }
    : prev.game.pets;

  const candidate: Progress = {
    ...prev,
    game: {
      ...prev.game,
      seed,
      eggs: source === 'egg' ? prev.game.eggs - 1 : prev.game.eggs,
      wallet: {
        ...prev.game.wallet,
        coins:
          source === 'coins'
            ? prev.game.wallet.coins - ECONOMY.eggPrice
            : prev.game.wallet.coins,
        petSnacks: prev.game.wallet.petSnacks + bonusSnacks,
      },
      pets: nextPets,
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
    pet: chosen,
    isNew,
    bonusSnacks,
    usedSource: source,
    newBadges,
  };
}

export type FeedPetResult =
  | { ok: true; nextProgress: Progress; nextHearts: number }
  | { ok: false; reason: 'not-owned' | 'no-snacks' | 'max-hearts' };

/**
 * 펫 간식 1개를 소모해 친밀도 하트를 1 올린다 (최대 5하트).
 */
export function feedPetSnack(prev: Progress, petId: string): FeedPetResult {
  const petState = prev.game.pets[petId];
  if (!petState) return { ok: false, reason: 'not-owned' };
  if (petState.hearts >= MAX_PET_HEARTS) {
    return { ok: false, reason: 'max-hearts' };
  }
  if (prev.game.wallet.petSnacks <= 0) {
    return { ok: false, reason: 'no-snacks' };
  }

  const nextHearts = Math.min(MAX_PET_HEARTS, petState.hearts + 1);
  return {
    ok: true,
    nextHearts,
    nextProgress: {
      ...prev,
      game: {
        ...prev.game,
        wallet: {
          ...prev.game.wallet,
          petSnacks: prev.game.wallet.petSnacks - 1,
        },
        pets: {
          ...prev.game.pets,
          [petId]: {
            ...petState,
            hearts: nextHearts,
          },
        },
      },
    },
  };
}

/**
 * 펫을 파이 섬에 두거나 도감에서 쉬게 한다 (섬 위 동시 배치 최대 4마리).
 */
export function togglePlacePetOnIsland(
  prev: Progress,
  petId: string,
): { ok: boolean; placed: boolean; reason?: 'not-owned' | 'max-placed'; nextProgress: Progress } {
  const petState = prev.game.pets[petId];
  if (!petState) {
    return { ok: false, placed: false, reason: 'not-owned', nextProgress: prev };
  }

  if (!petState.placed) {
    const currentlyPlaced = Object.values(prev.game.pets).filter(
      (p) => p.placed,
    ).length;
    if (currentlyPlaced >= MAX_PLACED_PETS) {
      return {
        ok: false,
        placed: false,
        reason: 'max-placed',
        nextProgress: prev,
      };
    }
  }

  const nextPlaced = !petState.placed;
  return {
    ok: true,
    placed: nextPlaced,
    nextProgress: {
      ...prev,
      game: {
        ...prev.game,
        pets: {
          ...prev.game.pets,
          [petId]: {
            ...petState,
            placed: nextPlaced,
          },
        },
      },
    },
  };
}

/**
 * 펫 쓰다듬기 (중립·긍정 반응 + 'pet.petted' 퀘스트 이벤트 반영, 재화 직접 증가 없음)
 */
export function petPetInteract(
  prev: Progress,
  petId: string,
  now: Date = new Date(),
): { nextProgress: Progress; moodText: string } {
  const def = getPetById(petId);
  const moods = def?.neutralMoods ?? ['기분 좋게 방긋 웃는 중'];
  const moodIndex =
    Math.abs(now.getMinutes() + petId.length) % moods.length;
  const moodText = moods[moodIndex];

  const questOutcome = applyQuestEvent(
    prev,
    { type: 'pet.petted', amount: 1, meta: { petId } },
    now,
  );

  return {
    nextProgress: questOutcome.nextProgress,
    moodText,
  };
}

export interface SetCompletionStatus {
  id: string;
  name: string;
  owned: number;
  total: number;
  completed: boolean;
}

/**
 * 펫 세트(Ch1~4, Ch5~8, Ch9~12) 완성 현황 계산 (T-166)
 */
export function getPetSetStatuses(progress: Progress): SetCompletionStatus[] {
  return PET_SETS.map((set) => {
    const owned = set.petIds.filter((id) => Boolean(progress.game.pets[id])).length;
    return {
      id: set.id,
      name: set.name,
      owned,
      total: set.petIds.length,
      completed: owned === set.petIds.length,
    };
  });
}

/**
 * 지역 소품 세트 완성 현황 계산 (T-166)
 */
export function getRegionSetStatuses(progress: Progress): SetCompletionStatus[] {
  return (Object.keys(REGION_SETS) as Array<keyof typeof REGION_SETS>).map(
    (regionId) => {
      const ids = getRegionSetItemIds(regionId);
      const owned = ids.filter((id) => (progress.game.inventory[id] ?? 0) > 0).length;
      return {
        id: regionId,
        name: REGION_SETS[regionId].name,
        owned,
        total: ids.length,
        completed: ids.length > 0 && owned === ids.length,
      };
    },
  );
}

/**
 * 현재 보유 중인 기본 펫 수 (12종 기준)
 */
export function getOwnedStandardPetCount(progress: Progress): number {
  return STANDARD_PET_IDS.filter((id) => Boolean(progress.game.pets[id])).length;
}
