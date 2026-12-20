import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildMemberProgressFields,
  CHEER_STICKERS,
  CreateSquadInputSchema,
  generateSquadCode,
  JoinSquadCodeSchema,
  MAX_COMMENT_LENGTH,
  normalizeSquadCode,
  PRAISE_PRESETS,
  sanitizeFriendlyText,
  SQUAD_CODE_REGEX,
} from '@/features/squad/squadTypes';
import { createDefaultProgress } from '@/lib/schema';

describe('Step 15: Friends Study Squad (Non-toxic Social Learning)', () => {
  it('generates valid 6-char uppercase alphanumeric invite codes without ambiguous letters', () => {
    for (let i = 0; i < 30; i += 1) {
      const code = generateSquadCode();
      expect(code).toMatch(SQUAD_CODE_REGEX);
      expect(code).not.toMatch(/[01OIL]/);
      expect(JoinSquadCodeSchema.safeParse(code).success).toBe(true);
    }
  });

  it('normalizes user-entered squad codes cleanly', () => {
    expect(normalizeSquadCode(' ab3-k9p ')).toBe('AB3K9P');
    expect(normalizeSquadCode('xyz12345')).toBe('XYZ123');
    expect(JoinSquadCodeSchema.safeParse('abc').success).toBe(false);
  });

  it('validates squad creation names and blocks PII / unkind words in comments', () => {
    expect(
      CreateSquadInputSchema.safeParse({ name: '5학년 파이 탐험대', emoji: '🚀' }).success,
    ).toBe(true);
    expect(
      CreateSquadInputSchema.safeParse({ name: 'a', emoji: '🚀' }).success,
    ).toBe(false);

    const piiCheck = sanitizeFriendlyText(
      '잘했어! 내 번호는 010-1234-5678이고 test@example.com이야',
      MAX_COMMENT_LENGTH,
    );
    expect(piiCheck.hadPii).toBe(true);
    expect(piiCheck.hadUnkind).toBe(false);
    expect(piiCheck.text).not.toContain('010-1234-5678');
    expect(piiCheck.text).not.toContain('test@example.com');

    const unkindKo = sanitizeFriendlyText('너 정말 바보 같다', MAX_COMMENT_LENGTH);
    expect(unkindKo.hadUnkind).toBe(true);

    const unkindEn = sanitizeFriendlyText('you are a loser', MAX_COMMENT_LENGTH);
    expect(unkindEn.hadUnkind).toBe(true);

    const warmPraise = sanitizeFriendlyText('오늘도 끝까지 해냈구나 정말 멋져!', MAX_COMMENT_LENGTH);
    expect(warmPraise.hadPii).toBe(false);
    expect(warmPraise.hadUnkind).toBe(false);
    expect(warmPraise.text).toBe('오늘도 끝까지 해냈구나 정말 멋져!');
  });

  it('builds bounded, zero-PII member learning snapshots matching Firestore schema limits', () => {
    const now = new Date('2026-05-14T10:00:00Z');
    const progress = createDefaultProgress(now);
    progress.currentDay = 35;
    progress.totalStars = 42;
    progress.streak.count = 5;
    progress.badges = ['badge-1', 'badge-2'];
    progress.game.wallet.level = 4;
    progress.completed = {
      d001: { stars: 3, hintsUsed: 0, completedAt: '2026-05-12T08:00:00Z', durationSec: 300 },
      d002: { stars: 3, hintsUsed: 0, completedAt: '2026-05-13T08:00:00Z', durationSec: 280 },
      d003: { stars: 2, hintsUsed: 1, completedAt: '2026-05-14T09:00:00Z', durationSec: 320 },
    };

    const snapshot = buildMemberProgressFields(
      { nickname: '하준탐험', avatarColor: 'sky', createdAt: now.toISOString() },
      progress,
      { now },
    );

    expect(snapshot.nickname).toBe('하준탐험');
    expect(snapshot.avatarColor).toBe('sky');
    expect(snapshot.currentDay).toBe(35);
    expect(snapshot.currentChapter).toBe(2);
    expect(snapshot.currentTopic).toContain('Ch.2');
    expect(snapshot.currentTopic.length).toBeLessThanOrEqual(60);
    expect(snapshot.completedCount).toBe(3);
    expect(snapshot.weeklyDaysCount).toBe(3);
    expect(snapshot.streakCount).toBe(5);
    expect(snapshot.islandLevel).toBe(4);
    expect(snapshot.badgeCount).toBe(2);
    expect(snapshot.recentHighlight.length).toBeLessThanOrEqual(80);
  });

  it('provides 4 reaction cheer stickers and warm 1-tap praise presets within 120 chars', () => {
    expect(CHEER_STICKERS).toHaveLength(4);
    expect(PRAISE_PRESETS.length).toBeGreaterThanOrEqual(4);
    for (const preset of PRAISE_PRESETS) {
      expect(preset.text.length).toBeLessThanOrEqual(MAX_COMMENT_LENGTH);
      expect(sanitizeFriendlyText(preset.text, MAX_COMMENT_LENGTH).hadUnkind).toBe(false);
    }
  });

  it('keeps Firestore security rules hardened for squads (default-deny, no list scraping, member gate, atomic cheers)', () => {
    const rules = readFileSync(resolve(process.cwd(), 'firestore.rules'), 'utf8');
    // Global default-deny
    expect(rules).toContain('match /{document=**}');
    expect(rules).toContain('allow read, write: if false;');
    // Existing collections preserved
    expect(rules).toContain('match /users/{uid}');
    expect(rules).toContain('match /parentShares/{shareCode}');
    // Friends squad collections & anti-scraping
    expect(rules).toContain('match /squads/{squadCode}');
    expect(rules).toContain('match /squadMemberships/{squadCode}');
    expect(rules).toContain('function isSquadMember(squadCode)');
    expect(rules).toContain('function isValidSquadCode(code)');
    // Atomic cheer counter guard
    expect(rules).toContain('posts/$(postId)/cheers/$(request.auth.uid)');
    // Comments immutable after creation
    expect(rules).toContain('match /comments/{commentId}');
    expect(rules).toContain('allow update: if false;');
  });
});
