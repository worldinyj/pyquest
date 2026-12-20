import type { Lesson } from '@/lib/schema';
import { week43Lessons } from './ch11/week-43';
import { week44Lessons } from './ch11/week-44';
import { week45Lessons } from './ch11/week-45';
import { week46Lessons } from './ch11/week-46';

export const chapter11Lessons: Lesson[] = [
  ...week43Lessons,
  ...week44Lessons,
  ...week45Lessons,
  ...week46Lessons,
];
