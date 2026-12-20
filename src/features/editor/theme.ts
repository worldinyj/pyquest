import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { EditorView } from '@codemirror/view';
import { tags } from '@lezer/highlight';

/**
 * 03_UXUI §6 CodeMirror 테마 — tokens.css CSS 변수만 사용 (라이트/다크 자동 대응)
 */
export const pyquestEditorTheme = EditorView.theme({
  '&': {
    height: '100%',
    backgroundColor: 'var(--code-bg)',
    color: 'var(--ink)',
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-code)',
    lineHeight: 'var(--leading-code)',
    borderRadius: 'var(--radius-input)',
  },
  '&.cm-focused': {
    outline: '2px solid var(--primary)',
    outlineOffset: '-1px',
  },
  '.cm-scroller': {
    overflow: 'auto',
    fontFamily: 'var(--font-mono)',
    lineHeight: 'var(--leading-code)',
  },
  '.cm-content': {
    padding: '12px 0',
    caretColor: 'var(--primary)',
  },
  '.cm-line': {
    padding: '0 14px 0 8px',
  },
  '.cm-gutters': {
    backgroundColor: 'var(--code-bg)',
    color: 'var(--ink-soft)',
    borderRight: '1px solid var(--line)',
    paddingLeft: '4px',
    paddingRight: '4px',
    userSelect: 'none',
  },
  '.cm-activeLineGutter': {
    backgroundColor: 'transparent',
    color: 'var(--ink)',
    fontWeight: '700',
  },
  '.cm-activeLine': {
    backgroundColor: 'color-mix(in srgb, var(--primary) 6%, transparent)',
  },
  '.cm-selectionBackground, ::selection': {
    backgroundColor: 'var(--code-selection) !important',
  },
  '.cm-cursor, .cm-dropCursor': {
    borderLeftColor: 'var(--primary)',
    borderLeftWidth: '2.5px',
  },
  '.cm-matchingBracket': {
    backgroundColor: 'var(--primary-tint)',
    color: 'var(--primary-ink)',
    borderRadius: '4px',
  },
  /* 빈칸(____) 노랑 하이라이트 (03_UXUI §4.3) */
  '.cm-pyquest-blank': {
    backgroundColor: 'var(--pane-practice-tint)',
    color: 'var(--pane-practice-ink)',
    borderBottom: '2px solid var(--pane-practice)',
    borderRadius: '4px',
    padding: '0 2px',
    fontWeight: '700',
  },
  /* 프로젝트 remixSlots 바꿀 줄 노랑 하이라이트 (03_UXUI §4.8) */
  '.cm-pyquest-remix-line': {
    backgroundColor: 'color-mix(in srgb, var(--pane-practice-tint) 75%, transparent)',
    boxShadow: 'inset 3px 0 0 var(--pane-practice)',
  },
  /* 오류 줄 마커 & 코랄 밑줄 (03_UXUI §4.3) */
  '.cm-pyquest-error-line': {
    backgroundColor: 'var(--danger-tint)',
    textDecoration: 'underline wavy var(--danger)',
    textUnderlineOffset: '4px',
  },
  '.cm-pyquest-error-gutter': {
    width: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  '.cm-pyquest-error-dot': {
    width: '8px',
    height: '8px',
    borderRadius: '999px',
    backgroundColor: 'var(--danger)',
  },
});

export const pyquestHighlightStyle = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.operatorKeyword], color: 'var(--code-keyword)', fontWeight: '700' },
  { tag: [tags.string, tags.special(tags.string)], color: 'var(--code-string)' },
  { tag: [tags.number, tags.bool, tags.null], color: 'var(--code-number)' },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], color: 'var(--code-comment)', fontStyle: 'italic' },
  { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: 'var(--code-func)', fontWeight: '600' },
  { tag: [tags.variableName, tags.propertyName], color: 'var(--ink)' },
  { tag: [tags.operator, tags.punctuation, tags.paren, tags.squareBracket, tags.brace], color: 'var(--ink-soft)' },
]);

export const pyquestSyntaxTheme = [
  pyquestEditorTheme,
  syntaxHighlighting(pyquestHighlightStyle),
];
