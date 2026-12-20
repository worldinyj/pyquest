import type { QuestEventType } from '@/features/game/rewardEngine';

/* ==========================================================================
   02_TRD §6.10 Quest Pool (Daily 3-tier pool + Weekly 3 quests)
   ========================================================================== */

export type QuestDifficulty = 'easy' | 'medium' | 'optional';

export interface QuestDefinition {
  id: string;
  scope: 'daily' | 'weekly';
  difficulty?: QuestDifficulty;
  title: string;
  description: string;
  emoji: string;
  eventType: QuestEventType;
  goal: number;
  rewardCoins: number;
  /** Optional condition on event.meta */
  requireNoHint?: boolean;
  requireThreeStars?: boolean;
  countByStars?: boolean;
  countUniqueDay?: boolean;
}

export const DAILY_QUEST_POOL: readonly QuestDefinition[] = [
  // ---- 쉬움 (Easy) ----
  {
    id: 'daily-lesson-1',
    scope: 'daily',
    difficulty: 'easy',
    title: '오늘 레슨 완료하기',
    description: '오늘의 레슨을 1개 통과해 보세요.',
    emoji: '📘',
    eventType: 'lesson.completed',
    goal: 1,
    rewardCoins: 10,
  },
  {
    id: 'daily-run-3',
    scope: 'daily',
    difficulty: 'easy',
    title: '코드 3번 실행하기',
    description: '예시나 실습 코드를 오류 없이 3번 실행해 보세요.',
    emoji: '▶️',
    eventType: 'run.success',
    goal: 3,
    rewardCoins: 10,
  },
  {
    id: 'daily-run-2',
    scope: 'daily',
    difficulty: 'easy',
    title: '파이썬 실험해 보기',
    description: '코드를 2번 성공적으로 실행해 보세요.',
    emoji: '🧪',
    eventType: 'run.success',
    goal: 2,
    rewardCoins: 10,
  },

  // ---- 보통 (Medium) ----
  {
    id: 'daily-no-hint',
    scope: 'daily',
    difficulty: 'medium',
    title: '힌트 없이 통과하기',
    description: '힌트를 쓰지 않고 레슨 1개를 완료해 보세요.',
    emoji: '💡',
    eventType: 'lesson.completed',
    goal: 1,
    rewardCoins: 10,
    requireNoHint: true,
  },
  {
    id: 'daily-fix-error',
    scope: 'daily',
    difficulty: 'medium',
    title: '오류 스스로 고치기',
    description: '오류가 난 코드를 고쳐서 실행에 성공해 보세요.',
    emoji: '🔧',
    eventType: 'error.fixed',
    goal: 1,
    rewardCoins: 10,
  },
  {
    id: 'daily-3star',
    scope: 'daily',
    difficulty: 'medium',
    title: '별 3개로 레슨 통과',
    description: '레슨에서 ★ 3개를 받아 보세요.',
    emoji: '⭐',
    eventType: 'lesson.completed',
    goal: 1,
    rewardCoins: 10,
    requireThreeStars: true,
  },

  // ---- 선택 (Optional) ----
  {
    id: 'daily-run-5',
    scope: 'daily',
    difficulty: 'optional',
    title: '코드 5번 실행해 보기',
    description: '코드를 이것저것 바꿔 보며 5번 실행해 보세요.',
    emoji: '🚀',
    eventType: 'run.success',
    goal: 5,
    rewardCoins: 10,
  },
  {
    id: 'daily-stars-3',
    scope: 'daily',
    difficulty: 'optional',
    title: '오늘 별 3개 모으기',
    description: '레슨을 완료해 오늘 별 3개를 모아 보세요.',
    emoji: '🌟',
    eventType: 'lesson.completed',
    goal: 3,
    rewardCoins: 10,
    countByStars: true,
  },
  {
    id: 'daily-fix-2',
    scope: 'daily',
    difficulty: 'optional',
    title: '오류 탐험가',
    description: '실수를 두려워하지 말고 오류를 1번 고쳐 보세요.',
    emoji: '🐛',
    eventType: 'error.fixed',
    goal: 1,
    rewardCoins: 10,
  },
] as const;

export const WEEKLY_QUEST_DEFS: readonly QuestDefinition[] = [
  {
    id: 'weekly-5days',
    scope: 'weekly',
    title: '이번 주 5일 학습하기',
    description: '일주일 동안 5일 이상 파이 탐험을 이어 가세요.',
    emoji: '🔥',
    eventType: 'lesson.completed',
    goal: 5,
    rewardCoins: 30,
    countUniqueDay: true,
  },
  {
    id: 'weekly-project-1',
    scope: 'weekly',
    title: '내 작품 1개 저장하기',
    description: '프로젝트 데이 작품을 갤러리에 저장해 보세요.',
    emoji: '🎨',
    eventType: 'project.saved',
    goal: 1,
    rewardCoins: 25,
  },
  {
    id: 'weekly-12stars',
    scope: 'weekly',
    title: '이번 주 별 12개 모으기',
    description: '레슨을 완료하며 별 12개를 모아 보세요.',
    emoji: '✨',
    eventType: 'lesson.completed',
    goal: 12,
    rewardCoins: 30,
    countByStars: true,
  },
] as const;

export function getQuestDefinition(id: string): QuestDefinition | undefined {
  return (
    DAILY_QUEST_POOL.find((q) => q.id === id) ??
    WEEKLY_QUEST_DEFS.find((q) => q.id === id)
  );
}
