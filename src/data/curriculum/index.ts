import { LessonSchema, type Lesson } from '@/lib/schema';

export interface ChapterMeta {
  chapter: number;
  title: string;
  regionName: string;
  startDay: number;
  endDay: number;
  startWeek: number;
  endWeek: number;
}

export const CHAPTER_META: readonly ChapterMeta[] = [
  { chapter: 1, title: '파이썬과 친구되기', regionName: '인사의 숲', startDay: 1, endDay: 28, startWeek: 1, endWeek: 4 },
  { chapter: 2, title: '변수와 자료형', regionName: '변수 마을', startDay: 29, endDay: 56, startWeek: 5, endWeek: 8 },
  { chapter: 3, title: '계산과 비교', regionName: '갈림길 협곡', startDay: 57, endDay: 84, startWeek: 9, endWeek: 12 },
  { chapter: 4, title: '반복의 마법', regionName: '반복 폭포', startDay: 85, endDay: 119, startWeek: 13, endWeek: 17 },
  { chapter: 5, title: '리스트', regionName: '리스트 시장', startDay: 120, endDay: 147, startWeek: 18, endWeek: 21 },
  { chapter: 6, title: '딕셔너리·튜플·집합', regionName: '사전 도서관', startDay: 148, endDay: 175, startWeek: 22, endWeek: 25 },
  { chapter: 7, title: '함수', regionName: '함수 공방', startDay: 176, endDay: 210, startWeek: 26, endWeek: 30 },
  { chapter: 8, title: '미니 터틀 그림', regionName: '거북이 화랑', startDay: 211, endDay: 238, startWeek: 31, endWeek: 34 },
  { chapter: 9, title: '문자열 심화·데이터 다루기', regionName: '글자 암호소', startDay: 239, endDay: 266, startWeek: 35, endWeek: 38 },
  { chapter: 10, title: '모듈과 게임', regionName: '게임 광장', startDay: 267, endDay: 294, startWeek: 39, endWeek: 42 },
  { chapter: 11, title: '클래스 입문·디버깅', regionName: '펫 목장', startDay: 295, endDay: 322, startWeek: 43, endWeek: 46 },
  { chapter: 12, title: '종합 프로젝트·졸업', regionName: '졸업의 성', startDay: 323, endDay: 365, startWeek: 47, endWeek: 52 },
] as const;

type ChapterLoader = () => Promise<Lesson[]>;

const CHAPTER_LOADERS: Partial<Record<number, ChapterLoader>> = {
  1: async () => {
    const mod = await import('./chapter-01');
    return mod.chapter01Lessons;
  },
  2: async () => {
    const mod = await import('./chapter-02');
    return mod.chapter02Lessons;
  },
  3: async () => {
    const mod = await import('./chapter-03');
    return mod.chapter03Lessons;
  },
  4: async () => {
    const mod = await import('./chapter-04');
    return mod.chapter04Lessons;
  },
  5: async () => {
    const mod = await import('./chapter-05');
    return mod.chapter05Lessons;
  },
  6: async () => {
    const mod = await import('./chapter-06');
    return mod.chapter06Lessons;
  },
  7: async () => {
    const mod = await import('./chapter-07');
    return mod.chapter07Lessons;
  },
  8: async () => {
    const mod = await import('./chapter-08');
    return mod.chapter08Lessons;
  },
  9: async () => {
    const mod = await import('./chapter-09');
    return mod.chapter09Lessons;
  },
  10: async () => {
    const mod = await import('./chapter-10');
    return mod.chapter10Lessons;
  },
  11: async () => {
    const mod = await import('./chapter-11');
    return mod.chapter11Lessons;
  },
  12: async () => {
    const mod = await import('./chapter-12');
    return mod.chapter12Lessons;
  },
};

const chapterCache = new Map<number, Lesson[]>();

export function getChapterNumberForDay(day: number): number {
  const found = CHAPTER_META.find(
    (meta) => day >= meta.startDay && day <= meta.endDay,
  );
  return found ? found.chapter : 1;
}

export async function loadChapter(chapter: number): Promise<Lesson[]> {
  const cached = chapterCache.get(chapter);
  if (cached) return cached;

  const loader = CHAPTER_LOADERS[chapter];
  if (!loader) return [];

  const rawLessons = await loader();
  const validated = rawLessons.map((lesson) => LessonSchema.parse(lesson));
  chapterCache.set(chapter, validated);
  return validated;
}

export async function loadLessonByDay(day: number): Promise<Lesson | null> {
  if (day < 1 || day > 365) return null;
  const chapter = getChapterNumberForDay(day);
  const lessons = await loadChapter(chapter);
  return lessons.find((lesson) => lesson.day === day) ?? null;
}

export function clearCurriculumCache(): void {
  chapterCache.clear();
}
