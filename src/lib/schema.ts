import { z } from 'zod';
import { getLocalDateKey, getLocalWeekKey } from '@/lib/date';

/* ==========================================================================
   02_TRD §4.1~4.6 Zod Schemas
   ========================================================================== */

export const ChestTierSchema = z.enum(['daily', 'weekly', 'chapter', 'welcome']);
export type ChestTier = z.infer<typeof ChestTierSchema>;

export const LessonTypeSchema = z.enum([
  'learn',
  'review',
  'puzzle',
  'project',
  'graduation',
]);
export type LessonType = z.infer<typeof LessonTypeSchema>;

/* §4.2 Check */
export const CheckSchema = z.discriminatedUnion('type', [
  z.object({
    missionId: z.string().min(1),
    type: z.literal('stdoutEquals'),
    expected: z.string(),
    trim: z.boolean().optional(),
  }),
  z.object({
    missionId: z.string().min(1),
    type: z.literal('stdoutIncludes'),
    text: z.string(),
  }),
  z.object({
    missionId: z.string().min(1),
    type: z.literal('stdoutRegex'),
    pattern: z.string().min(1),
  }),
  z.object({
    missionId: z.string().min(1),
    type: z.literal('codeIncludes'),
    pattern: z.string().min(1),
    message: z.string().optional(),
  }),
  z.object({
    missionId: z.string().min(1),
    type: z.literal('pyAssert'),
    code: z.string().min(1),
  }),
]);
export type Check = z.infer<typeof CheckSchema>;

/* §4.1 Lesson */
export const ExplainBlockSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('text'),
    body: z.string().min(1),
  }),
  z.object({
    kind: z.literal('analogy'),
    emoji: z.string().min(1),
    body: z.string().min(1),
  }),
  z.object({
    kind: z.literal('tip'),
    body: z.string().min(1),
  }),
]);
export type ExplainBlock = z.infer<typeof ExplainBlockSchema>;

export const PuzzleBlockKindSchema = z.enum([
  'print',
  'var',
  'if',
  'loop',
  'func',
  'other',
]);
export type PuzzleBlockKind = z.infer<typeof PuzzleBlockKindSchema>;

export const LessonPuzzleSchema = z.object({
  goal: z.string().min(1),
  blocks: z
    .array(
      z.object({
        id: z.string().min(1),
        code: z.string().min(1),
        indent: z.number().int().min(0),
        kind: PuzzleBlockKindSchema,
      }),
    )
    .min(1),
  solutionOrder: z.array(z.string().min(1)).min(1),
  altOrders: z.array(z.array(z.string().min(1)).min(1)).optional(),
  distractors: z.array(z.string().min(1)).optional(),
  expectedOutput: z.string(),
});
export type LessonPuzzle = z.infer<typeof LessonPuzzleSchema>;

export const LessonProjectSchema = z.object({
  level: z.enum(['remix', 'extend', 'create']),
  baseCode: z.string().min(1),
  remixSlots: z
    .array(
      z.object({
        line: z.number().int().min(1),
        label: z.string().min(1),
        options: z.array(z.string().min(1)).optional(),
      }),
    )
    .min(1),
  showcase: z.object({
    kind: z.enum(['text', 'canvas']),
    title: z.string().min(1),
  }),
  isBoss: z.boolean().optional(),
});
export type LessonProject = z.infer<typeof LessonProjectSchema>;

export const LessonSchema = z
  .object({
    id: z.string().min(1),
    day: z.number().int().min(1).max(365),
    chapter: z.number().int().min(1).max(12),
    week: z.number().int().min(1).max(52),
    type: LessonTypeSchema,
    title: z.string().min(1),
    goal: z.string().min(1),
    explain: z.object({
      blocks: z.array(ExplainBlockSchema).min(1),
    }),
    example: z.object({
      code: z.string(),
      expectedOutput: z.string(),
      notes: z
        .array(
          z.object({
            line: z.number().int().min(1),
            text: z.string().min(1),
          }),
        )
        .optional(),
    }),
    practice: z.object({
      instruction: z.string().min(1),
      starterCode: z.string(),
      missions: z
        .array(
          z.object({
            id: z.string().min(1),
            label: z.string().min(1),
          }),
        )
        .min(1),
      checks: z.array(CheckSchema),
      hints: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]),
      solution: z.string(),
      stdinSample: z.array(z.string()).optional(),
    }),
    reward: z
      .object({
        badgeId: z.string().min(1).optional(),
        chestTier: ChestTierSchema.optional(),
      })
      .optional(),
    puzzle: LessonPuzzleSchema.optional(),
    project: LessonProjectSchema.optional(),
  })
  .superRefine((lesson, ctx) => {
    const missionIds = new Set(lesson.practice.missions.map((m) => m.id));
    lesson.practice.checks.forEach((check, idx) => {
      if (!missionIds.has(check.missionId)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['practice', 'checks', idx, 'missionId'],
          message: `missionId "${check.missionId}" does not match any practice mission`,
        });
      }
    });
  });
export type Lesson = z.infer<typeof LessonSchema>;

/* §4.3 UserProfile */
export const UserProfileSchema = z.object({
  nickname: z.string().min(2).max(8),
  avatarColor: z.string().min(1),
  createdAt: z.string().min(1),
});
export type UserProfile = z.infer<typeof UserProfileSchema>;

/* §4.6 GameState */
export const QuestStateSchema = z.object({
  id: z.string().min(1),
  progress: z.number().int().min(0),
  goal: z.number().int().min(1),
  claimed: z.boolean(),
});
export type QuestState = z.infer<typeof QuestStateSchema>;

export const GameStateSchema = z.object({
  wallet: z.object({
    coins: z.number().int().min(0),
    gems: z.number().int().min(0),
    xp: z.number().int().min(0),
    level: z.number().int().min(1),
    petSnacks: z.number().int().min(0),
  }),
  inventory: z.record(z.string(), z.number().int().min(0)),
  island: z.object({
    name: z.string().min(1),
    slots: z.record(z.string(), z.string().nullable()),
    unlockedSlots: z.number().int().min(1),
    theme: z.string().min(1),
  }),
  pets: z.record(
    z.string(),
    z.object({
      hearts: z.number().int().min(0).max(5),
      placed: z.boolean(),
      hatchedAt: z.string(),
    }),
  ),
  eggs: z.number().int().min(0),
  chests: z.array(
    z.object({
      id: z.string().min(1),
      tier: ChestTierSchema,
      earnedAt: z.string(),
    }),
  ),
  chestPity: z.object({
    eggMiss: z.number().int().min(0),
    rareMiss: z.number().int().min(0),
  }),
  quests: z.object({
    date: z.string(),
    daily: z.array(QuestStateSchema),
    weekKey: z.string(),
    weekly: z.array(QuestStateSchema),
  }),
  calendar: z.object({
    claimed: z.number().int().min(0).max(7),
    lastClaimDate: z.string(),
  }),
  regions: z.array(z.string()),
  dailyLedger: z.object({
    date: z.string(),
    lessonsCompleted: z.number().int().min(0),
    chestsEarned: z.number().int().min(0),
  }),
  seed: z.number().int(),
});
export type GameState = z.infer<typeof GameStateSchema>;

/* §4.3 Progress */
export const CompletedLessonSchema = z.object({
  stars: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  hintsUsed: z.number().int().min(0),
  completedAt: z.string(),
  durationSec: z.number().min(0),
});
export type CompletedLesson = z.infer<typeof CompletedLessonSchema>;

export const ParentLinkSchema = z.object({
  code: z.string().regex(/^[0-9]{6}$/),
  enabled: z.boolean(),
});
export type ParentLink = z.infer<typeof ParentLinkSchema>;

export const ProgressSchema = z.object({
  currentDay: z.number().int().min(1).max(366),
  completed: z.record(z.string(), CompletedLessonSchema),
  drafts: z.record(z.string(), z.string()),
  streak: z.object({
    count: z.number().int().min(0),
    lastDate: z.string(),
    shieldUsedWeek: z.string().optional(),
  }),
  totalStars: z.number().int().min(0),
  badges: z.array(z.string()),
  gallery: z.array(
    z.object({
      lessonId: z.string().min(1),
      code: z.string(),
      savedAt: z.string(),
    }),
  ),
  settings: z.object({
    fontScale: z.union([z.literal(0), z.literal(1), z.literal(2)]),
    theme: z.enum(['light', 'dark']),
    sound: z.boolean(),
    dailyGoalMin: z.union([z.literal(10), z.literal(20)]).default(10),
  }),
  game: GameStateSchema,
  parentLink: ParentLinkSchema.optional(),
});
export type Progress = z.infer<typeof ProgressSchema>;

export const ExportBundleSchema = z.object({
  version: z.literal(1),
  exportedAt: z.string(),
  profile: UserProfileSchema.nullable(),
  progress: ProgressSchema,
});
export type ExportBundle = z.infer<typeof ExportBundleSchema>;

export function createDefaultGameState(now: Date = new Date()): GameState {
  const today = getLocalDateKey(now);
  const weekKey = getLocalWeekKey(now);
  return {
    wallet: {
      coins: 0,
      gems: 0,
      xp: 0,
      level: 1,
      petSnacks: 0,
    },
    inventory: {},
    island: {
      name: '파이 섬',
      slots: {},
      unlockedSlots: 6,
      theme: 'region-01',
    },
    pets: {},
    eggs: 0,
    chests: [],
    chestPity: {
      eggMiss: 0,
      rareMiss: 0,
    },
    quests: {
      date: today,
      daily: [],
      weekKey,
      weekly: [],
    },
    calendar: {
      claimed: 0,
      lastClaimDate: '',
    },
    regions: ['region-01'],
    dailyLedger: {
      date: today,
      lessonsCompleted: 0,
      chestsEarned: 0,
    },
    seed: Math.floor(now.getTime() % 2147483647) || 123456,
  };
}

export function createDefaultProgress(now: Date = new Date()): Progress {
  return {
    currentDay: 1,
    completed: {},
    drafts: {},
    streak: {
      count: 0,
      lastDate: '',
    },
    totalStars: 0,
    badges: [],
    gallery: [],
    settings: {
      fontScale: 1,
      theme: 'light',
      sound: true,
      dailyGoalMin: 10,
    },
    game: createDefaultGameState(now),
  };
}
