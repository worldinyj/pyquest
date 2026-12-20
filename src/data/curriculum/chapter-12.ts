import type { Lesson } from '@/lib/schema';
import { week47Lessons } from './ch12/week-47';
import { week48Lessons } from './ch12/week-48';
import { week49Lessons } from './ch12/week-49';
import { week50Lessons } from './ch12/week-50';
import { week51Lessons } from './ch12/week-51';
import { week52Lessons } from './ch12/week-52';
import { graduationDay365Lesson } from './graduation';

export const chapter12Lessons: Lesson[] = [
  ...week47Lessons,
  ...week48Lessons,
  ...week49Lessons,
  ...week50Lessons,
  ...week51Lessons,
  ...week52Lessons,
  graduationDay365Lesson,
];
