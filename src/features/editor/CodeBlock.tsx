import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { cn } from '@/lib/utils';

export interface CodeNote {
  line: number;
  text: string;
}

export interface CodeBlockProps {
  code: string;
  notes?: CodeNote[];
  className?: string;
}

const PYTHON_KEYWORDS = new Set([
  'print',
  'input',
  'if',
  'elif',
  'else',
  'for',
  'in',
  'while',
  'def',
  'return',
  'import',
  'from',
  'as',
  'True',
  'False',
  'None',
  'and',
  'or',
  'not',
  'range',
  'len',
  'int',
  'str',
  'float',
]);

function renderHighlightedLine(line: string) {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('#')) {
    return <span className="italic text-code-comment">{line}</span>;
  }

  // Tokenize strings, comments, numbers, and words safely without raw HTML
  const tokenRegex = /(#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
  const parts: Array<{ text: string; kind: 'comment' | 'string' | 'number' | 'keyword' | 'plain' }> = [];
  let lastIndex = 0;
  let match = tokenRegex.exec(line);

  while (match !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: line.slice(lastIndex, match.index), kind: 'plain' });
    }
    const token = match[0];
    if (token.startsWith('#')) {
      parts.push({ text: token, kind: 'comment' });
    } else if (token.startsWith('"') || token.startsWith("'")) {
      parts.push({ text: token, kind: 'string' });
    } else if (/^\d/.test(token)) {
      parts.push({ text: token, kind: 'number' });
    } else if (PYTHON_KEYWORDS.has(token)) {
      parts.push({ text: token, kind: 'keyword' });
    } else {
      parts.push({ text: token, kind: 'plain' });
    }
    lastIndex = match.index + token.length;
    match = tokenRegex.exec(line);
  }

  if (lastIndex < line.length) {
    parts.push({ text: line.slice(lastIndex), kind: 'plain' });
  }

  if (parts.length === 0) {
    return <span>&nbsp;</span>;
  }

  return parts.map((part, idx) => {
    if (part.kind === 'comment') {
      return (
        <span key={idx} className="italic text-code-comment">
          {part.text}
        </span>
      );
    }
    if (part.kind === 'string') {
      return (
        <span key={idx} className="text-code-string">
          {part.text}
        </span>
      );
    }
    if (part.kind === 'number') {
      return (
        <span key={idx} className="text-code-number">
          {part.text}
        </span>
      );
    }
    if (part.kind === 'keyword') {
      return (
        <span key={idx} className="font-bold text-code-keyword">
          {part.text}
        </span>
      );
    }
    return <span key={idx}>{part.text}</span>;
  });
}

export function CodeBlock({ code, notes = [], className }: CodeBlockProps) {
  const [activeNoteLine, setActiveNoteLine] = useState<number | null>(null);
  const lines = code.split('\n');
  const noteMap = new Map(notes.map((n) => [n.line, n.text]));

  return (
    <div
      className={cn(
        'overflow-x-auto rounded-input border border-line bg-code-bg py-2.5 font-mono text-[16px] leading-[1.6] text-ink',
        className,
      )}
    >
      {lines.map((line, idx) => {
        const lineNum = idx + 1;
        const noteText = noteMap.get(lineNum);
        const isActive = activeNoteLine === lineNum;

        return (
          <div
            key={lineNum}
            onMouseEnter={() => noteText && setActiveNoteLine(lineNum)}
            onMouseLeave={() => isActive && setActiveNoteLine(null)}
            className="group relative flex flex-col"
          >
            <div className="flex items-start gap-3 px-3 py-0.5 hover:bg-primary/5">
              <span
                aria-hidden="true"
                className="w-5 shrink-0 select-none text-right text-[13px] tabular-nums text-ink-soft"
              >
                {lineNum}
              </span>
              <code className="flex-1 whitespace-pre">{renderHighlightedLine(line)}</code>
              {noteText && (
                <button
                  type="button"
                  aria-label={COPY.lesson.lineNoteAria(lineNum)}
                  onFocus={() => setActiveNoteLine(lineNum)}
                  onBlur={() => setActiveNoteLine(null)}
                  onClick={() =>
                    setActiveNoteLine((prev) => (prev === lineNum ? null : lineNum))
                  }
                  className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-chip text-pane-example hover:bg-pane-example-tint"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {noteText && isActive && (
              <div
                role="note"
                className="mx-3 mb-1.5 mt-0.5 rounded-[10px] border border-pane-example/30 bg-pane-example-tint px-3 py-1.5 font-sans text-[13px] font-semibold text-pane-example-ink"
              >
                {noteText}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
