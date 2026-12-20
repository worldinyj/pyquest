import type { Lesson } from '@/lib/schema';
import { week26Lessons } from './ch7/week-26';
import { week27Lessons } from './ch7/week-27';
import { week28Lessons } from './ch7/week-28';
import { week29Lessons } from './ch7/week-29';
import { week30Lessons } from './ch7/week-30';

export const chapter07Lessons: Lesson[] = [
  ...week26Lessons,
  ...week27Lessons,
  ...week28Lessons,
  ...week29Lessons,
  ...week30Lessons,
];
