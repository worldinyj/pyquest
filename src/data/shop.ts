import type { Rarity } from '@/data/economy';

/* ==========================================================================
   02_TRD §4.6 / 03_UXUI SCR-10 Shop Catalog (24 Items)
   - 인라인 SVG + 이모지 조합 (외부 이미지 금지)
   - 가격 범위: 30 ~ 400🪙 (Day 1 보너스 포함 50~60🪙로 즉시 첫 구매 가능)
   - Ch1(인사의 숲) · Ch2(변수 마을) 지역 세트 포함
   ========================================================================== */

export type ShopCategory = 'ground' | 'house' | 'plant' | 'deco' | 'vehicle';

export type ItemArtShape =
  | 'meadow'
  | 'stone'
  | 'water'
  | 'tree'
  | 'flower'
  | 'house'
  | 'tent'
  | 'lantern'
  | 'sign'
  | 'fountain'
  | 'boat'
  | 'balloon'
  | 'box'
  | 'statue';

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  category: ShopCategory;
  rarity: Rarity;
  price: number;
  art: {
    emoji: string;
    shape: ItemArtShape;
    accent: 'mint' | 'sky' | 'lavender' | 'peach' | 'lemon' | 'berry';
  };
  regionSet?: 'region-01' | 'region-02';
}

export const REGION_SETS: Record<
  'region-01' | 'region-02',
  { id: 'region-01' | 'region-02'; name: string; chapter: number }
> = {
  'region-01': { id: 'region-01', name: '인사의 숲 세트', chapter: 1 },
  'region-02': { id: 'region-02', name: '변수 마을 세트', chapter: 2 },
};

export const SHOP_ITEMS: readonly ShopItem[] = [
  // ---- Ch1 인사의 숲 세트 (4종) ----
  {
    id: 'ch1-hello-sign',
    name: '인사 표지판',
    description: '섬에 찾아온 친구들에게 print로 반갑게 인사해요.',
    category: 'deco',
    rarity: 'C',
    price: 30,
    art: { emoji: '🪧', shape: 'sign', accent: 'lemon' },
    regionSet: 'region-01',
  },
  {
    id: 'ch1-forest-sprout',
    name: '인사의 숲 새싹',
    description: '첫 코드를 실행하면 쑥쑥 자라는 초록 새싹이에요.',
    category: 'plant',
    rarity: 'C',
    price: 40,
    art: { emoji: '🌱', shape: 'flower', accent: 'mint' },
    regionSet: 'region-01',
  },
  {
    id: 'ch1-greeting-pine',
    name: '인사의 숲 소나무',
    description: '향긋한 솔바람이 부는 푸른 소나무예요.',
    category: 'plant',
    rarity: 'R',
    price: 120,
    art: { emoji: '🌲', shape: 'tree', accent: 'mint' },
    regionSet: 'region-01',
  },
  {
    id: 'ch1-forest-cabin',
    name: '숲속 통나무집',
    description: '파이가 쉬면서 파이썬 노트를 정리하는 아늑한 집이에요.',
    category: 'house',
    rarity: 'R',
    price: 180,
    art: { emoji: '🏡', shape: 'house', accent: 'peach' },
    regionSet: 'region-01',
  },

  // ---- Ch2 변수 마을 세트 (4종) ----
  {
    id: 'ch2-var-crate',
    name: '이름표 나무상자',
    description: '소중한 값을 쏙 담아 두는 변수 마을의 기본 상자예요.',
    category: 'deco',
    rarity: 'C',
    price: 45,
    art: { emoji: '📦', shape: 'box', accent: 'peach' },
    regionSet: 'region-02',
  },
  {
    id: 'ch2-brick-path',
    name: '마을 돌길 바닥',
    description: '변수 마을 골목에 깔린 동글동글한 돌길이에요.',
    category: 'ground',
    rarity: 'C',
    price: 55,
    art: { emoji: '🪨', shape: 'stone', accent: 'sky' },
    regionSet: 'region-02',
  },
  {
    id: 'ch2-var-mailbox',
    name: '변수 우체통',
    description: 'input으로 들어온 편지를 착착 모아 주는 우체통이에요.',
    category: 'deco',
    rarity: 'R',
    price: 130,
    art: { emoji: '📮', shape: 'sign', accent: 'berry' },
    regionSet: 'region-02',
  },
  {
    id: 'ch2-village-house',
    name: '변수 마을 다락집',
    description: '상자 모양 창문이 반짝이는 아기자기한 마을 집이에요.',
    category: 'house',
    rarity: 'E',
    price: 260,
    art: { emoji: '🏠', shape: 'house', accent: 'lavender' },
    regionSet: 'region-02',
  },

  // ---- 바닥 (Ground) ----
  {
    id: 'ground-clover-mat',
    name: '네잎클로버 잔디',
    description: '행운이 숨어 있는 폭신한 잔디밭이에요.',
    category: 'ground',
    rarity: 'C',
    price: 35,
    art: { emoji: '🍀', shape: 'meadow', accent: 'mint' },
  },
  {
    id: 'ground-sand-star',
    name: '조개 모래밭',
    description: '반짝이는 조개껍질이 놓인 따뜻한 모래 바닥이에요.',
    category: 'ground',
    rarity: 'C',
    price: 60,
    art: { emoji: '🐚', shape: 'stone', accent: 'lemon' },
  },
  {
    id: 'ground-lily-pond',
    name: '연꽃 작은 연못',
    description: '물결이 잔잔하게 일렁이는 시원한 연못이에요.',
    category: 'ground',
    rarity: 'R',
    price: 150,
    art: { emoji: '🪷', shape: 'water', accent: 'sky' },
  },

  // ---- 식물 (Plant) ----
  {
    id: 'plant-daisy-patch',
    name: '데이지 꽃밭',
    description: '노랑·하양 데이지가 기분 좋게 흔들리는 꽃밭이에요.',
    category: 'plant',
    rarity: 'C',
    price: 35,
    art: { emoji: '🌼', shape: 'flower', accent: 'lemon' },
  },
  {
    id: 'plant-palm-tree',
    name: '햇살 야자수',
    description: '바닷바람에 시원한 그늘을 만들어 주는 야자수예요.',
    category: 'plant',
    rarity: 'C',
    price: 70,
    art: { emoji: '🌴', shape: 'tree', accent: 'mint' },
  },
  {
    id: 'plant-cherry-tree',
    name: '분홍 벚나무',
    description: '봄바람에 꽃잎이 살랑살랑 흩날리는 벚나무예요.',
    category: 'plant',
    rarity: 'R',
    price: 160,
    art: { emoji: '🌸', shape: 'tree', accent: 'berry' },
  },
  {
    id: 'plant-rainbow-tree',
    name: '무지개 별나무',
    description: '열매 대신 작은 별빛이 반짝이는 신비한 나무예요.',
    category: 'plant',
    rarity: 'E',
    price: 280,
    art: { emoji: '✨', shape: 'tree', accent: 'lavender' },
  },

  // ---- 집 (House) ----
  {
    id: 'house-explorer-tent',
    name: '탐험가 텐트',
    description: '별빛 아래 캠핑을 즐길 수 있는 알록달록 텐트예요.',
    category: 'house',
    rarity: 'C',
    price: 80,
    art: { emoji: '⛺', shape: 'tent', accent: 'peach' },
  },
  {
    id: 'house-treehouse',
    name: '비밀 나무집',
    description: '사다리를 타고 올라가는 나만의 코딩 아지트예요.',
    category: 'house',
    rarity: 'E',
    price: 320,
    art: { emoji: '🌳', shape: 'house', accent: 'mint' },
  },
  {
    id: 'house-star-observatory',
    name: '별빛 천문대',
    description: '밤하늘의 별자리와 코드를 함께 관찰하는 돔 천문대예요.',
    category: 'house',
    rarity: 'L',
    price: 400,
    art: { emoji: '🔭', shape: 'statue', accent: 'lavender' },
  },

  // ---- 장식 (Deco) ----
  {
    id: 'deco-camp-lantern',
    name: '반딧불 랜턴',
    description: '어두워져도 섬을 포근하게 비춰 주는 꼬마 등불이에요.',
    category: 'deco',
    rarity: 'C',
    price: 50,
    art: { emoji: '🏮', shape: 'lantern', accent: 'lemon' },
  },
  {
    id: 'deco-wood-bench',
    name: '햇살 나무벤치',
    description: '레슨을 마치고 잠깐 쉬어가기 좋은 벤치예요.',
    category: 'deco',
    rarity: 'C',
    price: 65,
    art: { emoji: '🪑', shape: 'sign', accent: 'peach' },
  },
  {
    id: 'deco-crystal-fountain',
    name: '수정 분수대',
    description: '시원한 물줄기가 톡톡 튀어 오르는 반짝 분수대예요.',
    category: 'deco',
    rarity: 'E',
    price: 300,
    art: { emoji: '⛲', shape: 'fountain', accent: 'sky' },
  },

  // ---- 탈것 (Vehicle) ----
  {
    id: 'vehicle-kick-scooter',
    name: '민트 킥보드',
    description: '섬 구석구석을 씽씽 둘러보는 가벼운 킥보드예요.',
    category: 'vehicle',
    rarity: 'C',
    price: 75,
    art: { emoji: '🛴', shape: 'boat', accent: 'mint' },
  },
  {
    id: 'vehicle-sail-boat',
    name: '종이 돛단배',
    description: '파도를 타고 다음 챕터 섬으로 떠나는 작은 돛단배예요.',
    category: 'vehicle',
    rarity: 'R',
    price: 150,
    art: { emoji: '⛵', shape: 'boat', accent: 'sky' },
  },
  {
    id: 'vehicle-sky-balloon',
    name: '파이 열기구',
    description: '구름 위까지 두둥실 떠올라 섬 전체를 내려다봐요.',
    category: 'vehicle',
    rarity: 'L',
    price: 380,
    art: { emoji: '🎈', shape: 'balloon', accent: 'berry' },
  },
] as const;

export function getShopItemById(id: string): ShopItem | undefined {
  return SHOP_ITEMS.find((item) => item.id === id);
}

export function getRegionSetItemIds(
  regionId: 'region-01' | 'region-02',
): string[] {
  return SHOP_ITEMS.filter((item) => item.regionSet === regionId).map(
    (item) => item.id,
  );
}
