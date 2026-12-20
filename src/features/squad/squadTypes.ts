import { z } from 'zod';
import { CHAPTER_META, getChapterNumberForDay } from '@/data/curriculum';
import { getLocalWeekKey } from '@/lib/date';
import { maskPii } from '@/lib/piiMask';
import type { Progress, UserProfile } from '@/lib/schema';

export const SQUAD_CODE_REGEX = /^[A-Z0-9]{6}$/;
export const MAX_SQUAD_MEMBERS = 20;
export const MAX_SQUAD_NAME_LENGTH = 20;
export const MIN_SQUAD_NAME_LENGTH = 2;
export const MAX_COMMENT_LENGTH = 120;
export const MAX_POST_TITLE_LENGTH = 80;
export const MAX_POST_BODY_LENGTH = 140;

export const SQUAD_EMOJIS = ['🚀', '🌟', '🐢', '🏕️', '🧩', '🌈', '🔥', '🦊'] as const;

export type CheerStickerId = 'like' | 'fire' | 'clap' | 'star';
export type SquadPostKind = 'lesson' | 'project' | 'streak' | 'cheer' | 'welcome';
export type SquadRole = 'host' | 'member';

export interface CheerStickerMeta {
  id: CheerStickerId;
  emoji: string;
  label: string;
}

export const CHEER_STICKERS: readonly CheerStickerMeta[] = [
  { id: 'like', emoji: '❤️', label: '좋아요' },
  { id: 'fire', emoji: '🔥', label: '파이팅' },
  { id: 'clap', emoji: '👏', label: '최고야' },
  { id: 'star', emoji: '⭐', label: '반짝반짝' },
] as const;

export interface PraisePreset {
  id: string;
  text: string;
}

export const PRAISE_PRESETS: readonly PraisePreset[] = [
  { id: 'praise-fire', text: '대단해! 나도 열심히 할게 🔥' },
  { id: 'praise-clap', text: '멋진 코드야! 진짜 잘했다 👏' },
  { id: 'praise-spark', text: '오늘도 파이팅! 끝까지 가보자 ✨' },
  { id: 'praise-star', text: '꾸준히 하는 모습이 최고야 🌟' },
  { id: 'praise-rocket', text: '와 벌써 여기까지 왔어? 멋져! 🚀' },
  { id: 'praise-turtle', text: '우리 같이 365일 완주하자! 🐢' },
] as const;

export interface UserSquadMembership {
  uid: string;
  squadCode: string;
  squadName: string;
  emoji: string;
  role: SquadRole;
  joinedAtMs: number;
}

export interface SquadInfo {
  code: string;
  name: string;
  emoji: string;
  hostUid: string;
  memberCount: number;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface SquadMember {
  uid: string;
  squadCode: string;
  nickname: string;
  avatarColor: string;
  role: SquadRole;
  currentDay: number;
  currentChapter: number;
  currentTopic: string;
  completedCount: number;
  totalStars: number;
  streakCount: number;
  weeklyDaysCount: number;
  islandLevel: number;
  badgeCount: number;
  recentHighlight: string;
  cheersReceived: number;
  joinedAtMs: number;
  updatedAtMs: number;
}

export interface SquadPost {
  id: string;
  squadCode: string;
  authorUid: string;
  authorNickname: string;
  authorAvatarColor: string;
  kind: SquadPostKind;
  day: number;
  targetNickname: string;
  title: string;
  body: string;
  cheersCount: number;
  commentsCount: number;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface SquadCheer {
  uid: string;
  nickname: string;
  sticker: CheerStickerId;
  createdAtMs: number;
}

export interface SquadComment {
  id: string;
  postId: string;
  authorUid: string;
  authorNickname: string;
  authorAvatarColor: string;
  presetId: string;
  text: string;
  createdAtMs: number;
}

export const CreateSquadInputSchema = z.object({
  name: z.string().trim().min(MIN_SQUAD_NAME_LENGTH).max(MAX_SQUAD_NAME_LENGTH),
  emoji: z.string().min(1).max(8),
});

export const JoinSquadCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(SQUAD_CODE_REGEX, '6자리 초대 코드를 정확히 입력해 주세요.');

// Non-ambiguous uppercase alphanumeric characters (excludes 0, O, 1, I, L)
const SQUAD_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export function generateSquadCode(): string {
  let code = '';
  const bytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
    for (let i = 0; i < 6; i += 1) {
      code += SQUAD_CODE_ALPHABET[bytes[i] % SQUAD_CODE_ALPHABET.length];
    }
    return code;
  }
  for (let i = 0; i < 6; i += 1) {
    code += SQUAD_CODE_ALPHABET[Math.floor(Math.random() * SQUAD_CODE_ALPHABET.length)];
  }
  return code;
}

export function normalizeSquadCode(input: string): string {
  return input.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
}

// Gentle elementary-safe unkind-word guard (Korean + English)
const UNKIND_PATTERNS: readonly RegExp[] = [
  /바보|멍청이|짜증나|꺼져|죽어|닥쳐|병신|시발|씨발|개새끼|존나|미친놈|미친년|엿먹어|꼴찌|한심/,
  /\b(stupid|idiot|shut\s*up|loser|dumb|fuck|shit|bitch|hell)\b/i,
];

export interface FriendlyTextResult {
  text: string;
  hadPii: boolean;
  hadUnkind: boolean;
}

export function sanitizeFriendlyText(raw: string, maxLength: number): FriendlyTextResult {
  const collapsed = raw.replace(/\s+/g, ' ').trim();
  const { masked, hadPii } = maskPii(collapsed);
  const hadUnkind = UNKIND_PATTERNS.some((pattern) => pattern.test(masked));
  const clamped =
    masked.length > maxLength ? masked.slice(0, maxLength).trimEnd() : masked;
  return {
    text: clamped,
    hadPii,
    hadUnkind,
  };
}

export function safeSquadNickname(profile: UserProfile | null): string {
  const raw = profile?.nickname?.trim() ?? '';
  if (raw.length >= 2 && raw.length <= 8) return raw;
  if (raw.length > 8) return raw.slice(0, 8);
  return '파이탐험가';
}

export function safeAvatarColor(profile: UserProfile | null): string {
  const raw = profile?.avatarColor?.trim() ?? '';
  if (raw.length >= 1 && raw.length <= 32) return raw;
  return 'mint';
}

export function computeWeeklyDaysCount(progress: Progress, now: Date = new Date()): number {
  const currentWeek = getLocalWeekKey(now);
  const daysSet = new Set<string>();
  for (const record of Object.values(progress.completed)) {
    if (!record.completedAt) continue;
    const date = new Date(record.completedAt);
    if (Number.isNaN(date.getTime())) continue;
    if (getLocalWeekKey(date) === currentWeek) {
      daysSet.add(
        `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
      );
    }
  }
  return Math.min(7, daysSet.size);
}

export interface MemberProgressFields {
  nickname: string;
  avatarColor: string;
  currentDay: number;
  currentChapter: number;
  currentTopic: string;
  completedCount: number;
  totalStars: number;
  streakCount: number;
  weeklyDaysCount: number;
  islandLevel: number;
  badgeCount: number;
  recentHighlight: string;
}

export function buildMemberProgressFields(
  profile: UserProfile | null,
  progress: Progress,
  options?: {
    currentLessonTitle?: string;
    recentHighlight?: string;
    now?: Date;
  },
): MemberProgressFields {
  const currentDay = Math.max(1, Math.min(366, Math.floor(progress.currentDay || 1)));
  const clampedDayForMeta = Math.min(365, currentDay);
  const currentChapter = getChapterNumberForDay(clampedDayForMeta);
  const chapterMeta =
    CHAPTER_META.find((m) => m.chapter === currentChapter) ?? CHAPTER_META[0];

  const completedCount = Math.min(400, Object.keys(progress.completed).length);
  const totalStars = Math.max(0, Math.min(5000, Math.floor(progress.totalStars || 0)));
  const streakCount = Math.max(0, Math.min(2000, Math.floor(progress.streak.count || 0)));
  const weeklyDaysCount = computeWeeklyDaysCount(progress, options?.now);
  const islandLevel = Math.max(1, Math.min(50, Math.floor(progress.game.wallet.level || 1)));
  const badgeCount = Math.min(100, progress.badges.length);

  const rawTopic = options?.currentLessonTitle
    ? `Ch.${currentChapter} · ${options.currentLessonTitle}`
    : `Ch.${currentChapter} ${chapterMeta.regionName} · ${chapterMeta.title}`;
  const currentTopic = rawTopic.slice(0, 60);

  let rawHighlight = options?.recentHighlight?.trim() ?? '';
  if (!rawHighlight) {
    if (progress.gallery.length > 0) {
      rawHighlight = `내 작품 ${progress.gallery.length}개 완성!`;
    } else if (completedCount > 0) {
      rawHighlight = `${chapterMeta.regionName}에서 ${completedCount}일째 탐험 중`;
    } else {
      rawHighlight = '첫 파이썬 모험 출발 준비 중!';
    }
  }
  const recentHighlight = rawHighlight.slice(0, 80);

  return {
    nickname: safeSquadNickname(profile),
    avatarColor: safeAvatarColor(profile),
    currentDay,
    currentChapter,
    currentTopic,
    completedCount,
    totalStars,
    streakCount,
    weeklyDaysCount,
    islandLevel,
    badgeCount,
    recentHighlight,
  };
}

export function formatRelativeTimeKo(timestampMs: number, nowMs: number = Date.now()): string {
  if (!timestampMs) return '방금 전';
  const diffSec = Math.max(0, Math.floor((nowMs - timestampMs) / 1000));
  if (diffSec < 60) return '방금 전';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}분 전`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}시간 전`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) return `${diffDay}일 전`;
  const date = new Date(timestampMs);
  return `${date.getMonth() + 1}월 ${date.getDate()}일`;
}
