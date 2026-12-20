import { Copy, Play } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { CodeBlock, type CodeNote } from '@/features/editor';
import { Button, Pane } from '@/ui';

export interface ExamplePaneProps {
  code: string;
  expectedOutput: string;
  notes?: CodeNote[];
  runButtonLabel?: string;
  disabled?: boolean;
  isRunning?: boolean;
  onRunExample: () => void;
  onCopyToPractice?: () => void;
  className?: string;
}

export function ExamplePane({
  code,
  expectedOutput,
  notes,
  runButtonLabel = COPY.lesson.exampleRun,
  disabled = false,
  isRunning = false,
  onRunExample,
  onCopyToPractice,
  className,
}: ExamplePaneProps) {
  return (
    <Pane
      variant="example"
      className={className}
      headerRight={
        <Button
          variant="primary"
          size="md"
          disabled={disabled}
          loading={isRunning}
          leftIcon={<Play className="h-3.5 w-3.5" />}
          onClick={onRunExample}
          className="h-9 px-3 text-[13px]"
        >
          {runButtonLabel}
        </Button>
      }
      bodyClassName="flex flex-col gap-3"
    >
      <CodeBlock code={code} notes={notes} />

      <div className="flex flex-col gap-1 rounded-input border border-line bg-bg px-3.5 py-2.5">
        <span className="text-[12px] font-bold text-ink-soft">
          {COPY.lesson.exampleOutputLabel}
        </span>
        <pre className="whitespace-pre-wrap break-words font-mono text-[14px] leading-[1.5] text-ink">
          {expectedOutput}
        </pre>
      </div>

      {onCopyToPractice && (
        <div className="mt-auto flex items-center justify-end pt-1">
          <Button
            variant="secondary"
            size="md"
            leftIcon={<Copy className="h-4 w-4" />}
            onClick={onCopyToPractice}
            className="h-10 px-3.5 text-[14px]"
          >
            {COPY.lesson.exampleCopy}
          </Button>
        </div>
      )}
    </Pane>
  );
}
