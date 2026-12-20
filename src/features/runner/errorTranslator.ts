import {
  ERROR_MESSAGES_KO,
  SPECIAL_ERROR_MESSAGES_KO,
} from '@/data/errorMessages.ko';
import type { ParsedError } from '@/features/runner/types';

const BLOCKED_MODULE_PREFIX = 'PYQUEST_BLOCKED_MODULE:';
const INPUT_EMPTY_TOKEN = 'PYQUEST_INPUT_EMPTY';
const FORBIDDEN_BUILTIN_PREFIX = 'PYQUEST_FORBIDDEN_BUILTIN:';

export function extractLineNumber(tracebackText: string): number | undefined {
  // Prefer line numbers explicitly inside <user> compiled code
  const userMatches = [...tracebackText.matchAll(/File "<user>", line (\d+)/g)];
  if (userMatches.length > 0) {
    const last = userMatches[userMatches.length - 1];
    const parsed = Number(last[1]);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }

  // Fallback for <string> or generic Python traceback lines
  const stringMatches = [
    ...tracebackText.matchAll(/File "<string>", line (\d+)/g),
  ];
  if (stringMatches.length > 0) {
    const last = stringMatches[stringMatches.length - 1];
    const parsed = Number(last[1]);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }

  const genericMatch = tracebackText.match(/\bline (\d+)\b/);
  if (genericMatch) {
    const parsed = Number(genericMatch[1]);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }

  return undefined;
}

export function extractUndefinedName(rawMessage: string): string | undefined {
  const match = rawMessage.match(/name ['"]([^'"]+)['"] is not defined/);
  return match ? match[1] : undefined;
}

export interface RawPythonErrorInput {
  type: string;
  message: string;
  traceback?: string;
  line?: number;
}

export function translatePythonError(input: RawPythonErrorInput): ParsedError {
  const errorType = input.type || 'Error';
  const rawMessage = input.message || '';
  const line =
    input.line ??
    (input.traceback ? extractLineNumber(input.traceback) : undefined);

  // Special sandbox / input queue errors
  if (rawMessage.includes(BLOCKED_MODULE_PREFIX)) {
    const modName =
      rawMessage.split(BLOCKED_MODULE_PREFIX)[1]?.trim() || '해당 모듈';
    const tpl = SPECIAL_ERROR_MESSAGES_KO.blockedModule(modName);
    return {
      type: errorType,
      rawMessage,
      line,
      kidMessage: tpl.message,
      tip: tpl.tip,
    };
  }

  if (rawMessage.includes(INPUT_EMPTY_TOKEN)) {
    return {
      type: 'EOFError',
      rawMessage,
      line,
      kidMessage: SPECIAL_ERROR_MESSAGES_KO.inputExhausted.message,
      tip: SPECIAL_ERROR_MESSAGES_KO.inputExhausted.tip,
    };
  }

  if (rawMessage.includes(FORBIDDEN_BUILTIN_PREFIX)) {
    const fnName =
      rawMessage.split(FORBIDDEN_BUILTIN_PREFIX)[1]?.trim() || '해당 기능';
    const tpl = SPECIAL_ERROR_MESSAGES_KO.forbiddenBuiltin(fnName);
    return {
      type: 'PermissionError',
      rawMessage,
      line,
      kidMessage: tpl.message,
      tip: tpl.tip,
    };
  }

  // NameError with specific missing identifier
  if (errorType === 'NameError') {
    const missingName = extractUndefinedName(rawMessage);
    if (missingName) {
      const tpl = SPECIAL_ERROR_MESSAGES_KO.nameNotDefined(missingName);
      return {
        type: errorType,
        rawMessage,
        line,
        kidMessage: tpl.message,
        tip: tpl.tip,
      };
    }
  }

  const template =
    ERROR_MESSAGES_KO[errorType] ?? SPECIAL_ERROR_MESSAGES_KO.unknown;

  return {
    type: errorType,
    rawMessage,
    line,
    kidMessage: template.message,
    tip: template.tip,
  };
}

export function createTimeoutError(): ParsedError {
  const tpl = ERROR_MESSAGES_KO.TimeoutError;
  return {
    type: 'TimeoutError',
    rawMessage: 'Execution timed out',
    kidMessage: tpl.message,
    tip: tpl.tip,
  };
}
