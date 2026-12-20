import type { Lesson } from '@/lib/schema';
import { ch3Week09Lessons } from './ch3/week-09';
import { ch3Week10Lessons } from './ch3/week-10';
import { ch3Week11Lessons } from './ch3/week-11';
import { ch3Week12Lessons } from './ch3/week-12';

/**
 * Chapter 3: 계산과 비교 · 조건문 (Day 57~84, W9~W12, 보스: Day 84 모험 선택 이야기 게임)
 */
export const chapter03Lessons: Lesson[] = [
  ...ch3Week09Lessons,
  ...ch3Week10Lessons,
  ...ch3Week11Lessons,
  ...ch3Week12Lessons,
];
