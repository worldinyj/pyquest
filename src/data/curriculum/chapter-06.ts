import type { Lesson } from '@/lib/schema';
import { ch6Week22Lessons } from './ch6/week-22';
import { ch6Week23Lessons } from './ch6/week-23';
import { ch6Week24Lessons } from './ch6/week-24';
import { ch6Week25Lessons } from './ch6/week-25';

/**
 * Chapter 6: 딕셔너리·튜플·집합 (Day 148~175, W22~W25, 보스: Day 175 파이 몬스터 도감 검색기)
 */
export const chapter06Lessons: Lesson[] = [
  ...ch6Week22Lessons,
  ...ch6Week23Lessons,
  ...ch6Week24Lessons,
  ...ch6Week25Lessons,
];
