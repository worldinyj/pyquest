import type { Lesson } from '@/lib/schema';
import { ch1Week01Lessons } from './ch1/week-01';
import { ch1Week02Lessons } from './ch1/week-02';
import { ch1Week03Lessons } from './ch1/week-03';
import { ch1Week04Lessons } from './ch1/week-04';

/**
 * Chapter 1: 파이썬과 친구되기 (Day 1~28, W1~W4, 보스: Day 28 나만의 명함)
 */
export const chapter01Lessons: Lesson[] = [
  ...ch1Week01Lessons,
  ...ch1Week02Lessons,
  ...ch1Week03Lessons,
  ...ch1Week04Lessons,
];
