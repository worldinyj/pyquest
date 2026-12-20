export interface ParsedError {
  type: string;
  rawMessage: string;
  line?: number;
  kidMessage: string;
  tip?: string;
}

export type TurtleCommand =
  | {
      type: 'line';
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      color: string;
      width: number;
    }
  | {
      type: 'fill';
      points: Array<[number, number]>;
      color: string;
    }
  | {
      type: 'clear';
    };

export interface TurtleState {
  x: number;
  y: number;
  heading: number;
  penDown: boolean;
  color: string;
}

/**
 * 02_TRD §6.1 UI → Worker 메시지 프로토콜
 */
export type ToWorker =
  | { type: 'init' }
  | {
      type: 'run';
      id: string;
      code: string;
      stdin: string[];
      timeoutMs: number;
    }
  | {
      type: 'runTests';
      id: string;
      code: string;
      testCode: string;
      stdin: string[];
    };

/**
 * 02_TRD §6.1 Worker → UI 메시지 프로토콜
 */
export type FromWorker =
  | { type: 'ready' }
  | { type: 'progress'; percent: number }
  | { type: 'initError'; message: string }
  | {
      type: 'result';
      id: string;
      ok: boolean;
      stdout: string;
      stderr?: ParsedError;
      durationMs: number;
      truncated?: boolean;
      timedOut?: boolean;
      turtleCommands?: TurtleCommand[];
      turtleState?: TurtleState | null;
    }
  | {
      type: 'testResult';
      id: string;
      passed: boolean;
      message?: string;
    };

export interface RunResult {
  ok: boolean;
  stdout: string;
  stderr?: ParsedError;
  durationMs: number;
  truncated?: boolean;
  timedOut?: boolean;
  turtleCommands?: TurtleCommand[];
  turtleState?: TurtleState | null;
}

export interface TestRunResult {
  passed: boolean;
  message?: string;
}

export interface RunnerEngine {
  run: (
    code: string,
    options?: { stdin?: string[]; timeoutMs?: number },
  ) => Promise<RunResult>;
  runTests: (
    code: string,
    testCode: string,
    options?: { stdin?: string[]; timeoutMs?: number },
  ) => Promise<TestRunResult>;
}
