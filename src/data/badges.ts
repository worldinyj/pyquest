export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  emoji: string;
}

/**
 * 03_UXUI §8 배지 카탈로그 (FR-09)
 */
export const BADGE_CATALOG: readonly BadgeDefinition[] = [
  { id: 'first-print', name: '첫 인사', description: 'Day 1 레슨을 완료했어요', emoji: '👋' },
  { id: 'first-var', name: '상자 만들기', description: '첫 변수 레슨을 완료했어요', emoji: '📦' },
  { id: 'first-if', name: '갈림길 선택', description: '첫 if 레슨을 완료했어요', emoji: '🔀' },
  { id: 'first-loop', name: '반복 마법사', description: '첫 for 레슨을 완료했어요', emoji: '✨' },
  { id: 'streak-7', name: '7일 불꽃', description: '연속 7일 탐험을 이어갔어요', emoji: '🔥' },
  { id: 'streak-30', name: '30일 불꽃', description: '연속 30일 탐험을 이어갔어요', emoji: '🌟' },
  { id: 'no-hint-10', name: '혼자서도 척척', description: '힌트 없이 10개 레슨을 통과했어요', emoji: '🧠' },
  { id: 'chapter-1', name: '챕터 1 정복', description: '인사의 숲을 모두 탐험했어요', emoji: '🌲' },
  { id: 'chapter-2', name: '챕터 2 정복', description: '변수 마을을 모두 탐험했어요', emoji: '🏘️' },
  { id: 'chapter-3', name: '챕터 3 정복', description: '갈림길 협곡을 모두 탐험했어요', emoji: '⛰️' },
  { id: 'chapter-4', name: '챕터 4 정복', description: '반복 폭포를 모두 탐험했어요', emoji: '🌊' },
  { id: 'chapter-5', name: '챕터 5 정복', description: '리스트 시장을 모두 탐험했어요', emoji: '🛍️' },
  { id: 'chapter-6', name: '챕터 6 정복', description: '사전 도서관을 모두 탐험했어요', emoji: '📚' },
  { id: 'chapter-7', name: '챕터 7 정복', description: '함수 공방을 모두 탐험했어요', emoji: '⚙️' },
  { id: 'chapter-8', name: '챕터 8 정복', description: '거북이 화랑을 모두 탐험했어요', emoji: '🐢' },
  { id: 'chapter-9', name: '챕터 9 정복', description: '글자 암호소를 모두 탐험했어요', emoji: '🔐' },
  { id: 'chapter-10', name: '챕터 10 정복', description: '게임 광장을 모두 탐험했어요', emoji: '🎮' },
  { id: 'chapter-11', name: '챕터 11 정복', description: '펫 목장을 모두 탐험했어요', emoji: '🐾' },
  { id: 'chapter-12', name: '챕터 12 정복', description: '졸업의 성을 모두 탐험했어요', emoji: '🏰' },
  { id: 'bug-hunter', name: '오류 사냥꾼', description: '오류를 만난 뒤 스스로 해결 20회', emoji: '🔍' },
  { id: 'graduate', name: '파이 탐험대 졸업', description: 'Day 365까지 모두 완료했어요', emoji: '🎓' },
  { id: 'first-buy', name: '첫 쇼핑', description: '첫 소품을 구매했어요', emoji: '🛒' },
  { id: 'island-lv5', name: '섬 주인', description: '파이 섬 레벨 5에 도달했어요', emoji: '🏝️' },
  { id: 'pet-5', name: '펫 친구들', description: '펫 5종을 모았어요', emoji: '🦜' },
  { id: 'pet-all', name: '도감 마스터', description: '펫 12종을 모두 모았어요', emoji: '👑' },
  { id: 'pet-set-early', name: '초보 친구 세트', description: 'Ch1~4 펫 4종을 모두 모았어요', emoji: '🌿' },
  { id: 'pet-set-mid', name: '그림 친구 세트', description: 'Ch5~8 펫 4종을 모두 모았어요', emoji: '🎨' },
  { id: 'pet-set-master', name: '마스터 친구 세트', description: 'Ch9~12 펫 4종을 모두 모았어요', emoji: '🐉' },
  { id: 'set-region', name: '지역 꾸미기', description: '한 지역 소품 세트를 완성했어요', emoji: '🏝️' },
  { id: 'quest-30', name: '퀘스트 달인', description: '일일 퀘스트 3개를 30일 완료했어요', emoji: '🎯' },
  { id: 'project-10', name: '작품 열 개', description: '내 작품을 10개 저장했어요', emoji: '🖼️' },
  { id: 'puzzle-20', name: '퍼즐 장인', description: '코드 퍼즐 20개를 완료했어요', emoji: '🧩' },
  { id: 'boss-1', name: '첫 보스 격파', description: '첫 챕터 보스 프로젝트를 완료했어요', emoji: '🏆' },
] as const;

const BADGE_MAP = new Map<string, BadgeDefinition>(
  BADGE_CATALOG.map((b) => [b.id, b]),
);

export function getBadgeById(id: string): BadgeDefinition | undefined {
  return BADGE_MAP.get(id);
}
