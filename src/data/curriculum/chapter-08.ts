import type { Lesson } from '@/lib/schema';
import { week31Lessons } from './ch8/week-31';
import { week32Lessons } from './ch8/week-32';
import { week33Lessons } from './ch8/week-33';
import { week34Lessons } from './ch8/week-34';

export const chapter08Lessons: Lesson[] = [
  ...week31Lessons,
  ...week32Lessons,
  ...week33Lessons,
  ...week34Lessons,
];
