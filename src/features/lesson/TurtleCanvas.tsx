import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Grid3X3, Play } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import type { TurtleCommand, TurtleState } from '@/features/runner/types';
import { cn } from '@/lib/utils';

export interface TurtleCanvasProps {
  commands: TurtleCommand[];
  turtleState?: TurtleState | null;
  className?: string;
}

const LOGICAL_WIDTH = 400;
const LOGICAL_HEIGHT = 270;

function computeTransform(commands: TurtleCommand[], turtleState?: TurtleState | null) {
  let maxAbsX = 180;
  let maxAbsY = 120;

  for (const cmd of commands) {
    if (cmd.type === 'line') {
      maxAbsX = Math.max(maxAbsX, Math.abs(cmd.x1) + 18, Math.abs(cmd.x2) + 18);
      maxAbsY = Math.max(maxAbsY, Math.abs(cmd.y1) + 18, Math.abs(cmd.y2) + 18);
    } else if (cmd.type === 'fill') {
      for (const [px, py] of cmd.points) {
        maxAbsX = Math.max(maxAbsX, Math.abs(px) + 18);
        maxAbsY = Math.max(maxAbsY, Math.abs(py) + 18);
      }
    }
  }
  if (turtleState) {
    maxAbsX = Math.max(maxAbsX, Math.abs(turtleState.x) + 20);
    maxAbsY = Math.max(maxAbsY, Math.abs(turtleState.y) + 20);
  }

  const scaleX = (LOGICAL_WIDTH / 2 - 12) / maxAbsX;
  const scaleY = (LOGICAL_HEIGHT / 2 - 12) / maxAbsY;
  const scale = Math.min(1, scaleX, scaleY);

  const toCanvasX = (x: number) => LOGICAL_WIDTH / 2 + x * scale;
  const toCanvasY = (y: number) => LOGICAL_HEIGHT / 2 - y * scale;

  return { scale, toCanvasX, toCanvasY };
}

function drawTurtlePointer(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  headingDeg: number,
  color: string,
) {
  const rad = (-headingDeg * Math.PI) / 180;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rad);

  // Cute turtle arrow
  ctx.beginPath();
  ctx.moveTo(9, 0);
  ctx.lineTo(-6, -5.5);
  ctx.lineTo(-3, 0);
  ctx.lineTo(-6, 5.5);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

export function TurtleCanvas({
  commands,
  turtleState,
  className,
}: TurtleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showGrid, setShowGrid] = useState(true);
  const [visibleCount, setVisibleCount] = useState<number>(commands.length);
  const [replayNonce, setReplayNonce] = useState(0);

  // Animate replay smoothly when commands change or user clicks "다시 그리기"
  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || commands.length <= 1) {
      setVisibleCount(commands.length);
      return;
    }

    let frameId = 0;
    let current = 0;
    const stepPerFrame = Math.max(1, Math.ceil(commands.length / 45));

    setVisibleCount(0);
    const tick = () => {
      current = Math.min(commands.length, current + stepPerFrame);
      setVisibleCount(current);
      if (current < commands.length) {
        frameId = window.requestAnimationFrame(tick);
      }
    };
    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [commands, replayNonce]);

  const paintCanvas = useCallback(
    (count: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
      const targetW = Math.round(LOGICAL_WIDTH * dpr);
      const targetH = Math.round(LOGICAL_HEIGHT * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const styles = getComputedStyle(document.documentElement);
      const surfaceColor = styles.getPropertyValue('--surface').trim() || '#FFFFFF';
      const lineColor = styles.getPropertyValue('--line').trim() || '#E5E7EB';
      const inkSoft = styles.getPropertyValue('--ink-soft').trim() || '#6B7280';

      // Background
      ctx.fillStyle = surfaceColor;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

      const { scale, toCanvasX, toCanvasY } = computeTransform(commands, turtleState);

      // Optional subtle coordinate grid
      if (showGrid) {
        const step = 40 * scale;
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = LOGICAL_WIDTH / 2; x <= LOGICAL_WIDTH; x += step) {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, LOGICAL_HEIGHT);
        }
        for (let x = LOGICAL_WIDTH / 2 - step; x >= 0; x -= step) {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, LOGICAL_HEIGHT);
        }
        for (let y = LOGICAL_HEIGHT / 2; y <= LOGICAL_HEIGHT; y += step) {
          ctx.moveTo(0, y);
          ctx.lineTo(LOGICAL_WIDTH, y);
        }
        for (let y = LOGICAL_HEIGHT / 2 - step; y >= 0; y -= step) {
          ctx.moveTo(0, y);
          ctx.lineTo(LOGICAL_WIDTH, y);
        }
        ctx.stroke();

        // Center axes
        ctx.strokeStyle = inkSoft;
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.moveTo(0, LOGICAL_HEIGHT / 2);
        ctx.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT / 2);
        ctx.moveTo(LOGICAL_WIDTH / 2, 0);
        ctx.lineTo(LOGICAL_WIDTH / 2, LOGICAL_HEIGHT);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Replay turtle commands up to `count`
      const slice = commands.slice(0, count);
      for (const cmd of slice) {
        if (cmd.type === 'clear') {
          ctx.fillStyle = surfaceColor;
          ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
          continue;
        }
        if (cmd.type === 'fill' && cmd.points.length >= 3) {
          ctx.beginPath();
          const [sx, sy] = cmd.points[0];
          ctx.moveTo(toCanvasX(sx), toCanvasY(sy));
          for (let i = 1; i < cmd.points.length; i += 1) {
            const [px, py] = cmd.points[i];
            ctx.lineTo(toCanvasX(px), toCanvasY(py));
          }
          ctx.closePath();
          ctx.fillStyle = cmd.color;
          ctx.globalAlpha = 0.85;
          ctx.fill();
          ctx.globalAlpha = 1;
          continue;
        }
        if (cmd.type === 'line') {
          ctx.beginPath();
          ctx.moveTo(toCanvasX(cmd.x1), toCanvasY(cmd.y1));
          ctx.lineTo(toCanvasX(cmd.x2), toCanvasY(cmd.y2));
          ctx.strokeStyle = cmd.color;
          ctx.lineWidth = Math.max(1.2, cmd.width * scale);
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
        }
      }

      // Draw turtle cursor at final position when finished
      if (turtleState && count >= commands.length) {
        drawTurtlePointer(
          ctx,
          toCanvasX(turtleState.x),
          toCanvasY(turtleState.y),
          turtleState.heading,
          turtleState.color,
        );
      }

      ctx.restore();
    },
    [commands, turtleState, showGrid],
  );

  useEffect(() => {
    paintCanvas(visibleCount);
  }, [paintCanvas, visibleCount]);

  const handleSavePng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `pyquest-turtle-${new Date().toISOString().slice(0, 10)}.png`;
    a.click();
  };

  if (commands.length === 0 && !turtleState) {
    return (
      <div
        className={cn(
          'flex flex-1 flex-col items-center justify-center rounded-input border border-dashed border-line bg-bg p-4 text-center text-[13px] font-medium text-ink-soft',
          className,
        )}
      >
        <p>{COPY.turtle.emptyHint}</p>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-1 flex-col gap-2', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12px] font-bold text-ink-soft">
          {COPY.turtle.canvasTitle} · {COPY.turtle.commandCount(commands.length)}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            aria-pressed={showGrid}
            className={cn(
              'inline-flex h-7 cursor-pointer items-center gap-1 rounded-[8px] border border-line px-2 text-[11px] font-bold transition-colors',
              showGrid
                ? 'bg-primary-tint text-primary-ink'
                : 'bg-surface text-ink-soft hover:text-ink',
            )}
          >
            <Grid3X3 className="h-3 w-3" aria-hidden="true" />
            <span>{COPY.turtle.gridToggle}</span>
          </button>
          <button
            type="button"
            onClick={() => setReplayNonce((n) => n + 1)}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-[8px] border border-line bg-surface px-2 text-[11px] font-bold text-ink-soft transition-colors hover:text-ink"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            <span>{COPY.turtle.replayBtn}</span>
          </button>
          <button
            type="button"
            onClick={handleSavePng}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-[8px] border border-line bg-surface px-2 text-[11px] font-bold text-ink-soft transition-colors hover:text-ink"
          >
            <Download className="h-3 w-3" aria-hidden="true" />
            <span>{COPY.turtle.savePngBtn}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center overflow-hidden rounded-input border border-line bg-surface p-1">
        <canvas
          ref={canvasRef}
          style={{ width: '100%', maxWidth: `${LOGICAL_WIDTH}px`, aspectRatio: `${LOGICAL_WIDTH} / ${LOGICAL_HEIGHT}` }}
          aria-label={COPY.turtle.canvasTitle}
          className="block rounded-[8px]"
        />
      </div>
    </div>
  );
}
