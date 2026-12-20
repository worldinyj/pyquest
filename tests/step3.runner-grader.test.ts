import { describe, expect, it } from 'vitest';
import { chapter01Lessons } from '@/data/curriculum/chapter-01';
import {
  calculateStars,
  evaluateStaticCheck,
  gradeLesson,
  stripPythonComments,
} from '@/features/grader';
import {
  createTimeoutError,
  extractLineNumber,
  translatePythonError,
  type RunnerEngine,
} from '@/features/runner';
import type { Lesson } from '@/lib/schema';

describe('Step 3: errorTranslator', () => {
  it('extracts user line numbers from <user> traceback frames', () => {
    const tb = [
      'Traceback (most recent call last):',
      '  File "<exec>", line 142, in _pyquest_run',
      '  File "<user>", line 3, in <module>',
      "NameError: name 'nmae' is not defined",
    ].join('\n');

    expect(extractLineNumber(tb)).toBe(3);
  });

  it('translates all 02_TRD §6.6 Python errors into kid-friendly Korean', () => {
    const nameErr = translatePythonError({
      type: 'NameError',
      message: "name 'nmae' is not defined",
      line: 2,
    });
    expect(nameErr.line).toBe(2);
    expect(nameErr.kidMessage).toContain("'nmae'");
    expect(nameErr.kidMessage).toContain('아직 만들지 않았어요');

    expect(
      translatePythonError({ type: 'SyntaxError', message: 'invalid syntax', line: 1 })
        .kidMessage,
    ).toContain('따옴표나 괄호');

    expect(
      translatePythonError({
        type: 'IndentationError',
        message: 'unexpected indent',
        line: 2,
      }).kidMessage,
    ).toContain('들여쓰기');

    expect(
      translatePythonError({
        type: 'TypeError',
        message: 'unsupported operand type(s)',
      }).kidMessage,
    ).toContain('서로 다른 종류');

    expect(
      translatePythonError({
        type: 'ZeroDivisionError',
        message: 'division by zero',
      }).kidMessage,
    ).toContain('0으로 나눌');

    expect(
      translatePythonError({
        type: 'IndexError',
        message: 'list index out of range',
      }).kidMessage,
    ).toContain('리스트에 없는 번호');

    expect(
      translatePythonError({
        type: 'KeyError',
        message: "'apple'",
      }).kidMessage,
    ).toContain('사전에 없는 열쇠');

    expect(
      translatePythonError({
        type: 'ValueError',
        message: 'invalid literal for int()',
      }).kidMessage,
    ).toContain('값의 모양');
  });

  it('translates sandbox blocked imports, empty stdin, forbidden builtins, and timeouts', () => {
    const blocked = translatePythonError({
      type: 'ImportError',
      message: 'PYQUEST_BLOCKED_MODULE:os',
      line: 1,
    });
    expect(blocked.kidMessage).toContain('os');
    expect(blocked.kidMessage).toContain('사용할 수 없어요');

    const emptyInput = translatePythonError({
      type: 'EOFError',
      message: 'PYQUEST_INPUT_EMPTY',
      line: 1,
    });
    expect(emptyInput.kidMessage).toContain('입력이 더 필요해요');

    const forbidden = translatePythonError({
      type: 'PermissionError',
      message: 'PYQUEST_FORBIDDEN_BUILTIN:open',
    });
    expect(forbidden.kidMessage).toContain('open');
    expect(forbidden.kidMessage).toContain('안전');

    const timeout = createTimeoutError();
    expect(timeout.type).toBe('TimeoutError');
    expect(timeout.kidMessage).toContain('너무 오래 걸려서 멈췄어요');
  });
});

describe('Step 3: calculateStars', () => {
  it('follows 02_TRD §6.5 star rules', () => {
    expect(calculateStars(0, false)).toBe(3);
    expect(calculateStars(1, false)).toBe(2);
    expect(calculateStars(2, false)).toBe(2);
    expect(calculateStars(3, false)).toBe(1);
    expect(calculateStars(5, false)).toBe(1);
    expect(calculateStars(0, true)).toBe(1);
    expect(calculateStars(1, true)).toBe(1);
  });
});

describe('Step 3: static checks & grader', () => {
  it('strips Python comments without breaking # inside strings', () => {
    const cleaned = stripPythonComments(
      '# print("ignored")\nmsg = "hello # world" # trailing comment',
    );
    expect(cleaned).not.toContain('ignored');
    expect(cleaned).toContain('"hello # world"');
    expect(cleaned).not.toContain('trailing comment');
  });

  it('evaluates stdoutEquals, stdoutIncludes, stdoutRegex, and codeIncludes', () => {
    expect(
      evaluateStaticCheck(
        { missionId: 'm1', type: 'stdoutEquals', expected: '안녕, 파이!', trim: true },
        'print("안녕, 파이!")',
        '안녕, 파이!\n',
      ).passed,
    ).toBe(true);

    expect(
      evaluateStaticCheck(
        { missionId: 'm1', type: 'stdoutIncludes', text: '파이' },
        '',
        '안녕, 파이!\n',
      ).passed,
    ).toBe(true);

    expect(
      evaluateStaticCheck(
        { missionId: 'm1', type: 'stdoutRegex', pattern: '^\\d+살$' },
        '',
        '12살\n',
      ).passed,
    ).toBe(true);

    // Commented out print() must NOT satisfy codeIncludes
    expect(
      evaluateStaticCheck(
        { missionId: 'm1', type: 'codeIncludes', pattern: 'print\\(' },
        '# print("fake")',
        '',
      ).passed,
    ).toBe(false);
  });

  it('grades Day 1 sample lesson: solution passes with 3★, starter fails, hint reduces stars', async () => {
    const day1 = chapter01Lessons[0];

    const mockRunner: RunnerEngine = {
      run: async (code) => {
        if (code.includes('안녕, 파이!')) {
          return { ok: true, stdout: '안녕, 파이!\n', durationMs: 12 };
        }
        return { ok: true, stdout: '____\n', durationMs: 10 };
      },
      runTests: async () => ({ passed: true }),
    };

    const failRes = await gradeLesson({
      lesson: day1,
      code: day1.practice.starterCode,
      runner: mockRunner,
    });
    expect(failRes.allPassed).toBe(false);
    expect(failRes.stars).toBe(0);
    expect(failRes.missionMap['m1']).toBe(true);
    expect(failRes.missionMap['m2']).toBe(false);

    const pass3 = await gradeLesson({
      lesson: day1,
      code: day1.practice.solution,
      hintsUsed: 0,
      runner: mockRunner,
      feedbackSeed: 0,
    });
    expect(pass3.allPassed).toBe(true);
    expect(pass3.stars).toBe(3);

    const pass2 = await gradeLesson({
      lesson: day1,
      code: day1.practice.solution,
      hintsUsed: 2,
      runner: mockRunner,
    });
    expect(pass2.allPassed).toBe(true);
    expect(pass2.stars).toBe(2);

    const pass1 = await gradeLesson({
      lesson: day1,
      code: day1.practice.solution,
      hintsUsed: 0,
      revealedSolution: true,
      runner: mockRunner,
    });
    expect(pass1.allPassed).toBe(true);
    expect(pass1.stars).toBe(1);
  });

  it('supports pyAssert checks and handles runtime errors cleanly', async () => {
    const pyAssertLesson: Lesson = {
      ...chapter01Lessons[0],
      id: 'd180',
      day: 180,
      chapter: 7,
      week: 26,
      practice: {
        ...chapter01Lessons[0].practice,
        missions: [{ id: 'm1', label: 'add 함수 만들기' }],
        checks: [{ missionId: 'm1', type: 'pyAssert', code: 'assert add(2, 3) == 5' }],
      },
    };

    const passRunner: RunnerEngine = {
      run: async () => ({ ok: true, stdout: '', durationMs: 8 }),
      runTests: async () => ({ passed: true }),
    };
    const resPass = await gradeLesson({
      lesson: pyAssertLesson,
      code: 'def add(a, b):\n    return a + b',
      runner: passRunner,
    });
    expect(resPass.allPassed).toBe(true);
    expect(resPass.stars).toBe(3);

    const errRunner: RunnerEngine = {
      run: async () => ({
        ok: false,
        stdout: '',
        durationMs: 5000,
        timedOut: true,
        stderr: createTimeoutError(),
      }),
      runTests: async () => ({ passed: false }),
    };
    const resTimeout = await gradeLesson({
      lesson: pyAssertLesson,
      code: 'while True: pass',
      runner: errRunner,
    });
    expect(resTimeout.allPassed).toBe(false);
    expect(resTimeout.stars).toBe(0);
    expect(resTimeout.feedback).toContain('너무 오래 걸려서 멈췄어요');
  });
});
