import type { Lesson } from '@/lib/schema';
import { ch2Week05Lessons } from './ch2/week-05';
import { ch2Week06Lessons } from './ch2/week-06';
import { ch2Week07Lessons } from './ch2/week-07';
import { ch2Week08Lessons } from './ch2/week-08';

/**
 * Chapter 2: 변수와 자료형 (Day 29~56, W5~W8, 보스: Day 56 자기소개 챗봇)
 */
export const chapter02Lessons: Lesson[] = [
  ...ch2Week05Lessons,
  ...ch2Week06Lessons,
  ...ch2Week07Lessons,
  ...ch2Week08Lessons,
];
