import type { Rarity } from '@/data/economy';

/* ==========================================================================
   01_PRD §4.4 & 03_UXUI SCR-11 Code Pets Catalog (12 Chapter Pets + 1 Legendary)
   규칙(FR-20, NFR-09):
   - 모든 펫의 한 줄 소개에 파이썬 개념을 자연스럽게 연결한다.
   - 펫에는 배고픔·아픔·사라짐 같은 부정적 상태를 절대 넣지 않는다(기분 좋음/졸림/신남 등 중립·긍정 상태만).
   - 외부 이미지 없이 인라인 SVG + 이모지로 렌더링한다.
   ========================================================================== */

export interface PetArtSpec {
  emoji: string;
  bgVar: string;
  accentVar: string;
}

export interface PetDefinition {
  id: string;
  name: string;
  /** 1~12: 대표 챕터, 0: 숨은 전설 펫 */
  chapter: number;
  regionId: string;
  rarity: Rarity;
  conceptTag: string;
  conceptIntro: string;
  /** 중립·긍정 기분 문구 목록 (부정적 상태 절대 금지) */
  neutralMoods: readonly [string, string, string];
  art: PetArtSpec;
}

export const PET_CATALOG: readonly PetDefinition[] = [
  {
    id: 'pet-parrot',
    name: '앵무새 핑핑',
    chapter: 1,
    regionId: 'region-01',
    rarity: 'C',
    conceptTag: 'print()',
    conceptIntro: '앵무새는 print()처럼 내가 적은 말을 또박또박 따라 말해요.',
    neutralMoods: ['신나게 지저귀는 중', '인사 연습하는 중', '나뭇가지에서 살짝 졸림'],
    art: { emoji: '🦜', bgVar: 'var(--success-tint)', accentVar: 'var(--success)' },
  },
  {
    id: 'pet-squirrel',
    name: '다람쥐 도토리',
    chapter: 2,
    regionId: 'region-02',
    rarity: 'C',
    conceptTag: '변수',
    conceptIntro: '다람쥐는 변수 상자처럼 소중한 도토리에 이름표를 붙여 저장해요.',
    neutralMoods: ['도토리 정리 중', '상자 구경하는 중', '볼이 통통해져 졸림'],
    art: { emoji: '🐿️', bgVar: 'var(--accent-tint)', accentVar: 'var(--accent)' },
  },
  {
    id: 'pet-fox',
    name: '여우 루비',
    chapter: 3,
    regionId: 'region-03',
    rarity: 'C',
    conceptTag: 'if / else',
    conceptIntro: '여우는 갈림길 앞에서 if 조건을 보고 똑똑하게 길을 골라요.',
    neutralMoods: ['갈림길 살피는 중', '꼬리 흔드는 중', '햇볕 아래 낮잠 중'],
    art: { emoji: '🦊', bgVar: 'var(--pane-practice-tint)', accentVar: 'var(--pane-practice)' },
  },
  {
    id: 'pet-rabbit',
    name: '토끼 폴짝',
    chapter: 4,
    regionId: 'region-04',
    rarity: 'C',
    conceptTag: 'for 반복',
    conceptIntro: '토끼는 for 반복문처럼 정해진 횟수만큼 깡충깡충 뛰어다녀요.',
    neutralMoods: ['깡충깡충 뛰는 중', '폭포 물결 세는 중', '귀를 접고 쉬는 중'],
    art: { emoji: '🐇', bgVar: 'var(--pane-result-tint)', accentVar: 'var(--pane-result)' },
  },
  {
    id: 'pet-elephant',
    name: '코끼리 모모',
    chapter: 5,
    regionId: 'region-05',
    rarity: 'R',
    conceptTag: '리스트 []',
    conceptIntro: '코끼리는 리스트처럼 여러 물건을 순서대로 차곡차곡 기억해요.',
    neutralMoods: ['장바구니 세는 중', '코로 인사하는 중', '느긋하게 쉬는 중'],
    art: { emoji: '🐘', bgVar: 'var(--pane-example-tint)', accentVar: 'var(--pane-example)' },
  },
  {
    id: 'pet-owl',
    name: '부엉이 올리',
    chapter: 6,
    regionId: 'region-06',
    rarity: 'R',
    conceptTag: '딕셔너리 {}',
    conceptIntro: '부엉이는 딕셔너리 사서처럼 이름표(키)로 정보를 단번에 찾아요.',
    neutralMoods: ['책장을 넘기는 중', '지혜롭게 깜빡이는 중', '포근하게 졸리는 중'],
    art: { emoji: '🦉', bgVar: 'var(--pane-explain-tint)', accentVar: 'var(--pane-explain)' },
  },
  {
    id: 'pet-bee',
    name: '꿀벌 윙윙',
    chapter: 7,
    regionId: 'region-07',
    rarity: 'R',
    conceptTag: 'def 함수',
    conceptIntro: '꿀벌은 함수 일꾼처럼 부를 때마다 똑같은 일을 척척 해내요.',
    neutralMoods: ['꿀을 모으는 중', '공방을 날아다니는 중', '꽃잎 위에서 낮잠 중'],
    art: { emoji: '🐝', bgVar: 'var(--accent-tint)', accentVar: 'var(--accent)' },
  },
  {
    id: 'pet-turtle',
    name: '거북이 토토',
    chapter: 8,
    regionId: 'region-08',
    rarity: 'R',
    conceptTag: 'turtle 그래픽',
    conceptIntro: '거북이는 turtle 명령을 따라가며 섬 위에 멋진 그림을 그려요.',
    neutralMoods: ['별 모양 그리는 중', '느긋하게 산책 중', '등껍질에서 낮잠 중'],
    art: { emoji: '🐢', bgVar: 'var(--success-tint)', accentVar: 'var(--success)' },
  },
  {
    id: 'pet-octopus',
    name: '문어 타코',
    chapter: 9,
    regionId: 'region-09',
    rarity: 'E',
    conceptTag: '문자열 다루기',
    conceptIntro: '문어는 여덟 개의 팔로 글자를 자르고 이어 붙이는 문자열 달인이에요.',
    neutralMoods: ['글자 퍼즐 맞추는 중', '비밀 편지 꾸미는 중', '파도 소리에 졸림'],
    art: { emoji: '🐙', bgVar: 'var(--pane-explain-tint)', accentVar: 'var(--rarity-e)' },
  },
  {
    id: 'pet-unicorn',
    name: '유니콘 루나',
    chapter: 10,
    regionId: 'region-10',
    rarity: 'E',
    conceptTag: 'random 모듈',
    conceptIntro: '유니콘은 random 마법으로 매번 두근거리는 행운 숫자를 꺼내요.',
    neutralMoods: ['무지개를 띄우는 중', '주사위 굴리는 중', '구름 위에서 쉬는 중'],
    art: { emoji: '🦄', bgVar: 'var(--primary-tint)', accentVar: 'var(--rarity-e)' },
  },
  {
    id: 'pet-puppy',
    name: '강아지 코코',
    chapter: 11,
    regionId: 'region-11',
    rarity: 'E',
    conceptTag: 'class 객체',
    conceptIntro: '강아지는 클래스 설계도로 태어난 나만의 특별한 객체 친구예요.',
    neutralMoods: ['꼬리를 프로펠러처럼 흔드는 중', '재주 부릴 준비 중', '잔디밭에서 낮잠 중'],
    art: { emoji: '🐶', bgVar: 'var(--pane-practice-tint)', accentVar: 'var(--rarity-e)' },
  },
  {
    id: 'pet-dragon',
    name: '아기 용 파이온',
    chapter: 12,
    regionId: 'region-12',
    rarity: 'E',
    conceptTag: '종합 프로젝트',
    conceptIntro: '아기 용은 365일 동안 배운 파이썬 마법을 모두 하나로 모아요.',
    neutralMoods: ['작은 불꽃 반짝이는 중', '하늘을 빙글빙글 나는 중', '보물 상자 옆 낮잠 중'],
    art: { emoji: '🐉', bgVar: 'var(--success-tint)', accentVar: 'var(--rarity-e)' },
  },
  {
    id: 'pet-golden-pie',
    name: '금빛 파이',
    chapter: 0,
    regionId: 'region-12',
    rarity: 'L',
    conceptTag: '전설의 파이썬',
    conceptIntro: '전설의 금빛 파이는 꾸준히 탐험하는 친구의 섬에만 찾아와요.',
    neutralMoods: ['황금빛으로 반짝이는 중', '섬 친구들을 응원하는 중', '별빛 아래 졸리는 중'],
    art: { emoji: '✨', bgVar: 'var(--accent-tint)', accentVar: 'var(--rarity-l)' },
  },
] as const;

export interface PetSetDefinition {
  id: string;
  name: string;
  description: string;
  petIds: readonly string[];
  badgeId: string;
}

export const PET_SETS: readonly PetSetDefinition[] = [
  {
    id: 'pet-set-early',
    name: '초보 탐험 친구들 (Ch1~4)',
    description: '앵무새 · 다람쥐 · 여우 · 토끼를 모두 모았어요!',
    petIds: ['pet-parrot', 'pet-squirrel', 'pet-fox', 'pet-rabbit'],
    badgeId: 'pet-set-early',
  },
  {
    id: 'pet-set-mid',
    name: '데이터와 그림 친구들 (Ch5~8)',
    description: '코끼리 · 부엉이 · 꿀벌 · 거북이를 모두 모았어요!',
    petIds: ['pet-elephant', 'pet-owl', 'pet-bee', 'pet-turtle'],
    badgeId: 'pet-set-mid',
  },
  {
    id: 'pet-set-master',
    name: '마스터 탐험 친구들 (Ch9~12)',
    description: '문어 · 유니콘 · 강아지 · 아기 용을 모두 모았어요!',
    petIds: ['pet-octopus', 'pet-unicorn', 'pet-puppy', 'pet-dragon'],
    badgeId: 'pet-set-master',
  },
] as const;

export const STANDARD_PET_IDS = PET_CATALOG.filter((p) => p.chapter > 0).map(
  (p) => p.id,
);

const PET_MAP = new Map<string, PetDefinition>(
  PET_CATALOG.map((p) => [p.id, p]),
);

export function getPetById(id: string): PetDefinition | undefined {
  return PET_MAP.get(id);
}
