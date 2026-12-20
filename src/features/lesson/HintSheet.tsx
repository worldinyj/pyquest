import { useEffect, useState } from 'react';
import {
  Bot,
  Eye,
  Lightbulb,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { askPieTutor } from '@/features/tutor/tutorClient';
import { TUTOR_MAX_PER_LESSON } from '@/lib/piiMask';
import { cn } from '@/lib/utils';
import { Button, Chip, Mascot, Modal, type MascotColor } from '@/ui';

export interface TutorContextInfo {
  lessonId: string;
  lessonTitle: string;
  lessonGoal: string;
  code: string;
  errorMessage?: string;
  missions: string[];
}

export interface HintSheetProps {
  open: boolean;
  hints: [string, string, string];
  hintsUsed: number;
  mascotColor?: MascotColor;
  tutorContext?: TutorContextInfo;
  onClose: () => void;
  onRevealNextHint: () => void;
  onConfirmRevealSolution: () => void;
}

interface TutorTurn {
  id: string;
  question: string;
  reply: string;
  piiMasked?: boolean;
}

export function HintSheet({
  open,
  hints,
  hintsUsed,
  mascotColor = 'mint',
  tutorContext,
  onClose,
  onRevealNextHint,
  onConfirmRevealSolution,
}: HintSheetProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'hints' | 'tutor'>('hints');
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const [tutorError, setTutorError] = useState<string | null>(null);
  const [turnsByLesson, setTurnsByLesson] = useState<Record<string, TutorTurn[]>>(
    {},
  );
  const [remainingByLesson, setRemainingByLesson] = useState<
    Record<string, number>
  >({});

  const lessonId = tutorContext?.lessonId ?? 'default';
  const turns = turnsByLesson[lessonId] ?? [];
  const remaining =
    remainingByLesson[lessonId] ??
    Math.max(0, TUTOR_MAX_PER_LESSON - turns.length);

  useEffect(() => {
    setTutorError(null);
    if (!open) {
      setActiveTab('hints');
    }
  }, [lessonId, open]);

  const visibleStep = Math.max(1, Math.min(3, hintsUsed));
  const currentHint = hints[visibleStep - 1];
  const hasMoreHints = visibleStep < 3;

  const handleAsk = async (rawQuestion: string) => {
    if (!tutorContext || asking || remaining <= 0) return;
    const trimmed = rawQuestion.trim();
    if (!trimmed) return;

    setAsking(true);
    setTutorError(null);

    try {
      const result = await askPieTutor({
        lessonId: tutorContext.lessonId,
        lessonTitle: tutorContext.lessonTitle,
        lessonGoal: tutorContext.lessonGoal,
        question: trimmed,
        code: tutorContext.code,
        errorMessage: tutorContext.errorMessage,
        missions: tutorContext.missions,
      });

      if (!result.ok) {
        setTutorError(result.error);
        if (typeof result.remaining === 'number') {
          setRemainingByLesson((prev) => ({
            ...prev,
            [lessonId]: result.remaining!,
          }));
        }
        return;
      }

      setQuestion('');
      setTurnsByLesson((prev) => ({
        ...prev,
        [lessonId]: [
          ...(prev[lessonId] ?? []),
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            question: trimmed,
            reply: result.data.reply,
            piiMasked: result.data.piiMasked,
          },
        ],
      }));
      setRemainingByLesson((prev) => ({
        ...prev,
        [lessonId]: result.data.remaining,
      }));
    } finally {
      setAsking(false);
    }
  };

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        variant="bottom"
        title={
          activeTab === 'tutor'
            ? COPY.tutor.tabAskPie
            : COPY.lesson.hintSheetTitle(visibleStep)
        }
        footer={
          activeTab === 'hints' ? (
            <div className="flex w-full items-center justify-between gap-3">
              <div
                className="flex items-center gap-2"
                aria-label={`힌트 ${visibleStep}단계 / 3단계`}
              >
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={cn(
                      'h-2.5 w-2.5 rounded-chip transition-colors',
                      step <= visibleStep ? 'bg-primary' : 'bg-line',
                    )}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                {hasMoreHints ? (
                  <Button
                    variant="primary"
                    size="md"
                    leftIcon={<Lightbulb className="h-4 w-4" />}
                    onClick={onRevealNextHint}
                  >
                    {COPY.lesson.hintNextButton}
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    size="md"
                    leftIcon={<Eye className="h-4 w-4" />}
                    onClick={() => setConfirmOpen(true)}
                  >
                    {COPY.lesson.hintRevealButton}
                  </Button>
                )}
                <Button variant="ghost" size="md" onClick={onClose}>
                  {COPY.ui.close}
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex w-full items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-soft">
                <ShieldCheck className="h-3.5 w-3.5 text-success-ink" aria-hidden="true" />
                <span>{COPY.tutor.noStorageNote}</span>
              </span>
              <Button variant="ghost" size="md" onClick={onClose}>
                {COPY.ui.close}
              </Button>
            </div>
          )
        }
      >
        <div className="flex flex-col gap-4">
          {tutorContext && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <div className="flex items-center gap-1 rounded-button bg-bg p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('hints')}
                  aria-pressed={activeTab === 'hints'}
                  className={cn(
                    'inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[10px] px-3 text-[13px] font-bold transition-colors',
                    activeTab === 'hints'
                      ? 'bg-primary text-on-primary'
                      : 'text-ink-soft hover:text-ink',
                  )}
                >
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  <span>{COPY.tutor.tabHints}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('tutor')}
                  aria-pressed={activeTab === 'tutor'}
                  className={cn(
                    'inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[10px] px-3 text-[13px] font-bold transition-colors',
                    activeTab === 'tutor'
                      ? 'bg-primary text-on-primary'
                      : 'text-ink-soft hover:text-ink',
                  )}
                >
                  <Bot className="h-4 w-4" aria-hidden="true" />
                  <span>{COPY.tutor.tabAskPie}</span>
                </button>
              </div>

              {activeTab === 'tutor' && (
                <Chip
                  variant="status"
                  tone={remaining > 0 ? 'info' : 'warning'}
                >
                  {COPY.tutor.remainingBadge(remaining, TUTOR_MAX_PER_LESSON)}
                </Chip>
              )}
            </div>
          )}

          {activeTab === 'hints' ? (
            <div className="flex items-center gap-4">
              <Mascot state="think" color={mascotColor} size="sm" />
              <p className="flex-1 text-[16px] font-semibold leading-relaxed text-ink">
                {currentHint}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 rounded-input border border-primary/25 bg-primary-tint/45 px-3.5 py-2.5">
                <Mascot
                  state={asking ? 'think' : 'cheer'}
                  color={mascotColor}
                  size="sm"
                />
                <p className="text-[14px] font-semibold leading-snug text-ink">
                  {COPY.tutor.introBanner}
                </p>
              </div>

              {turns.length > 0 && (
                <div className="flex max-h-48 flex-col gap-2.5 overflow-y-auto rounded-input border border-line bg-bg p-3">
                  {turns.map((turn) => (
                    <div key={turn.id} className="flex flex-col gap-1.5">
                      <div className="self-end rounded-input bg-primary px-3 py-1.5 text-[14px] font-semibold text-on-primary">
                        {turn.question}
                      </div>
                      <div className="self-start rounded-input border border-line bg-surface px-3 py-2 text-[14px] font-semibold leading-relaxed text-ink">
                        <div className="mb-1 flex items-center gap-1 text-[11px] font-extrabold text-primary-ink">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          <span>파이 튜터</span>
                        </div>
                        <p className="whitespace-pre-wrap">{turn.reply}</p>
                        {turn.piiMasked && (
                          <p className="mt-1.5 text-[11px] font-medium text-ink-soft">
                            {COPY.tutor.piiMaskedNotice}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {remaining > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {COPY.tutor.quickPrompts.map((promptText) => (
                    <button
                      key={promptText}
                      type="button"
                      disabled={asking}
                      onClick={() => void handleAsk(promptText)}
                      className="cursor-pointer rounded-chip border border-line bg-surface px-3 py-1.5 text-[12px] font-bold text-ink-soft transition-colors hover:border-primary hover:text-primary-ink disabled:opacity-50"
                    >
                      {promptText}
                    </button>
                  ))}
                </div>
              )}

              {tutorError && (
                <p
                  role="alert"
                  className="rounded-input border border-danger/35 bg-danger-tint px-3 py-2 text-[13px] font-bold text-danger-ink"
                >
                  {tutorError}
                </p>
              )}

              {remaining <= 0 ? (
                <p className="rounded-input border border-line bg-bg px-3.5 py-2.5 text-[13px] font-bold text-ink-soft">
                  {COPY.tutor.limitReachedNotice}
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleAsk(question);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    maxLength={300}
                    value={question}
                    disabled={asking}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder={COPY.tutor.inputPlaceholder}
                    aria-label={COPY.tutor.tabAskPie}
                    className="h-11 flex-1 rounded-input border border-line bg-bg px-3.5 text-[14px] text-ink"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    loading={asking}
                    disabled={asking || question.trim().length === 0}
                    leftIcon={<Send className="h-4 w-4" />}
                  >
                    {asking ? COPY.tutor.thinkingText : COPY.tutor.sendBtn}
                  </Button>
                </form>
              )}
            </div>
          )}
        </div>
      </Modal>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        variant="center"
        title={COPY.lesson.revealModalTitle}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
              {COPY.lesson.revealModalCancel}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setConfirmOpen(false);
                onClose();
                onConfirmRevealSolution();
              }}
            >
              {COPY.lesson.revealModalConfirm}
            </Button>
          </>
        }
      >
        <p className="text-[16px] leading-relaxed text-ink">
          {COPY.lesson.revealModalBody}
        </p>
      </Modal>
    </>
  );
}
