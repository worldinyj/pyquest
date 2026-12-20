/// <reference lib="webworker" />

import { SPECIAL_ERROR_MESSAGES_KO } from '@/data/errorMessages.ko';
import { translatePythonError } from '@/features/runner/errorTranslator';
import { MINITURTLE_PYTHON_SOURCE } from '@/features/runner/miniturtleSource';
import type {
  FromWorker,
  ToWorker,
  TurtleCommand,
  TurtleState,
} from '@/features/runner/types';

// Pinned Pyodide version (02_TRD §2, §6.1)
const PYODIDE_VERSION = '0.27.5';
const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const PYODIDE_MJS_URL = `${PYODIDE_INDEX_URL}pyodide.mjs`;

interface PyodideInstance {
  runPython: (code: string) => unknown;
  globals: {
    get: (name: string) => unknown;
    set: (name: string, value: unknown) => void;
  };
}

interface RawHarnessResult {
  ok: boolean;
  stdout: string;
  truncated?: boolean;
  errorType?: string;
  errorMessage?: string;
  line?: number;
  traceback?: string;
  turtleCommands?: TurtleCommand[];
  turtleState?: TurtleState | null;
}

interface RawTestHarnessResult {
  passed: boolean;
  message?: string;
}

const HARNESS_PYTHON_CODE = `
import builtins as _builtins
import io as _io
import json as _json
import sys as _sys
import traceback as _traceback
import types as _types

# Pre-import allowed standard library modules before activating restricted __import__
import math as _mod_math
import random as _mod_random
import time as _mod_time
import datetime as _mod_datetime
import string as _mod_string
import collections as _mod_collections
import itertools as _mod_itertools
import statistics as _mod_statistics

# Safe time module wrapper: clamp sleep so kids cannot freeze execution with time.sleep(999)
_safe_time = _types.ModuleType("time")
for _attr in ("time", "monotonic", "perf_counter", "localtime", "gmtime", "strftime", "ctime"):
    if hasattr(_mod_time, _attr):
        setattr(_safe_time, _attr, getattr(_mod_time, _attr))

def _safe_sleep(seconds):
    try:
        sec = float(seconds)
    except Exception:
        raise TypeError("sleep expects a number")
    if sec < 0:
        raise ValueError("sleep length must be non-negative")
    # Cap sleep duration in browser sandbox
    _mod_time.sleep(min(sec, 0.1))

_safe_time.sleep = _safe_sleep

${MINITURTLE_PYTHON_SOURCE}

_ALLOWED_MODULES = {
    "math": _mod_math,
    "random": _mod_random,
    "time": _safe_time,
    "datetime": _mod_datetime,
    "string": _mod_string,
    "collections": _mod_collections,
    "itertools": _mod_itertools,
    "statistics": _mod_statistics,
    "minituttle": _mod_minituttle,
    "miniturtle": _mod_miniturtle,
}

_FORBIDDEN_BUILTINS = {
    "open",
    "eval",
    "exec",
    "compile",
    "breakpoint",
    "exit",
    "quit",
    "help",
    "credits",
    "license",
    "copyright",
    "__import__",
    "__loader__",
    "__spec__",
}

_MAX_OUTPUT_CHARS = 10000

class _LimitedStringIO(_io.StringIO):
    def __init__(self, limit=_MAX_OUTPUT_CHARS):
        super().__init__()
        self._limit = limit
        self._count = 0
        self.truncated = False

    def write(self, s):
        if not isinstance(s, str):
            s = str(s)
        if self._count >= self._limit:
            self.truncated = True
            return len(s)
        remaining = self._limit - self._count
        if len(s) > remaining:
            super().write(s[:remaining])
            self._count = self._limit
            self.truncated = True
            return len(s)
        super().write(s)
        self._count += len(s)
        return len(s)

def _make_forbidden_fn(fn_name):
    def _blocked(*args, **kwargs):
        raise PermissionError(f"PYQUEST_FORBIDDEN_BUILTIN:{fn_name}")
    return _blocked

def _safe_import(name, globals=None, locals=None, fromlist=(), level=0):
    if level != 0:
        raise ImportError(f"PYQUEST_BLOCKED_MODULE:{name}")
    root = name.split(".")[0]
    if root not in _ALLOWED_MODULES:
        raise ImportError(f"PYQUEST_BLOCKED_MODULE:{root}")
    mod = _ALLOWED_MODULES[root]
    if name != root:
        parts = name.split(".")[1:]
        target = mod
        for part in parts:
            if hasattr(target, part):
                target = getattr(target, part)
            else:
                raise ImportError(f"PYQUEST_BLOCKED_MODULE:{name}")
        return mod if not fromlist else target
    return mod

def _build_safe_builtins(stdin_queue, stdout_buf):
    safe = {}
    for k, v in vars(_builtins).items():
        if k in _FORBIDDEN_BUILTINS:
            continue
        safe[k] = v

    for blocked_name in ("open", "eval", "exec", "compile"):
        safe[blocked_name] = _make_forbidden_fn(blocked_name)

    safe["__import__"] = _safe_import

    idx = [0]
    def _safe_input(prompt=""):
        if prompt:
            stdout_buf.write(str(prompt))
        if idx[0] >= len(stdin_queue):
            raise EOFError("PYQUEST_INPUT_EMPTY")
        val = str(stdin_queue[idx[0]])
        idx[0] += 1
        return val

    safe["input"] = _safe_input
    return safe

def _extract_user_line(exc, tb_text):
    if isinstance(exc, SyntaxError) and getattr(exc, "lineno", None):
        return int(exc.lineno)
    tb = exc.__traceback__
    last_user_line = None
    while tb is not None:
        if tb.tb_frame.f_code.co_filename == "<user>":
            last_user_line = tb.tb_lineno
        tb = tb.tb_next
    return last_user_line

def _pyquest_run(code_str, stdin_json):
    stdin_queue = _json.loads(stdin_json) if stdin_json else []
    stdout_buf = _LimitedStringIO(_MAX_OUTPUT_CHARS)
    old_stdout = _sys.stdout
    old_stderr = _sys.stderr
    _sys.stdout = stdout_buf
    _sys.stderr = stdout_buf
    _mt_engine.reset_state()

    ns = {
        "__name__": "__main__",
        "__builtins__": _build_safe_builtins(stdin_queue, stdout_buf),
    }

    try:
        compiled = _builtins.compile(code_str, "<user>", "exec")
        _builtins.exec(compiled, ns, ns)
        return _json.dumps({
            "ok": True,
            "stdout": stdout_buf.getvalue(),
            "truncated": stdout_buf.truncated,
            "turtleCommands": _mt_engine.commands[:],
            "turtleState": _mt_engine.snapshot_state(),
        })
    except BaseException as exc:
        tb_text = _traceback.format_exc()
        return _json.dumps({
            "ok": False,
            "stdout": stdout_buf.getvalue(),
            "truncated": stdout_buf.truncated,
            "errorType": type(exc).__name__,
            "errorMessage": str(exc),
            "line": _extract_user_line(exc, tb_text),
            "traceback": tb_text,
            "turtleCommands": _mt_engine.commands[:],
            "turtleState": _mt_engine.snapshot_state(),
        })
    finally:
        _sys.stdout = old_stdout
        _sys.stderr = old_stderr

def _pyquest_run_tests(code_str, test_code_str, stdin_json):
    stdin_queue = _json.loads(stdin_json) if stdin_json else []
    stdout_buf = _LimitedStringIO(_MAX_OUTPUT_CHARS)
    old_stdout = _sys.stdout
    old_stderr = _sys.stderr
    _sys.stdout = stdout_buf
    _sys.stderr = stdout_buf
    _mt_engine.reset_state()

    ns = {
        "__name__": "__main__",
        "__builtins__": _build_safe_builtins(stdin_queue, stdout_buf),
    }

    try:
        user_compiled = _builtins.compile(code_str, "<user>", "exec")
        _builtins.exec(user_compiled, ns, ns)
        test_compiled = _builtins.compile(test_code_str, "<test>", "exec")
        _builtins.exec(test_compiled, ns, ns)
        return _json.dumps({
            "passed": True,
        })
    except AssertionError as exc:
        msg = str(exc).strip()
        return _json.dumps({
            "passed": False,
            "message": msg if msg else "Assertion failed",
        })
    except BaseException as exc:
        return _json.dumps({
            "passed": False,
            "message": f"{type(exc).__name__}: {exc}",
        })
    finally:
        _sys.stdout = old_stdout
        _sys.stderr = old_stderr
`;

const ctx: DedicatedWorkerGlobalScope = self as unknown as DedicatedWorkerGlobalScope;

let pyodide: PyodideInstance | null = null;
let initPromise: Promise<void> | null = null;

function post(msg: FromWorker): void {
  ctx.postMessage(msg);
}

async function ensurePyodide(): Promise<void> {
  if (pyodide) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      post({ type: 'progress', percent: 15 });

      const pyodideModule = (await import(
        /* @vite-ignore */ PYODIDE_MJS_URL
      )) as {
        loadPyodide: (config: { indexURL: string }) => Promise<PyodideInstance>;
      };

      post({ type: 'progress', percent: 55 });

      const instance = await pyodideModule.loadPyodide({
        indexURL: PYODIDE_INDEX_URL,
      });

      post({ type: 'progress', percent: 85 });

      instance.runPython(HARNESS_PYTHON_CODE);
      pyodide = instance;

      post({ type: 'progress', percent: 100 });
      post({ type: 'ready' });
    } catch (err) {
      initPromise = null;
      const message =
        err instanceof Error
          ? err.message
          : 'Pyodide를 불러오는 중 알 수 없는 오류가 발생했어요.';
      post({ type: 'initError', message });
      throw err;
    }
  })();

  return initPromise;
}

ctx.onmessage = async (event: MessageEvent<ToWorker>) => {
  const msg = event.data;

  if (msg.type === 'init') {
    try {
      await ensurePyodide();
    } catch {
      // initError already posted
    }
    return;
  }

  if (msg.type === 'run') {
    const start = performance.now();
    try {
      await ensurePyodide();
      if (!pyodide) throw new Error('Pyodide is not ready');

      const runFn = pyodide.globals.get('_pyquest_run') as (
        code: string,
        stdinJson: string,
      ) => string;

      const rawJson = runFn(msg.code, JSON.stringify(msg.stdin ?? []));
      const parsed = JSON.parse(rawJson) as RawHarnessResult;
      const durationMs = Math.max(0, Math.round(performance.now() - start));

      const stdoutText = parsed.truncated
        ? `${parsed.stdout}${SPECIAL_ERROR_MESSAGES_KO.outputTruncated}`
        : parsed.stdout;

      if (parsed.ok) {
        post({
          type: 'result',
          id: msg.id,
          ok: true,
          stdout: stdoutText,
          durationMs,
          truncated: Boolean(parsed.truncated),
          turtleCommands: parsed.turtleCommands ?? [],
          turtleState: parsed.turtleState ?? null,
        });
      } else {
        const stderr = translatePythonError({
          type: parsed.errorType ?? 'Error',
          message: parsed.errorMessage ?? '',
          line: parsed.line,
          traceback: parsed.traceback,
        });
        post({
          type: 'result',
          id: msg.id,
          ok: false,
          stdout: stdoutText,
          stderr,
          durationMs,
          truncated: Boolean(parsed.truncated),
          turtleCommands: parsed.turtleCommands ?? [],
          turtleState: parsed.turtleState ?? null,
        });
      }
    } catch (err) {
      const durationMs = Math.max(0, Math.round(performance.now() - start));
      post({
        type: 'result',
        id: msg.id,
        ok: false,
        stdout: '',
        stderr: translatePythonError({
          type: 'RuntimeError',
          message: err instanceof Error ? err.message : String(err),
        }),
        durationMs,
      });
    }
    return;
  }

  if (msg.type === 'runTests') {
    try {
      await ensurePyodide();
      if (!pyodide) throw new Error('Pyodide is not ready');

      const testFn = pyodide.globals.get('_pyquest_run_tests') as (
        code: string,
        testCode: string,
        stdinJson: string,
      ) => string;

      const rawJson = testFn(
        msg.code,
        msg.testCode,
        JSON.stringify(msg.stdin ?? []),
      );
      const parsed = JSON.parse(rawJson) as RawTestHarnessResult;

      post({
        type: 'testResult',
        id: msg.id,
        passed: parsed.passed,
        message: parsed.message,
      });
    } catch (err) {
      post({
        type: 'testResult',
        id: msg.id,
        passed: false,
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }
};
