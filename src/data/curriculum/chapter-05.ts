import type { Lesson } from '@/lib/schema';
import { ch5Week18Lessons } from './ch5/week-18';
import { ch5Week19Lessons } from './ch5/week-19';
import { ch5Week20Lessons } from './ch5/week-20';
import { ch5Week21Lessons } from './ch5/week-21';

/**
 * Chapter 5: 리스트 (Day 120~147, W18~W21, 보스: Day 147 나만의 할 일 매니저)
 */
export const chapter05Lessons: Lesson[] = [
  ...ch5Week18Lessons,
  ...ch5Week19Lessons,
  ...ch5Week20Lessons,
  ...ch5Week21Lessons,
];
