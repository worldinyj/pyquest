import { createTimeoutError } from '@/features/runner/errorTranslator';
import type {
  FromWorker,
  RunnerEngine,
  RunResult,
  TestRunResult,
  ToWorker,
} from '@/features/runner/types';

export type RunnerStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface RunnerSnapshot {
  status: RunnerStatus;
  progress: number;
  initError: string | null;
}

const DEFAULT_TIMEOUT_MS = 5000;

interface PendingRun {
  kind: 'run';
  resolve: (result: RunResult) => void;
  timer: ReturnType<typeof setTimeout>;
}

interface PendingTest {
  kind: 'test';
  resolve: (result: TestRunResult) => void;
  timer: ReturnType<typeof setTimeout>;
}

type PendingRequest = PendingRun | PendingTest;

export class PyRunner implements RunnerEngine {
  private worker: Worker | null = null;
  private status: RunnerStatus = 'idle';
  private progress = 0;
  private initError: string | null = null;
  private readyPromise: Promise<void> | null = null;
  private resolveReady: (() => void) | null = null;
  private rejectReady: ((err: Error) => void) | null = null;
  private pending = new Map<string, PendingRequest>();
  private listeners = new Set<(snapshot: RunnerSnapshot) => void>();
  private reqCounter = 0;
  private executionChain: Promise<void> = Promise.resolve();

  getSnapshot(): RunnerSnapshot {
    return {
      status: this.status,
      progress: this.progress,
      initError: this.initError,
    };
  }

  subscribe(listener: (snapshot: RunnerSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    const snap = this.getSnapshot();
    this.listeners.forEach((listener) => listener(snap));
  }

  private createWorker(): Worker {
    return new Worker(new URL('./pyodide.worker.ts', import.meta.url), {
      type: 'module',
    });
  }

  private spawnWorker(): Promise<void> {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }

    this.status = 'loading';
    this.progress = 5;
    this.initError = null;
    this.emit();

    this.readyPromise = new Promise<void>((resolve, reject) => {
      this.resolveReady = resolve;
      this.rejectReady = reject;
    });

    try {
      const worker = this.createWorker();
      this.worker = worker;

      worker.onmessage = (event: MessageEvent<FromWorker>) => {
        this.handleWorkerMessage(event.data);
      };

      worker.onerror = (event: ErrorEvent) => {
        const message =
          event.message || 'Web Worker를 실행할 수 없어요.';
        this.handleInitFailure(message);
      };

      const initMsg: ToWorker = { type: 'init' };
      worker.postMessage(initMsg);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Web Worker를 생성할 수 없어요.';
      this.handleInitFailure(message);
    }

    return this.readyPromise;
  }

  private handleInitFailure(message: string): void {
    this.status = 'error';
    this.initError = message;
    this.emit();
    const reject = this.rejectReady;
    this.resolveReady = null;
    this.rejectReady = null;
    this.readyPromise = null;
    reject?.(new Error(message));
  }

  private handleWorkerMessage(msg: FromWorker): void {
    if (msg.type === 'progress') {
      this.progress = msg.percent;
      this.emit();
      return;
    }

    if (msg.type === 'ready') {
      this.status = 'ready';
      this.progress = 100;
      this.initError = null;
      this.emit();
      const resolve = this.resolveReady;
      this.resolveReady = null;
      this.rejectReady = null;
      resolve?.();
      return;
    }

    if (msg.type === 'initError') {
      this.handleInitFailure(msg.message);
      return;
    }

    if (msg.type === 'result') {
      const entry = this.pending.get(msg.id);
      if (entry && entry.kind === 'run') {
        clearTimeout(entry.timer);
        this.pending.delete(msg.id);
        entry.resolve({
          ok: msg.ok,
          stdout: msg.stdout,
          stderr: msg.stderr,
          durationMs: msg.durationMs,
          truncated: msg.truncated,
          timedOut: msg.timedOut,
          turtleCommands: msg.turtleCommands,
          turtleState: msg.turtleState,
        });
      }
      return;
    }

    if (msg.type === 'testResult') {
      const entry = this.pending.get(msg.id);
      if (entry && entry.kind === 'test') {
        clearTimeout(entry.timer);
        this.pending.delete(msg.id);
        entry.resolve({
          passed: msg.passed,
          message: msg.message,
        });
      }
    }
  }

  async init(): Promise<void> {
    if (this.status === 'ready' && this.worker) return;
    if (this.readyPromise) return this.readyPromise;
    return this.spawnWorker();
  }

  private enqueue<T>(task: () => Promise<T>): Promise<T> {
    const next = this.executionChain.then(task, task);
    this.executionChain = next.then(
      () => undefined,
      () => undefined,
    );
    return next;
  }

  private terminateAndRecreateWorker(): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.readyPromise = null;
    this.resolveReady = null;
    this.rejectReady = null;

    // Immediately spin up a fresh worker in background (cached by browser)
    void this.spawnWorker().catch(() => {
      // Error state is reflected in snapshot
    });
  }

  run(
    code: string,
    options?: { stdin?: string[]; timeoutMs?: number },
  ): Promise<RunResult> {
    const stdin = options?.stdin ?? [];
    const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;

    return this.enqueue(async () => {
      await this.init();

      if (!this.worker) {
        return {
          ok: false,
          stdout: '',
          durationMs: 0,
          stderr: {
            type: 'RuntimeError',
            rawMessage: this.initError ?? 'Worker unavailable',
            kidMessage: '파이썬 실행기가 아직 준비되지 않았어요.',
          },
        };
      }

      const id = `run-${++this.reqCounter}`;

      return new Promise<RunResult>((resolve) => {
        const timer = setTimeout(() => {
          this.pending.delete(id);
          this.terminateAndRecreateWorker();
          resolve({
            ok: false,
            stdout: '',
            durationMs: timeoutMs,
            timedOut: true,
            stderr: createTimeoutError(),
          });
        }, timeoutMs);

        this.pending.set(id, { kind: 'run', resolve, timer });
        const msg: ToWorker = { type: 'run', id, code, stdin, timeoutMs };
        this.worker?.postMessage(msg);
      });
    });
  }

  runTests(
    code: string,
    testCode: string,
    options?: { stdin?: string[]; timeoutMs?: number },
  ): Promise<TestRunResult> {
    const stdin = options?.stdin ?? [];
    const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;

    return this.enqueue(async () => {
      await this.init();

      if (!this.worker) {
        return {
          passed: false,
          message: this.initError ?? 'Worker unavailable',
        };
      }

      const id = `test-${++this.reqCounter}`;

      return new Promise<TestRunResult>((resolve) => {
        const timer = setTimeout(() => {
          this.pending.delete(id);
          this.terminateAndRecreateWorker();
          resolve({
            passed: false,
            message: createTimeoutError().kidMessage,
          });
        }, timeoutMs);

        this.pending.set(id, { kind: 'test', resolve, timer });
        const msg: ToWorker = { type: 'runTests', id, code, testCode, stdin };
        this.worker?.postMessage(msg);
      });
    });
  }

  dispose(): void {
    this.pending.forEach((entry) => clearTimeout(entry.timer));
    this.pending.clear();
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.status = 'idle';
    this.progress = 0;
    this.readyPromise = null;
    this.emit();
  }
}

export const pyRunner = new PyRunner();
