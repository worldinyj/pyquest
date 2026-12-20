/* ==========================================================================
   01_PRD §4.4 / 04_TaskList T-151 — 12 Regions & Island Theme Overlays
   ========================================================================== */

export interface RegionInfo {
  id: string;
  chapter: number;
  name: string;
  tagline: string;
  emoji: string;
  sceneryEmojis: readonly [string, string, string];
  islandHillVar: string;
  islandRimVar: string;
}

export const REGIONS: readonly RegionInfo[] = [
  {
    id: 'region-01',
    chapter: 1,
    name: '인사의 숲',
    tagline: '첫 print 명령어로 숲속 친구들에게 인사해요.',
    emoji: '🌲',
    sceneryEmojis: ['🌲', '🌱', '🌼'],
    islandHillVar: 'var(--mascot-mint-belly)',
    islandRimVar: 'var(--mascot-mint)',
  },
  {
    id: 'region-02',
    chapter: 2,
    name: '변수 마을',
    tagline: '이름표 붙은 상자로 값을 정리하는 포근한 마을이에요.',
    emoji: '🏘️',
    sceneryEmojis: ['📦', '🏡', '📮'],
    islandHillVar: 'var(--mascot-peach-belly)',
    islandRimVar: 'var(--mascot-peach)',
  },
  {
    id: 'region-03',
    chapter: 3,
    name: '선택의 갈림길',
    tagline: 'if 표지판을 따라 알맞은 길을 골라 떠나가요.',
    emoji: '🧭',
    sceneryEmojis: ['🧭', '🪧', '🌸'],
    islandHillVar: 'var(--mascot-lemon-belly)',
    islandRimVar: 'var(--mascot-lemon)',
  },
  {
    id: 'region-04',
    chapter: 4,
    name: '반복의 계곡',
    tagline: 'for와 while로 신나는 리듬을 만들며 건너는 계곡이에요.',
    emoji: '⛰️',
    sceneryEmojis: ['⛰️', '🌊', '🪁'],
    islandHillVar: 'var(--mascot-sky-belly)',
    islandRimVar: 'var(--mascot-sky)',
  },
  {
    id: 'region-05',
    chapter: 5,
    name: '도구 공방',
    tagline: '나만의 함수 도구를 뚝딱 만들어 쓰는 공방이에요.',
    emoji: '🛠️',
    sceneryEmojis: ['🛠️', '⚙️', '💡'],
    islandHillVar: 'var(--mascot-lavender-belly)',
    islandRimVar: 'var(--mascot-lavender)',
  },
  {
    id: 'region-06',
    chapter: 6,
    name: '바구니 시장',
    tagline: '리스트 바구니에 알록달록 재료를 담는 활기찬 시장이에요.',
    emoji: '🧺',
    sceneryEmojis: ['🧺', '🍓', '🎪'],
    islandHillVar: 'var(--mascot-berry-belly)',
    islandRimVar: 'var(--mascot-berry)',
  },
  {
    id: 'region-07',
    chapter: 7,
    name: '보물 지도실',
    tagline: '열쇠와 값으로 보물을 찾는 딕셔너리 지도실이에요.',
    emoji: '🗺️',
    sceneryEmojis: ['🗺️', '🔑', '💎'],
    islandHillVar: 'var(--mascot-lemon-belly)',
    islandRimVar: 'var(--mascot-lemon)',
  },
  {
    id: 'region-08',
    chapter: 8,
    name: '거북이 호수',
    tagline: '거북이와 함께 코드로 그림을 그리는 반짝 호수예요.',
    emoji: '🐢',
    sceneryEmojis: ['🐢', '🪷', '🎨'],
    islandHillVar: 'var(--mascot-sky-belly)',
    islandRimVar: 'var(--mascot-sky)',
  },
  {
    id: 'region-09',
    chapter: 9,
    name: '이야기 극장',
    tagline: '문자열을 자유롭게 꾸며 이야기를 펼치는 무대예요.',
    emoji: '🎭',
    sceneryEmojis: ['🎭', '📖', '✨'],
    islandHillVar: 'var(--mascot-lavender-belly)',
    islandRimVar: 'var(--mascot-lavender)',
  },
  {
    id: 'region-10',
    chapter: 10,
    name: '로봇 연구소',
    tagline: '클래스 설계도로 나만의 로봇 친구를 만드는 곳이에요.',
    emoji: '🤖',
    sceneryEmojis: ['🤖', '🔋', '🛰️'],
    islandHillVar: 'var(--mascot-mint-belly)',
    islandRimVar: 'var(--mascot-mint)',
  },
  {
    id: 'region-11',
    chapter: 11,
    name: '미니 게임 성',
    tagline: '지금까지 배운 파이썬으로 재미있는 게임을 완성해요.',
    emoji: '🏰',
    sceneryEmojis: ['🏰', '🎮', '🏆'],
    islandHillVar: 'var(--mascot-berry-belly)',
    islandRimVar: 'var(--mascot-berry)',
  },
  {
    id: 'region-12',
    chapter: 12,
    name: '졸업의 정상',
    tagline: '365일 파이 탐험의 마지막을 장식하는 별빛 정상이에요.',
    emoji: '🏔️',
    sceneryEmojis: ['🌟', '🎓', '🎈'],
    islandHillVar: 'var(--mascot-lavender-belly)',
    islandRimVar: 'var(--mascot-lavender)',
  },
] as const;

export function getRegionById(id: string): RegionInfo {
  return REGIONS.find((r) => r.id === id) ?? REGIONS[0];
}

export function getRegionByChapter(chapter: number): RegionInfo {
  return REGIONS.find((r) => r.chapter === chapter) ?? REGIONS[0];
}
