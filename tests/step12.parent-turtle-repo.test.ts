import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildParentSummary,
  formatDurationKo,
  generateParentCode,
  isValidParentCodeFormat,
} from '@/features/parent/parentSummary';
import { MINITURTLE_PYTHON_SOURCE } from '@/features/runner/miniturtleSource';
import type { TurtleCommand, TurtleState } from '@/features/runner/types';
import { createDefaultProgress, ProgressSchema } from '@/lib/schema';
import { hasMeaningfulProgress, mergeProgress } from '@/repo';

interface PyTurtleTestOutput {
  commands: TurtleCommand[];
  state: TurtleState | null;
  stdout: string;
}

function runMiniTurtleInPython3(userCode: string): PyTurtleTestOutput {
  const script = `
import io, json, math as _mod_math, sys, types as _types
${MINITURTLE_PYTHON_SOURCE}
sys.modules["minituttle"] = _mod_minituttle
sys.modules["miniturtle"] = _mod_miniturtle
_mt_engine.reset_state()
buf = io.StringIO()
old = sys.stdout
sys.stdout = buf
try:
    exec(${JSON.stringify(userCode)}, {"__name__": "__main__"})
finally:
    sys.stdout = old
print(json.dumps({
    "commands": _mt_engine.commands,
    "state": _mt_engine.snapshot_state(),
    "stdout": buf.getvalue(),
}))
`;

  const raw = execFileSync('python3', ['-c', script], {
    encoding: 'utf-8',
    timeout: 5000,
  });
  return JSON.parse(raw) as PyTurtleTestOutput;
}

describe('Step 12: Mini Turtle (minituttle / miniturtle)', () => {
  it('draws a square with forward/right and fills with begin_fill/end_fill via minituttle', () => {
    const res = runMiniTurtleInPython3(`
import minituttle as t
t.color("파랑")
t.begin_fill()
for _ in range(4):
    t.forward(80)
    t.right(90)
t.end_fill()
`);

    const lineCmds = res.commands.filter((c) => c.type === 'line');
    const fillCmds = res.commands.filter((c) => c.type === 'fill');

    expect(lineCmds).toHaveLength(4);
    expect(fillCmds).toHaveLength(1);
    expect(lineCmds[0].type === 'line' && lineCmds[0].color).toBe('#3B82F6');
    expect(res.state).not.toBeNull();
    expect(Math.abs(res.state!.x)).toBeLessThan(0.01);
    expect(Math.abs(res.state!.y)).toBeLessThan(0.01);
  });

  it('supports miniturtle alias, penup/pendown, goto, backward, left, and circle', () => {
    const res = runMiniTurtleInPython3(`
import miniturtle as t
t.penup()
t.goto(30, 40)
t.pendown()
t.color("#22C55E")
t.circle(25)
t.left(90)
t.backward(10)
print("ok")
`);

    expect(res.stdout.trim()).toBe('ok');
    const lineCmds = res.commands.filter((c) => c.type === 'line');
    // penup + goto should NOT emit a line from (0,0) to (30,40)
    expect(lineCmds.length).toBeGreaterThanOrEqual(20);
    const firstLine = lineCmds[0];
    expect(firstLine.type).toBe('line');
    if (firstLine.type === 'line') {
      expect(firstLine.x1).toBe(30);
      expect(firstLine.y1).toBe(40);
      expect(firstLine.color).toBe('#22C55E');
    }
    expect(res.state?.penDown).toBe(true);
    expect(res.state?.heading).toBe(90);
  });

  it('caps runaway turtle drawing loops at 5000 commands safely', () => {
    const res = runMiniTurtleInPython3(`
import minituttle as t
for _ in range(7000):
    t.forward(1)
`);
    expect(res.commands.length).toBe(5000);
  });
});

describe('Step 12: Parent Summary & 6-Digit Share Code (SCR-08)', () => {
  it('generates valid 6-digit numeric parent codes', () => {
    for (let i = 0; i < 20; i += 1) {
      const code = generateParentCode();
      expect(isValidParentCodeFormat(code)).toBe(true);
    }
    expect(isValidParentCodeFormat('12345')).toBe(false);
    expect(isValidParentCodeFormat('12a456')).toBe(false);
  });

  it('builds zero-PII parent summary metrics accurately', () => {
    const now = new Date('2026-05-06T10:00:00'); // Wednesday
    const progress = createDefaultProgress(now);
    progress.currentDay = 6;
    progress.totalStars = 14;
    progress.streak.count = 3;
    progress.streak.lastDate = '2026-05-06';
    progress.settings.dailyGoalMin = 20;
    progress.badges = ['first-run', 'streak-3'];
    progress.completed = {
      'ch01-d01': { stars: 3, hintsUsed: 0, completedAt: '2026-05-04T09:00:00', durationSec: 420 },
      'ch01-d02': { stars: 3, hintsUsed: 0, completedAt: '2026-05-05T09:00:00', durationSec: 480 },
      'ch01-d03': { stars: 2, hintsUsed: 1, completedAt: '2026-05-06T09:00:00', durationSec: 600 },
      'pz-ch01-01': { stars: 3, hintsUsed: 0, completedAt: '2026-05-06T09:10:00', durationSec: 120 },
    };
    progress.gallery = [
      { lessonId: 'd7', code: 'print("hi")', savedAt: '2026-05-05T10:00:00Z' },
      { lessonId: 'd42', code: 'print("age")', savedAt: '2026-05-06T10:00:00Z' },
    ];

    const summary = buildParentSummary(progress, now);
    expect(summary.completedCount).toBe(3); // excludes standalone pz- puzzle
    expect(summary.avgDurationSec).toBe(500);
    expect(summary.dailyGoalMin).toBe(20);
    expect(summary.weeklyDaysCount).toBe(3);
    expect(summary.weeklyAttendance).toEqual([true, true, true, false, false, false, false]);
    expect(summary.chapters[0].completed).toBe(3);
    expect(summary.chapters[0].total).toBe(28);
    expect(summary.recentGallery[0].lessonId).toBe('d42');
    expect(formatDurationKo(500)).toBe('약 8분 20초');
  });
});

describe('Step 12: Schema Backwards Compatibility & Local→Cloud Merge', () => {
  it('defaults dailyGoalMin to 10 when parsing legacy Progress without it', () => {
    const legacy = createDefaultProgress();
    const raw = JSON.parse(JSON.stringify(legacy)) as Record<string, unknown>;
    const settings = raw.settings as Record<string, unknown>;
    delete settings.dailyGoalMin;

    const parsed = ProgressSchema.parse(raw);
    expect(parsed.settings.dailyGoalMin).toBe(10);
  });

  it('merges local and cloud progress non-destructively', () => {
    const local = createDefaultProgress();
    local.currentDay = 5;
    local.completed['ch01-d01'] = {
      stars: 2,
      hintsUsed: 1,
      completedAt: '2026-05-01T10:00:00Z',
      durationSec: 300,
    };
    local.completed['ch01-d02'] = {
      stars: 3,
      hintsUsed: 0,
      completedAt: '2026-05-02T10:00:00Z',
      durationSec: 350,
    };
    local.badges = ['first-run'];
    local.game.wallet.coins = 120;

    const cloud = createDefaultProgress();
    cloud.currentDay = 4;
    cloud.completed['ch01-d01'] = {
      stars: 3,
      hintsUsed: 0,
      completedAt: '2026-05-01T11:00:00Z',
      durationSec: 280,
    };
    cloud.completed['ch01-d03'] = {
      stars: 3,
      hintsUsed: 0,
      completedAt: '2026-05-03T10:00:00Z',
      durationSec: 400,
    };
    cloud.badges = ['streak-3'];
    cloud.game.wallet.coins = 90;

    expect(hasMeaningfulProgress(local)).toBe(true);
    const merged = mergeProgress(local, cloud);
    expect(merged.currentDay).toBe(5);
    expect(Object.keys(merged.completed).sort()).toEqual([
      'ch01-d01',
      'ch01-d02',
      'ch01-d03',
    ]);
    expect(merged.completed['ch01-d01'].stars).toBe(3);
    expect(merged.totalStars).toBe(9);
    expect(merged.badges.sort()).toEqual(['first-run', 'streak-3']);
    expect(merged.game.wallet.coins).toBe(120);
  });

  it('has hardened firestore.rules matching firebase-blueprint.json collections', () => {
    const rules = readFileSync(resolve(process.cwd(), 'firestore.rules'), 'utf-8');
    const blueprint = JSON.parse(
      readFileSync(resolve(process.cwd(), 'firebase-blueprint.json'), 'utf-8'),
    ) as { firestore: Record<string, unknown> };

    expect(blueprint.firestore).toHaveProperty('/users/{uid}');
    expect(blueprint.firestore).toHaveProperty('/parentShares/{shareCode}');
    expect(rules).toContain('match /{document=**}');
    expect(rules).toContain('match /users/{uid}');
    expect(rules).toContain('match /parentShares/{shareCode}');
    expect(rules).toContain('request.auth.token.email_verified == true');
    expect(rules).toContain('allow list: if false;');
  });
});
