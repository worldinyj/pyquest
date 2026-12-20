/* ==========================================================================
   02_TRD §4.6 Economy Constants (Single Source of Truth for Tuning)
   ========================================================================== */

export type Rarity = 'C' | 'R' | 'E' | 'L';

export const ECONOMY = {
  lessonCoins: { 1: 20, 2: 25, 3: 30 }, // ★ 수 기준, 첫 완료만
  replayCoins: 5,
  firstLessonBonus: 30, // Day 1 첫 구매 보장
  xp: { lesson: 10, puzzle: 8, project: 15, combo: 2 },
  puzzleCoins: { base: 15, perStar: 5 }, // 15~30
  projectCoins: 40,
  projectSaveBonus: 10,
  questCoins: 10, // 일일 퀘스트 각각
  dailyDecay: [1, 0.5, 0.2], // 그날 n번째 레슨 보상 배율 (3번째 이후 0.2)
  maxChestsPerDay: 2,
  levelXp: (n: number) => 40 * Math.max(1, n), // n→n+1 레벨 필요 XP
  slots: (level: number) => Math.min(24, 6 + 2 * Math.max(0, level - 1)),
  eggPrice: 200,
  chapterGems: 5,
} as const;

/**
 * 그날 이미 완료한 레슨 수(0-based)에 따른 보상 감쇠 배율 반환
 * 0번째(첫 레슨) -> 1, 1번째(2번째) -> 0.5, 2번째 이상(3번째+) -> 0.2
 */
export function getDailyDecayMultiplier(priorLessonsToday: number): number {
  const idx = Math.max(0, Math.floor(priorLessonsToday));
  if (idx >= ECONOMY.dailyDecay.length) {
    return ECONOMY.dailyDecay[ECONOMY.dailyDecay.length - 1];
  }
  return ECONOMY.dailyDecay[idx];
}

export interface LevelProgressResult {
  level: number;
  xp: number;
  leveledUp: boolean;
  levelsGained: number;
  unlockedSlots: number;
}

/**
 * 현재 레벨과 XP에 추가 XP를 반영해 다음 레벨/잔여 XP/해금 슬롯 수를 계산
 */
export function applyXpGain(
  currentLevel: number,
  currentXp: number,
  addedXp: number,
): LevelProgressResult {
  let level = Math.max(1, Math.floor(currentLevel));
  let xp = Math.max(0, Math.floor(currentXp)) + Math.max(0, Math.floor(addedXp));
  let levelsGained = 0;

  while (xp >= ECONOMY.levelXp(level)) {
    xp -= ECONOMY.levelXp(level);
    level += 1;
    levelsGained += 1;
  }

  return {
    level,
    xp,
    leveledUp: levelsGained > 0,
    levelsGained,
    unlockedSlots: ECONOMY.slots(level),
  };
}
