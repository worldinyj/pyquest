import type { Lesson } from '@/lib/schema';
import { week35Lessons } from './ch9/week-35';
import { week36Lessons } from './ch9/week-36';
import { week37Lessons } from './ch9/week-37';
import { week38Lessons } from './ch9/week-38';

export const chapter09Lessons: Lesson[] = [
  ...week35Lessons,
  ...week36Lessons,
  ...week37Lessons,
  ...week38Lessons,
];
