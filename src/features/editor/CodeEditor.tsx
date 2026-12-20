import { useEffect, useRef } from 'react';
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from '@codemirror/commands';
import { python } from '@codemirror/lang-python';
import { bracketMatching, indentUnit } from '@codemirror/language';
import {
  EditorState,
  Prec,
  RangeSetBuilder,
  StateEffect,
  StateField,
} from '@codemirror/state';
import {
  Decoration,
  type DecorationSet,
  EditorView,
  gutter,
  GutterMarker,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
  ViewPlugin,
  type ViewUpdate,
} from '@codemirror/view';
import { pyquestSyntaxTheme } from '@/features/editor/theme';
import { cn } from '@/lib/utils';

export interface CodeEditorProps {
  value: string;
  onChange: (nextValue: string) => void;
  errorLine?: number;
  highlightLines?: number[];
  readOnly?: boolean;
  onRunShortcut?: () => void;
  onSubmitShortcut?: () => void;
  className?: string;
  ariaLabel?: string;
}

/* Remix Line Highlight StateEffect & Decoration (03_UXUI §4.8) */
const setRemixLinesEffect = StateEffect.define<number[]>();
const remixLineDecoration = Decoration.line({
  class: 'cm-pyquest-remix-line',
});

const remixLinesField = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(decos, tr) {
    let nextLines: number[] | undefined;
    for (const effect of tr.effects) {
      if (effect.is(setRemixLinesEffect)) {
        nextLines = effect.value;
      }
    }
    if (nextLines === undefined) {
      return tr.docChanged ? decos.map(tr.changes) : decos;
    }
    if (nextLines.length === 0) return Decoration.none;
    const uniqueSorted = [...new Set(nextLines)].sort((a, b) => a - b);
    const ranges = [];
    for (const ln of uniqueSorted) {
      if (ln >= 1 && ln <= tr.state.doc.lines) {
        ranges.push(remixLineDecoration.range(tr.state.doc.line(ln).from));
      }
    }
    return Decoration.set(ranges);
  },
  provide: (f) => EditorView.decorations.from(f),
});

/* Error Line StateEffect & Decoration */
const setErrorLineEffect = StateEffect.define<number | null>();

const errorLineDecoration = Decoration.line({
  class: 'cm-pyquest-error-line',
});

class ErrorDotMarker extends GutterMarker {
  toDOM() {
    const el = document.createElement('span');
    el.className = 'cm-pyquest-error-dot';
    el.setAttribute('aria-hidden', 'true');
    return el;
  }
}

const errorDotMarker = new ErrorDotMarker();

const errorLineField = StateField.define<number | null>({
  create: () => null,
  update(value, tr) {
    for (const effect of tr.effects) {
      if (effect.is(setErrorLineEffect)) {
        return effect.value;
      }
    }
    if (tr.docChanged) {
      return null;
    }
    return value;
  },
  provide: (field) =>
    EditorView.decorations.from(field, (lineNum) => {
      if (!lineNum || lineNum < 1) return Decoration.none;
      return Decoration.none;
    }),
});

const errorLineDecoField = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(decos, tr) {
    let nextLine: number | null | undefined;
    for (const effect of tr.effects) {
      if (effect.is(setErrorLineEffect)) {
        nextLine = effect.value;
      }
    }
    if (tr.docChanged && nextLine === undefined) {
      return Decoration.none;
    }
    if (nextLine === undefined) return decos;
    if (!nextLine || nextLine < 1 || nextLine > tr.state.doc.lines) {
      return Decoration.none;
    }
    const lineInfo = tr.state.doc.line(nextLine);
    return Decoration.set([errorLineDecoration.range(lineInfo.from)]);
  },
  provide: (f) => EditorView.decorations.from(f),
});

const errorGutter = gutter({
  class: 'cm-pyquest-error-gutter',
  markers: (view) => {
    const lineNum = view.state.field(errorLineField);
    const builder = new RangeSetBuilder<GutterMarker>();
    if (lineNum && lineNum >= 1 && lineNum <= view.state.doc.lines) {
      const line = view.state.doc.line(lineNum);
      builder.add(line.from, line.from, errorDotMarker);
    }
    return builder.finish();
  },
});

/* Blank (____) Yellow Highlight ViewPlugin (03_UXUI §4.3) */
const blankMark = Decoration.mark({ class: 'cm-pyquest-blank' });

function buildBlankDecorations(view: EditorView): DecorationSet {
  const builder = new RangeSetBuilder<Decoration>();
  const docText = view.state.doc.toString();
  const regex = /_{3,}/g;
  let match: RegExpExecArray | null = regex.exec(docText);
  while (match !== null) {
    builder.add(match.index, match.index + match[0].length, blankMark);
    match = regex.exec(docText);
  }
  return builder.finish();
}

const blankHighlightPlugin = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;
    constructor(view: EditorView) {
      this.decorations = buildBlankDecorations(view);
    }
    update(update: ViewUpdate) {
      if (update.docChanged || update.viewportChanged) {
        this.decorations = buildBlankDecorations(update.view);
      }
    }
  },
  {
    decorations: (v) => v.decorations,
  },
);

export function CodeEditor({
  value,
  onChange,
  errorLine,
  highlightLines,
  readOnly = false,
  onRunShortcut,
  onSubmitShortcut,
  className,
  ariaLabel = '파이썬 코드 에디터',
}: CodeEditorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRunShortcut);
  const onSubmitRef = useRef(onSubmitShortcut);

  onChangeRef.current = onChange;
  onRunRef.current = onRunShortcut;
  onSubmitRef.current = onSubmitShortcut;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const shortcutKeymap = Prec.highest(
      keymap.of([
        {
          key: 'Mod-Enter',
          run: () => {
            onRunRef.current?.();
            return true;
          },
        },
        {
          key: 'Mod-Shift-Enter',
          run: () => {
            onSubmitRef.current?.();
            return true;
          },
        },
      ]),
    );

    const state = EditorState.create({
      doc: value,
      extensions: [
        shortcutKeymap,
        lineNumbers(),
        errorGutter,
        highlightActiveLine(),
        highlightActiveLineGutter(),
        history(),
        bracketMatching(),
        indentUnit.of('    '),
        python(),
        keymap.of([...defaultKeymap, ...historyKeymap, indentWithTab]),
        remixLinesField,
        errorLineField,
        errorLineDecoField,
        blankHighlightPlugin,
        pyquestSyntaxTheme,
        EditorState.readOnly.of(readOnly),
        EditorView.contentAttributes.of({ 'aria-label': ariaLabel }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({
      state,
      parent: container,
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Intentionally mount editor once per readOnly/ariaLabel config
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [readOnly, ariaLabel]);

  // Sync external value changes (reset, copy example, reveal solution, switch lesson)
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== value) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value },
      });
    }
  }, [value]);

  // Sync error line marker
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: setErrorLineEffect.of(errorLine ?? null),
    });
  }, [errorLine]);

  // Sync project remix highlight lines
  const highlightKey = (highlightLines ?? []).join(',');
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    view.dispatch({
      effects: setRemixLinesEffect.of(highlightLines ?? []),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [highlightKey, value]);

  return (
    <div
      ref={containerRef}
      className={cn(
        'h-full min-h-0 w-full overflow-hidden rounded-input border border-line bg-code-bg',
        className,
      )}
    />
  );
}
