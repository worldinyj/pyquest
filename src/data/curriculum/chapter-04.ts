import type { Lesson } from '@/lib/schema';
import { ch4Week13Lessons } from './ch4/week-13';
import { ch4Week14Lessons } from './ch4/week-14';
import { ch4Week15Lessons } from './ch4/week-15';
import { ch4Week16Lessons } from './ch4/week-16';
import { ch4Week17Lessons } from './ch4/week-17';

/**
 * Chapter 4: 반복의 마법 (Day 85~119, W13~W17, 보스: Day 119 3라운드 숫자 퀴즈 쇼)
 */
export const chapter04Lessons: Lesson[] = [
  ...ch4Week13Lessons,
  ...ch4Week14Lessons,
  ...ch4Week15Lessons,
  ...ch4Week16Lessons,
  ...ch4Week17Lessons,
];
