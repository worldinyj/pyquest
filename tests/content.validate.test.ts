import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { loadChapter } from '@/data/curriculum';
import { PET_CATALOG } from '@/data/pets';
import { PUZZLE_LESSONS } from '@/data/puzzles';
import { SHOP_ITEMS } from '@/data/shop';
import { gradeLesson } from '@/features/grader';
import {
  applyRemixOptionToCode,
  gradeProjectRun,
} from '@/features/project/projectEngine';
import {
  assemblePuzzleCode,
  getShuffledBlockIds,
  gradePuzzleRun,
} from '@/features/puzzle/parsonsGrader';
import type { RunnerEngine, RunResult, TestRunResult } from '@/features/runner';
import { MINITURTLE_PYTHON_SOURCE } from '@/features/runner/miniturtleSource';
import { LessonSchema, type Lesson } from '@/lib/schema';

const PYTHON_HARNESS = `
import io, json, math as _mod_math, sys, traceback, types as _types
${MINITURTLE_PYTHON_SOURCE}
sys.modules["minituttle"] = _mod_minituttle
sys.modules["miniturtle"] = _mod_miniturtle
_mt_engine.reset_state()

payload = json.loads(sys.stdin.read())
mode = payload["mode"]
code = payload["code"]
stdin_queue = payload.get("stdin") or []
test_code = payload.get("testCode") or ""

idx = [0]
stdout_buf = io.StringIO()

def _safe_input(prompt=""):
    if prompt:
        stdout_buf.write(str(prompt))
    if idx[0] >= len(stdin_queue):
        raise EOFError("PYQUEST_INPUT_EMPTY")
    val = str(stdin_queue[idx[0]])
    idx[0] += 1
    return val

ns = {"__builtins__": dict(__builtins__.__dict__, input=_safe_input)}

old_out = sys.stdout
sys.stdout = stdout_buf
try:
    compiled = compile(code, "<user>", "exec")
    exec(compiled, ns)
    if mode == "run":
        result = {"ok": True, "stdout": stdout_buf.getvalue()}
    else:
        test_compiled = compile(test_code, "<test>", "exec")
        exec(test_compiled, ns)
        result = {"passed": True}
except Exception as exc:
    if mode == "run":
        result = {
            "ok": False,
            "stdout": stdout_buf.getvalue(),
            "errorType": type(exc).__name__,
            "errorMessage": str(exc),
        }
    else:
        result = {"passed": False, "message": f"{type(exc).__name__}: {exc}"}
finally:
    sys.stdout = old_out

print(json.dumps(result, ensure_ascii=False))
`;

function invokePython(payload: Record<string, unknown>): Record<string, unknown> {
  const proc = spawnSync('python3', ['-c', PYTHON_HARNESS], {
    input: JSON.stringify(payload),
    encoding: 'utf-8',
    timeout: 5000,
  });
  if (proc.error) {
    throw proc.error;
  }
  if (proc.status !== 0) {
    throw new Error(`python3 harness failed: ${proc.stderr || proc.stdout}`);
  }
  return JSON.parse(proc.stdout.trim()) as Record<string, unknown>;
}

const pythonRunner: RunnerEngine = {
  async run(code, options): Promise<RunResult> {
    const raw = invokePython({
      mode: 'run',
      code,
      stdin: options?.stdin ?? [],
    });
    if (raw.ok) {
      return {
        ok: true,
        stdout: String(raw.stdout ?? ''),
        durationMs: 1,
      };
    }
    return {
      ok: false,
      stdout: String(raw.stdout ?? ''),
      stderr: {
        type: String(raw.errorType ?? 'Error'),
        rawMessage: String(raw.errorMessage ?? ''),
        kidMessage: String(raw.errorMessage ?? '오류가 발생했어요.'),
      },
      durationMs: 1,
    };
  },
  async runTests(code, testCode, options): Promise<TestRunResult> {
    const raw = invokePython({
      mode: 'test',
      code,
      testCode,
      stdin: options?.stdin ?? [],
    });
    return {
      passed: Boolean(raw.passed),
      message: raw.message ? String(raw.message) : undefined,
    };
  },
};

function countKoreanSentences(text: string): number {
  const parts = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length;
}

describe('Content Validation Gate: Full 365-Day Curriculum (Ch1~Ch12, Day 1~365)', () => {
  it('contains all 365 contiguous lessons across Ch1~Ch12 with weekly rhythm and 13 Boss projects', async () => {
    const ch1 = await loadChapter(1);
    const ch2 = await loadChapter(2);
    const ch3 = await loadChapter(3);
    const ch4 = await loadChapter(4);
    const ch5 = await loadChapter(5);
    const ch6 = await loadChapter(6);
    const ch7 = await loadChapter(7);
    const ch8 = await loadChapter(8);
    const ch9 = await loadChapter(9);
    const ch10 = await loadChapter(10);
    const ch11 = await loadChapter(11);
    const ch12 = await loadChapter(12);

    expect(ch1).toHaveLength(28);
    expect(ch2).toHaveLength(28);
    expect(ch3).toHaveLength(28);
    expect(ch4).toHaveLength(35);
    expect(ch5).toHaveLength(28);
    expect(ch6).toHaveLength(28);
    expect(ch7).toHaveLength(35);
    expect(ch8).toHaveLength(28);
    expect(ch9).toHaveLength(28);
    expect(ch10).toHaveLength(28);
    expect(ch11).toHaveLength(28);
    expect(ch12).toHaveLength(43);

    const all = [
      ...ch1,
      ...ch2,
      ...ch3,
      ...ch4,
      ...ch5,
      ...ch6,
      ...ch7,
      ...ch8,
      ...ch9,
      ...ch10,
      ...ch11,
      ...ch12,
    ];
    const expectedDays = Array.from({ length: 365 }, (_, idx) => idx + 1);
    expect(all.map((l) => l.day)).toEqual(expectedDays);

    const ids = new Set(all.map((l) => l.id));
    expect(ids.size).toBe(365);

    for (const lesson of all) {
      const parsed = LessonSchema.parse(lesson);
      const dayInWeek = ((parsed.day - 1) % 7) + 1;
      const expectedWeek = parsed.day === 365 ? 52 : Math.ceil(parsed.day / 7);
      const expectedChapter =
        parsed.day <= 28
          ? 1
          : parsed.day <= 56
            ? 2
            : parsed.day <= 84
              ? 3
              : parsed.day <= 119
                ? 4
                : parsed.day <= 147
                  ? 5
                  : parsed.day <= 175
                    ? 6
                    : parsed.day <= 210
                      ? 7
                      : parsed.day <= 238
                        ? 8
                        : parsed.day <= 266
                          ? 9
                          : parsed.day <= 294
                            ? 10
                            : parsed.day <= 322
                              ? 11
                              : 12;
      expect(parsed.week).toBe(expectedWeek);
      expect(parsed.chapter).toBe(expectedChapter);

      if (parsed.day === 365) expect(parsed.type).toBe('graduation');
      else if (dayInWeek <= 5) expect(parsed.type).toBe('learn');
      else if (dayInWeek === 6) expect(parsed.type).toBe('review');
      else expect(parsed.type).toBe('project');

      // Appendix C: explain blocks (text <= 3 sentences, analogy, tip)
      const textBlocks = parsed.explain.blocks.filter((b) => b.kind === 'text');
      const analogyBlocks = parsed.explain.blocks.filter((b) => b.kind === 'analogy');
      const tipBlocks = parsed.explain.blocks.filter((b) => b.kind === 'tip');
      expect(textBlocks.length).toBeGreaterThanOrEqual(1);
      expect(analogyBlocks.length).toBeGreaterThanOrEqual(1);
      expect(tipBlocks.length).toBeGreaterThanOrEqual(1);
      for (const tb of textBlocks) {
        expect(
          countKoreanSentences(tb.body),
          `${parsed.id} explain text exceeded 3 sentences`,
        ).toBeLessThanOrEqual(3);
      }

      // Appendix C: example code <= 5 lines for learn/review, missions 1~3
      if (parsed.type !== 'project' && parsed.type !== 'graduation') {
        expect(
          parsed.example.code.split('\n').length,
          `${parsed.id} example exceeds 5 lines`,
        ).toBeLessThanOrEqual(5);
        expect(parsed.practice.missions.length).toBeGreaterThanOrEqual(1);
        expect(parsed.practice.missions.length).toBeLessThanOrEqual(3);
        const checkedMissions = new Set(parsed.practice.checks.map((c) => c.missionId));
        for (const m of parsed.practice.missions) {
          expect(
            checkedMissions.has(m.id),
            `${parsed.id} mission ${m.id} has no check`,
          ).toBe(true);
        }
      }
    }

    // Chapter Boss Projects (12 chapters + Day 365 Graduation = 13 Bosses)
    for (const bossDay of [28, 56, 84, 119, 147, 175, 210, 238, 266, 294, 322, 364, 365]) {
      const boss = all.find((l) => l.day === bossDay)!;
      expect(boss.project?.isBoss, `Day ${bossDay} should be Boss`).toBe(true);
    }
  });

  it('executes every Ch1~Ch12 lesson (all 365 days) with Python 3: example matches expectedOutput, starter fails, solution passes', async () => {
    const ch1 = await loadChapter(1);
    const ch2 = await loadChapter(2);
    const ch3 = await loadChapter(3);
    const ch4 = await loadChapter(4);
    const ch5 = await loadChapter(5);
    const ch6 = await loadChapter(6);
    const ch7 = await loadChapter(7);
    const ch8 = await loadChapter(8);
    const ch9 = await loadChapter(9);
    const ch10 = await loadChapter(10);
    const ch11 = await loadChapter(11);
    const ch12 = await loadChapter(12);
    const all: Lesson[] = [
      ...ch1,
      ...ch2,
      ...ch3,
      ...ch4,
      ...ch5,
      ...ch6,
      ...ch7,
      ...ch8,
      ...ch9,
      ...ch10,
      ...ch11,
      ...ch12,
    ];

    for (const lesson of all) {
      const stdin = lesson.practice.stdinSample ?? [];

      // 1) Example code executes cleanly and matches expectedOutput
      const exampleRun = await pythonRunner.run(lesson.example.code, { stdin });
      expect(
        exampleRun.ok,
        `${lesson.id} example failed: ${exampleRun.stderr?.rawMessage}`,
      ).toBe(true);
      expect(
        exampleRun.stdout.trim(),
        `${lesson.id} example output mismatch`,
      ).toBe(lesson.example.expectedOutput.trim());

      if (lesson.type === 'project' || lesson.type === 'graduation') {
        expect(lesson.project, `${lesson.id} missing project config`).toBeDefined();
        const project = lesson.project!;

        // 2a) Project baseCode runs cleanly
        const baseRun = await pythonRunner.run(project.baseCode, { stdin });
        expect(
          baseRun.ok,
          `${lesson.id} project baseCode failed: ${baseRun.stderr?.rawMessage}`,
        ).toBe(true);

        // 2b) Unchanged baseCode / starterCode fails project grading
        const baseGrade = gradeProjectRun({
          lesson,
          code: project.baseCode,
          runResult: baseRun,
          hintsUsed: 0,
        });
        expect(
          baseGrade.allPassed,
          `${lesson.id} unchanged baseCode should not pass`,
        ).toBe(false);

        // 2c) Solution passes project grading with 3 stars
        const solRun = await pythonRunner.run(lesson.practice.solution, { stdin });
        expect(
          solRun.ok,
          `${lesson.id} project solution failed: ${solRun.stderr?.rawMessage}`,
        ).toBe(true);
        const solGrade = gradeProjectRun({
          lesson,
          code: lesson.practice.solution,
          runResult: solRun,
          hintsUsed: 0,
        });
        expect(solGrade.allPassed, `${lesson.id} solution did not pass`).toBe(true);
        expect(solGrade.stars).toBe(3);

        // 2d) Every remixSlot line is in bounds and every option chip runs cleanly & passes!
        const baseLineCount = project.baseCode.split('\n').length;
        for (const slot of project.remixSlots) {
          expect(slot.line).toBeGreaterThanOrEqual(1);
          expect(slot.line).toBeLessThanOrEqual(baseLineCount);
          for (const opt of slot.options ?? []) {
            const remixed = applyRemixOptionToCode(project.baseCode, slot.line, opt);
            const remixedRun = await pythonRunner.run(remixed, { stdin });
            expect(
              remixedRun.ok,
              `${lesson.id} remix option "${opt}" on line ${slot.line} failed: ${remixedRun.stderr?.rawMessage}`,
            ).toBe(true);
            // Day 365 graduation includes default color chip "#FFB800" as a reset option
            if (lesson.type === 'graduation' && remixed.trim() === project.baseCode.trim()) {
              continue;
            }
            const remixedGrade = gradeProjectRun({
              lesson,
              code: remixed,
              runResult: remixedRun,
              hintsUsed: 0,
            });
            expect(
              remixedGrade.allPassed,
              `${lesson.id} remix option "${opt}" on line ${slot.line} did not pass`,
            ).toBe(true);
          }
        }
      } else {
        // 3a) starterCode MUST fail grading
        const starterGrade = await gradeLesson({
          lesson,
          code: lesson.practice.starterCode,
          stdin,
          hintsUsed: 0,
          runner: pythonRunner,
        });
        expect(
          starterGrade.allPassed,
          `${lesson.id} starterCode unexpectedly passed!`,
        ).toBe(false);

        // 3b) solution MUST pass grading with 3 stars
        const solutionGrade = await gradeLesson({
          lesson,
          code: lesson.practice.solution,
          stdin,
          hintsUsed: 0,
          runner: pythonRunner,
        });
        expect(
          solutionGrade.allPassed,
          `${lesson.id} solution failed: ${solutionGrade.feedback} / ${JSON.stringify(solutionGrade.missions)}`,
        ).toBe(true);
        expect(solutionGrade.stars).toBe(3);
      }
    }
  }, 240000);

  it('validates all 24 Ch1~Ch4 code puzzles with Python 3 and verifies pet/shop data integrity (Step 11)', async () => {
    // 1) Game data integrity: unique IDs, 12 chapter pets + 1 legendary
    const petIds = new Set(PET_CATALOG.map((p) => p.id));
    expect(petIds.size).toBe(PET_CATALOG.length);
    expect(PET_CATALOG.filter((p) => p.chapter > 0)).toHaveLength(12);
    expect(PET_CATALOG.filter((p) => p.rarity === 'L')).toHaveLength(1);

    const shopIds = new Set(SHOP_ITEMS.map((i) => i.id));
    expect(shopIds.size).toBe(SHOP_ITEMS.length);

    // 2) Puzzle catalog: >= 6 puzzles per chapter across Ch1~Ch4
    expect(PUZZLE_LESSONS.length).toBeGreaterThanOrEqual(24);
    for (const ch of [1, 2, 3, 4]) {
      const chPuzzles = PUZZLE_LESSONS.filter((p) => p.chapter === ch);
      expect(chPuzzles.length).toBeGreaterThanOrEqual(6);
    }

    // 3) Every puzzle executes cleanly with Python 3
    for (const lesson of PUZZLE_LESSONS) {
      const parsed = LessonSchema.parse(lesson);
      expect(parsed.type).toBe('puzzle');
      expect(parsed.puzzle).toBeDefined();
      const puzzle = parsed.puzzle!;

      expect(puzzle.blocks.length).toBeGreaterThanOrEqual(6);
      expect(puzzle.blocks.length).toBeLessThanOrEqual(10);

      // Solution order runs cleanly & passes with 3 stars
      const solCode = assemblePuzzleCode(puzzle, puzzle.solutionOrder);
      const solRun = await pythonRunner.run(solCode);
      expect(
        solRun.ok,
        `${lesson.id} puzzle solution failed: ${solRun.stderr?.rawMessage}`,
      ).toBe(true);
      const solGrade = gradePuzzleRun({
        puzzle,
        placedIds: puzzle.solutionOrder,
        runResult: solRun,
        hintsUsed: 0,
      });
      expect(solGrade.allPassed, `${lesson.id} solution did not pass`).toBe(true);
      expect(solGrade.stars).toBe(3);

      // Shuffled initial order MUST NOT pass, and hint MUST NOT reveal answer code
      const shuffled = getShuffledBlockIds(puzzle, lesson.day * 37);
      const shuffledCode = assemblePuzzleCode(puzzle, shuffled);
      const shuffledRun = await pythonRunner.run(shuffledCode);
      const shuffledGrade = gradePuzzleRun({
        puzzle,
        placedIds: shuffled,
        runResult: shuffledRun,
        hintsUsed: 0,
      });
      expect(shuffledGrade.allPassed, `${lesson.id} shuffled unexpectedly passed`).toBe(
        false,
      );
      expect(shuffledGrade.feedback).toContain('번째 줄');
      // Ensure hint does not leak the actual Python code of the solution line
      for (const blk of puzzle.blocks) {
        expect(shuffledGrade.feedback).not.toContain(blk.code);
      }
    }
  }, 30000);
});
