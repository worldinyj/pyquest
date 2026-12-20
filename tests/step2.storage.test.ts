import { afterEach, describe, expect, it, vi } from 'vitest';
import { chapter01Lessons } from '@/data/curriculum/chapter-01';
import {
  clearCurriculumCache,
  getChapterNumberForDay,
  loadChapter,
  loadLessonByDay,
} from '@/data/curriculum';
import { useLessonSession } from '@/features/lesson/useLessonSession';
import {
  createDefaultProgress,
  LessonSchema,
  ProgressSchema,
  UserProfileSchema,
} from '@/lib/schema';
import {
  LocalStorageRepo,
  PROFILE_KEY,
  PROGRESS_KEY,
} from '@/repo/LocalStorageRepo';

function createMockStorage() {
  const store = new Map<string, string>();
  return {
    store,
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  };
}

describe('Step 2: Schema & Sample Curriculum (Day 1~3)', () => {
  afterEach(() => {
    clearCurriculumCache();
    vi.useRealTimers();
  });

  it('validates Chapter 1 lessons against LessonSchema', () => {
    expect(chapter01Lessons.length).toBeGreaterThanOrEqual(3);
    for (const lesson of chapter01Lessons) {
      const parsed = LessonSchema.parse(lesson);
      expect(parsed.chapter).toBe(1);
      expect(parsed.practice.starterCode).not.toBe(parsed.practice.solution);
      expect(parsed.practice.hints).toHaveLength(3);
    }
  });

  it('rejects a lesson whose check missionId does not match practice missions', () => {
    const broken = structuredClone(chapter01Lessons[0]);
    broken.practice.checks[0].missionId = 'non-existent';
    expect(() => LessonSchema.parse(broken)).toThrow();
  });

  it('lazy loads chapter 1 and resolves Day 1~3 lessons', async () => {
    expect(getChapterNumberForDay(1)).toBe(1);
    expect(getChapterNumberForDay(29)).toBe(2);
    expect(getChapterNumberForDay(365)).toBe(12);

    const ch1 = await loadChapter(1);
    expect(ch1.map((l) => l.day)).toEqual(expect.arrayContaining([1, 2, 3]));

    const day2 = await loadLessonByDay(2);
    expect(day2?.id).toBe('d002');

    const missing = await loadLessonByDay(999);
    expect(missing).toBeNull();
  });
});

describe('Step 2: LocalStorageRepo', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('persists profile and debounced progress under pyquest:v1: keys across reload', async () => {
    vi.useFakeTimers();
    const storage = createMockStorage();
    const repo = new LocalStorageRepo({ storage, debounceMs: 500 });

    const profile = UserProfileSchema.parse({
      nickname: '하준',
      avatarColor: 'mint',
      createdAt: '2026-12-19T12:00:00.000Z',
    });
    await repo.saveProfile(profile);
    expect(storage.store.has(PROFILE_KEY)).toBe(true);

    const progress = createDefaultProgress();
    progress.currentDay = 2;
    progress.totalStars = 3;
    progress.drafts['d002'] = 'print("hi")';

    const savePromise = repo.saveProgress(progress);
    // Not written immediately because of 500ms debounce
    expect(storage.store.has(PROGRESS_KEY)).toBe(false);

    vi.advanceTimersByTime(500);
    await savePromise;
    expect(storage.store.has(PROGRESS_KEY)).toBe(true);

    // Simulate reload with a fresh repo reading the same storage
    const reloadedRepo = new LocalStorageRepo({ storage, debounceMs: 500 });
    const loadedProfile = await reloadedRepo.loadProfile();
    const loadedProgress = await reloadedRepo.loadProgress();

    expect(loadedProfile).toEqual(profile);
    expect(loadedProgress.currentDay).toBe(2);
    expect(loadedProgress.totalStars).toBe(3);
    expect(loadedProgress.drafts['d002']).toBe('print("hi")');
    expect(() => ProgressSchema.parse(loadedProgress)).not.toThrow();
  });

  it('exports and imports all data as validated JSON', async () => {
    const storageA = createMockStorage();
    const repoA = new LocalStorageRepo({ storage: storageA, debounceMs: 0 });

    await repoA.saveProfile({
      nickname: '민지',
      avatarColor: 'sky',
      createdAt: '2026-12-19T12:00:00.000Z',
    });

    const p = createDefaultProgress();
    p.currentDay = 4;
    p.game.wallet.coins = 55;
    await repoA.saveProgress(p);

    const exported = await repoA.exportAll();

    const storageB = createMockStorage();
    const repoB = new LocalStorageRepo({ storage: storageB, debounceMs: 0 });
    await repoB.importAll(exported);

    const importedProfile = await repoB.loadProfile();
    const importedProgress = await repoB.loadProgress();
    expect(importedProfile?.nickname).toBe('민지');
    expect(importedProgress.currentDay).toBe(4);
    expect(importedProgress.game.wallet.coins).toBe(55);
  });
});

describe('Step 2: useLessonSession store', () => {
  it('manages ephemeral lesson code, hints, and reset state', () => {
    const session = useLessonSession.getState();
    session.startSession('d001', 'print("____")');
    expect(useLessonSession.getState().lessonId).toBe('d001');
    expect(useLessonSession.getState().code).toBe('print("____")');

    useLessonSession.getState().setCode('print("안녕, 파이!")');
    useLessonSession.getState().useHint();
    useLessonSession.getState().useHint();
    expect(useLessonSession.getState().hintsUsed).toBe(2);

    useLessonSession.getState().resetSession('print("____")');
    expect(useLessonSession.getState().code).toBe('print("____")');
    expect(useLessonSession.getState().status).toBe('idle');

    useLessonSession.getState().clearSession();
    expect(useLessonSession.getState().lessonId).toBeNull();
  });
});
