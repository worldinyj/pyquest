import { useState, type DragEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  GripVertical,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import type { LessonPuzzle, PuzzleBlockKind } from '@/lib/schema';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';
import { Button, Pane } from '@/ui';

/* ==========================================================================
   03_UXUI SCR-13 & §4.9 PuzzleBoard (③ 실습 영역)
   - 좌측 블록 트레이 / 우측 조립판
   - 블록 유형별 색상 + 문자 배지 병기 (출력=파랑, 변수=보라, 조건=주황, 반복=민트)
   - 드래그앤드롭 + 클릭/탭 대체 입력 + 키보드 ▲/▼/✕ 버튼 완벽 지원
   ========================================================================== */

const BLOCK_KIND_STYLES: Record<
  PuzzleBlockKind,
  { card: string; tag: string }
> = {
  print: {
    card: 'border-pane-example/60 bg-pane-example-tint/55',
    tag: 'bg-pane-example-tint text-pane-example-ink',
  },
  var: {
    card: 'border-pane-explain/60 bg-pane-explain-tint/55',
    tag: 'bg-pane-explain-tint text-pane-explain-ink',
  },
  if: {
    card: 'border-pane-practice/70 bg-pane-practice-tint/65',
    tag: 'bg-pane-practice-tint text-pane-practice-ink',
  },
  loop: {
    card: 'border-pane-result/65 bg-pane-result-tint/60',
    tag: 'bg-pane-result-tint text-pane-result-ink',
  },
  func: {
    card: 'border-accent/70 bg-accent-tint/65',
    tag: 'bg-accent-tint text-accent-ink',
  },
  other: {
    card: 'border-line bg-bg',
    tag: 'bg-bg text-ink-soft',
  },
};

export interface PuzzleBoardProps {
  puzzle: LessonPuzzle;
  trayOrderIds: readonly string[];
  placedIds: readonly string[];
  wrongLineNumber?: number | null;
  soundEnabled?: boolean;
  onChangePlacedIds: (nextPlacedIds: string[]) => void;
  className?: string;
}

export function PuzzleBoard({
  puzzle,
  trayOrderIds,
  placedIds,
  wrongLineNumber = null,
  soundEnabled = true,
  onChangePlacedIds,
  className,
}: PuzzleBoardProps) {
  const [selectedTrayId, setSelectedTrayId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropTargetIdx, setDropTargetIdx] = useState<number | null>(null);

  const blockMap = new Map(puzzle.blocks.map((b) => [b.id, b]));
  const placedSet = new Set(placedIds);
  const availableTrayIds = trayOrderIds.filter((id) => !placedSet.has(id));

  const commit = (next: string[]) => {
    playSfx('click', soundEnabled);
    onChangePlacedIds(next);
  };

  const appendFromTray = (blockId: string) => {
    if (placedSet.has(blockId)) return;
    setSelectedTrayId(null);
    commit([...placedIds, blockId]);
  };

  const insertAt = (blockId: string, targetIndex: number) => {
    const filtered = placedIds.filter((id) => id !== blockId);
    const bounded = Math.max(0, Math.min(filtered.length, targetIndex));
    filtered.splice(bounded, 0, blockId);
    setSelectedTrayId(null);
    commit(filtered);
  };

  const removeFromBoard = (blockId: string) => {
    commit(placedIds.filter((id) => id !== blockId));
  };

  const moveBlock = (index: number, delta: -1 | 1) => {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= placedIds.length) return;
    const next = [...placedIds];
    [next[index], next[nextIdx]] = [next[nextIdx], next[index]];
    commit(next);
  };

  const handleDragStart = (event: DragEvent, blockId: string) => {
    event.dataTransfer.setData('text/plain', blockId);
    event.dataTransfer.effectAllowed = 'move';
    setDraggingId(blockId);
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setDropTargetIdx(null);
  };

  const handleDropOnSlot = (event: DragEvent, targetIndex: number) => {
    event.preventDefault();
    const blockId =
      event.dataTransfer.getData('text/plain') || draggingId;
    setDraggingId(null);
    setDropTargetIdx(null);
    if (!blockId || !blockMap.has(blockId)) return;
    insertAt(blockId, targetIndex);
  };

  const handleDropOnTray = (event: DragEvent) => {
    event.preventDefault();
    const blockId =
      event.dataTransfer.getData('text/plain') || draggingId;
    setDraggingId(null);
    setDropTargetIdx(null);
    if (blockId && placedSet.has(blockId)) {
      removeFromBoard(blockId);
    }
  };

  return (
    <Pane
      variant="practice"
      title={COPY.puzzle.paneTitle}
      headerRight={
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-extrabold tabular-nums text-ink-soft">
            {placedIds.length} / {puzzle.solutionOrder.length}줄
          </span>
          {placedIds.length > 0 && (
            <Button
              variant="ghost"
              size="md"
              className="h-8 min-h-[32px] px-2.5 text-[12px]"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={() => commit([])}
            >
              {COPY.puzzle.clearBoardBtn}
            </Button>
          )}
        </div>
      }
      bodyClassName="flex flex-col gap-2.5 overflow-hidden p-3"
      className={cn('min-h-0', className)}
    >
      {/* Goal strip */}
      <p className="shrink-0 text-[14px] font-bold text-ink">
        🎯 {puzzle.goal}
      </p>

      {/* Split: Left Block Tray / Right Assembly Board */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-2">
        {/* Left: Block Tray */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDropOnTray}
          className="pane-scroll flex min-h-0 flex-col gap-2 overflow-y-auto rounded-input border border-line bg-bg/70 p-2.5"
          aria-label={COPY.puzzle.trayTitle}
        >
          <p className="text-[12px] font-extrabold text-ink-soft">
            {COPY.puzzle.trayTitle}
          </p>

          {availableTrayIds.length === 0 ? (
            <div className="flex flex-1 items-center justify-center rounded-input border border-dashed border-line p-4 text-center text-[13px] font-semibold text-ink-soft">
              모든 블록을 조립판에 올렸어요! 오른쪽에서 순서를 확인하고 제출해 보세요.
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {availableTrayIds.map((id) => {
                const block = blockMap.get(id);
                if (!block) return null;
                const style = BLOCK_KIND_STYLES[block.kind];
                const isSelected = selectedTrayId === id;

                return (
                  <div
                    key={id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, id)}
                    onDragEnd={handleDragEnd}
                    className={cn(
                      'flex items-center gap-2 rounded-input border-2 p-2 transition-transform',
                      style.card,
                      isSelected && 'ring-3 ring-primary',
                      draggingId === id && 'opacity-50',
                    )}
                  >
                    <GripVertical
                      className="h-4 w-4 shrink-0 cursor-grab text-ink-soft"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => appendFromTray(id)}
                      onFocus={() => setSelectedTrayId(id)}
                      className="flex min-h-[36px] min-w-0 flex-1 cursor-pointer flex-col items-start gap-0.5 text-left"
                    >
                      <span className="flex items-center gap-1.5">
                        <span
                          className={cn(
                            'rounded-chip px-1.5 py-0.5 text-[10px] font-extrabold',
                            style.tag,
                          )}
                        >
                          {COPY.puzzle.kindLabels[block.kind]}
                        </span>
                        {block.indent > 0 && (
                          <span className="text-[10px] font-bold text-ink-soft">
                            들여쓰기 ×{block.indent}
                          </span>
                        )}
                      </span>
                      <code className="w-full break-all font-mono text-[14px] font-semibold text-ink">
                        {block.code}
                      </code>
                    </button>
                    <button
                      type="button"
                      aria-label="조립판에 추가"
                      onClick={() => appendFromTray(id)}
                      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-button bg-surface text-primary-ink hover:bg-primary hover:text-on-primary"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Assembly Board */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDropTargetIdx(placedIds.length);
          }}
          onDrop={(e) => handleDropOnSlot(e, placedIds.length)}
          className="pane-scroll flex min-h-0 flex-col gap-2 overflow-y-auto rounded-input border-2 border-dashed border-primary/40 bg-surface p-2.5"
          aria-label={COPY.puzzle.boardTitle}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-extrabold text-primary-ink">
              {COPY.puzzle.boardTitle}
            </p>
            {selectedTrayId && (
              <span className="text-[11px] font-bold text-primary-ink">
                {COPY.puzzle.selectedHint}
              </span>
            )}
          </div>

          {placedIds.length === 0 ? (
            <button
              type="button"
              onClick={() => {
                if (selectedTrayId) appendFromTray(selectedTrayId);
              }}
              className="flex flex-1 cursor-pointer items-center justify-center rounded-input border border-dashed border-line bg-bg/50 p-4 text-center text-[13px] font-semibold text-ink-soft hover:border-primary/50"
            >
              {COPY.puzzle.boardEmptyHint}
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              {placedIds.map((id, idx) => {
                const block = blockMap.get(id);
                if (!block) return null;
                const style = BLOCK_KIND_STYLES[block.kind];
                const isWrongLine = wrongLineNumber === idx + 1;

                return (
                  <div
                    key={id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, id)}
                    onDragEnd={handleDragEnd}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setDropTargetIdx(idx);
                    }}
                    onDrop={(e) => {
                      e.stopPropagation();
                      handleDropOnSlot(e, idx);
                    }}
                    onClick={() => {
                      if (selectedTrayId && !placedSet.has(selectedTrayId)) {
                        insertAt(selectedTrayId, idx);
                      }
                    }}
                    className={cn(
                      'flex items-center gap-1.5 rounded-input border-2 p-1.5 transition-colors',
                      isWrongLine
                        ? 'border-danger bg-danger-tint/60'
                        : style.card,
                      dropTargetIdx === idx && 'ring-2 ring-primary',
                    )}
                    style={{
                      marginLeft: `${block.indent * 16}px`,
                    }}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-chip bg-surface text-[11px] font-extrabold tabular-nums text-ink-soft">
                      {idx + 1}
                    </span>

                    <code className="min-w-0 flex-1 break-all font-mono text-[14px] font-semibold text-ink">
                      {block.code}
                    </code>

                    <div className="flex shrink-0 items-center gap-0.5">
                      <button
                        type="button"
                        aria-label={`${idx + 1}번째 줄 위로 이동`}
                        disabled={idx === 0}
                        onClick={(e) => {
                          e.stopPropagation();
                          moveBlock(idx, -1);
                        }}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-button bg-surface text-ink hover:bg-primary-tint disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`${idx + 1}번째 줄 아래로 이동`}
                        disabled={idx === placedIds.length - 1}
                        onClick={(e) => {
                          e.stopPropagation();
                          moveBlock(idx, 1);
                        }}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-button bg-surface text-ink hover:bg-primary-tint disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`${idx + 1}번째 줄 빼기`}
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromBoard(id);
                        }}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-button bg-surface text-danger-ink hover:bg-danger-tint"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Pane>
  );
}
