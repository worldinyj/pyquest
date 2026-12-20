import { CHAPTER_META } from '@/data/curriculum';
import { getLocalDateKey } from '@/lib/date';
import type { Progress } from '@/lib/schema';

export interface ChapterProgressSummary {
  chapter: number;
  title: string;
  regionName: string;
  completed: number;
  total: number;
}

export interface GalleryPreviewItem {
  lessonId: string;
  savedAt: string;
  codePreview: string;
}

export interface ParentSummarySnapshot {
  completedCount: number;
  totalLessons: number;
  totalStars: number;
  streakCount: number;
  avgDurationSec: number;
  dailyGoalMin: 10 | 20;
  currentDay: number;
  weeklyAttendance: boolean[]; // [Mon..Sun]
  weeklyDaysCount: number;
  chapters: ChapterProgressSummary[];
  recentGallery: GalleryPreviewItem[];
  badgeCount: number;
}

export interface ParentShareRecord {
  ownerId: string;
  code: string;
  enabled: boolean;
  nickname: string;
  avatarColor: string;
  summary: ParentSummarySnapshot;
  updatedAtIso?: string;
}

/**
 * Generates a cryptographically strong (when available) 6-digit numeric parent code.
 */
export function generateParentCode(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    const num = arr[0] % 1000000;
    return String(num).padStart(6, '0');
  }
  const num = Math.floor(Math.random() * 1000000);
  return String(num).padStart(6, '0');
}

export function isValidParentCodeFormat(code: string): boolean {
  return /^[0-9]{6}$/.test(code.trim());
}

/**
 * Extracts day number from lessonId (e.g. "ch01-d05" or "d05") if applicable.
 */
function parseDayFromLessonId(lessonId: string): number | null {
  const match = lessonId.match(/d(\d{1,3})$/i);
  if (!match) return null;
  const day = Number(match[1]);
  return Number.isInteger(day) && day >= 1 && day <= 365 ? day : null;
}

/**
 * Computes Monday..Sunday date keys for the week containing `now`.
 */
function getCurrentWeekDateKeys(now: Date): string[] {
  const dayOfWeek = now.getDay(); // 0=Sun..6=Sat
  const offsetToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetToMonday);
  const keys: string[] = [];
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    keys.push(getLocalDateKey(d));
  }
  return keys;
}

/**
 * Builds a zero-PII read-only parent summary snapshot from learner progress.
 */
export function buildParentSummary(
  progress: Progress,
  now: Date = new Date(),
): ParentSummarySnapshot {
  const entries = Object.entries(progress.completed);
  const lessonEntries = entries.filter(([id]) => !id.startsWith('pz-'));
  const completedCount = lessonEntries.length;

  // Average duration across completed lessons with recorded duration
  const durations = lessonEntries
    .map(([, item]) => item.durationSec)
    .filter((sec) => Number.isFinite(sec) && sec > 0);
  const avgDurationSec =
    durations.length > 0
      ? Math.round(durations.reduce((sum, s) => sum + s, 0) / durations.length)
      : 0;

  // Weekly attendance (Mon..Sun) from completedAt dates + streak.lastDate
  const activeDates = new Set<string>();
  for (const [, item] of entries) {
    if (item.completedAt) {
      const dt = new Date(item.completedAt);
      if (!Number.isNaN(dt.getTime())) {
        activeDates.add(getLocalDateKey(dt));
      } else if (/^\d{4}-\d{2}-\d{2}/.test(item.completedAt)) {
        activeDates.add(item.completedAt.slice(0, 10));
      }
    }
  }
  if (progress.streak.lastDate) {
    activeDates.add(progress.streak.lastDate);
  }

  const weekKeys = getCurrentWeekDateKeys(now);
  const weeklyAttendance = weekKeys.map((key) => activeDates.has(key));
  const weeklyDaysCount = weeklyAttendance.filter(Boolean).length;

  // Chapter progress breakdown across all 12 chapters
  const completedDays = new Set<number>();
  for (const [lessonId] of lessonEntries) {
    const day = parseDayFromLessonId(lessonId);
    if (day !== null) {
      completedDays.add(day);
    }
  }

  const chapters: ChapterProgressSummary[] = CHAPTER_META.map((meta) => {
    let done = 0;
    for (let d = meta.startDay; d <= meta.endDay; d += 1) {
      if (completedDays.has(d)) done += 1;
    }
    return {
      chapter: meta.chapter,
      title: meta.title,
      regionName: meta.regionName,
      completed: done,
      total: meta.endDay - meta.startDay + 1,
    };
  });

  // Recent gallery works (max 6, trimmed code preview)
  const recentGallery: GalleryPreviewItem[] = [...progress.gallery]
    .sort((a, b) => b.savedAt.localeCompare(a.savedAt))
    .slice(0, 6)
    .map((work) => ({
      lessonId: work.lessonId,
      savedAt: work.savedAt,
      codePreview: work.code.slice(0, 240),
    }));

  return {
    completedCount,
    totalLessons: 365,
    totalStars: progress.totalStars,
    streakCount: progress.streak.count,
    avgDurationSec,
    dailyGoalMin: progress.settings.dailyGoalMin ?? 10,
    currentDay: progress.currentDay,
    weeklyAttendance,
    weeklyDaysCount,
    chapters,
    recentGallery,
    badgeCount: progress.badges.length,
  };
}

export function formatDurationKo(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return '기록 없음';
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  if (mins === 0) {
    return `약 ${secs}초`;
  }
  if (secs === 0) {
    return `약 ${mins}분`;
  }
  return `약 ${mins}분 ${secs}초`;
}
