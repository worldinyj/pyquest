import type { Lesson } from '@/lib/schema';
import { week39Lessons } from './ch10/week-39';
import { week40Lessons } from './ch10/week-40';
import { week41Lessons } from './ch10/week-41';
import { week42Lessons } from './ch10/week-42';

export const chapter10Lessons: Lesson[] = [
  ...week39Lessons,
  ...week40Lessons,
  ...week41Lessons,
  ...week42Lessons,
];
