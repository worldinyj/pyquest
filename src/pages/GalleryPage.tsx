import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Award,
  Code2,
  GraduationCap,
  Palette,
  Play,
  Sparkles,
} from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { loadLessonByDay } from '@/data/curriculum';
import { CodeBlock, CodeEditor } from '@/features/editor';
import { CertificateModal } from '@/features/graduation/CertificateModal';
import { TurtleCanvas } from '@/features/lesson';
import { useProgressStore } from '@/features/progress/progressStore';
import { pyRunner, type RunResult, type RunnerSnapshot } from '@/features/runner';
import type { Lesson } from '@/lib/schema';
import {
  Button,
  Card,
  Chip,
  Mascot,
  Modal,
  ProgressBar,
  Toast,
  type MascotColor,
  type ToastVariant,
} from '@/ui';

interface GalleryItem {
  lessonId: string;
  code: string;
  savedAt: string;
}

const VALID_MASCOT_COLORS = new Set<MascotColor>([
  'mint',
  'sky',
  'lavender',
  'peach',
  'lemon',
  'berry',
]);

const SAMPLE_PROJECTS = [
  { day: 7, chapterLabel: 'Ch1', title: '자기소개 카드', emoji: '🪪' },
  { day: 42, chapterLabel: 'Ch2', title: '내년 나이 계산기', emoji: '🎂' },
  { day: 84, chapterLabel: 'Ch3', title: '모험 선택 게임', emoji: '🧭' },
  { day: 119, chapterLabel: 'Ch4', title: '숫자 퀴즈 쇼', emoji: '🎤' },
  { day: 147, chapterLabel: 'Ch5', title: '할 일 매니저', emoji: '📝' },
  { day: 175, chapterLabel: 'Ch6', title: '몬스터 도감', emoji: '📚' },
  { day: 210, chapterLabel: 'Ch7', title: '만능 단위 변환기', emoji: '⚙️' },
  { day: 238, chapterLabel: 'Ch8', title: '꿈의 마을 풍경화', emoji: '🏡' },
  { day: 266, chapterLabel: 'Ch9', title: '비밀 보고서 해독기', emoji: '🔐' },
  { day: 294, chapterLabel: 'Ch10', title: '파이 던전 탈출', emoji: '🎮' },
  { day: 322, chapterLabel: 'Ch11', title: '펫 목장 시뮬레이터', emoji: '🐾' },
  { day: 364, chapterLabel: 'Ch12', title: '파이 마스터 포트폴리오', emoji: '🏰' },
] as const;

const DEFAULT_TURTLE_SAMPLE = `import minituttle as t

t.color("#2B7FFF")
t.begin_fill()
for i in range(5):
    t.forward(90)
    t.right(144)
t.end_fill()

t.penup()
t.goto(-70, -60)
t.pendown()
t.color("#22C55E")
t.circle(30)
print("별과 동그라미 완성!")`;

function parseDayFromLessonId(lessonId: string): number | null {
  const match = /^d(\d+)$/.exec(lessonId);
  if (!match) return null;
  const day = Number(match[1]);
  return Number.isInteger(day) && day >= 1 && day <= 365 ? day : null;
}

function formatSavedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${y}.${m}.${d} ${hh}:${mm}`;
}

/**
 * SCR-06 내 작품 갤러리 (T-154)
 * - 저장한 프로젝트 작품 카드 목록 (최신순)
 * - [▶ 다시 실행] Pyodide 라이브 재실행 모달
 * - [코드 보기] CodeBlock 모달
 * - Ch1 Day 7 & Ch2 Day 42 샘플 프로젝트 바로 체험 배너
 */
export function GalleryPage() {
  const navigate = useNavigate();
  const profile = useProgressStore((s) => s.profile);
  const progress = useProgressStore((s) => s.progress);
  const gallery = progress.gallery;

  const [lessonMetaMap, setLessonMetaMap] = useState<Record<string, Lesson>>({});
  const [runnerSnap, setRunnerSnap] = useState<RunnerSnapshot>(() =>
    pyRunner.getSnapshot(),
  );

  // Live rerun modal state
  const [rerunItem, setRerunItem] = useState<GalleryItem | null>(null);
  const [isRerunning, setIsRerunning] = useState(false);
  const [rerunResult, setRerunResult] = useState<RunResult | null>(null);

  // Code view modal state
  const [codeItem, setCodeItem] = useState<GalleryItem | null>(null);

  // Mini Turtle free playground modal state (Step 12, T-125)
  const [turtleOpen, setTurtleOpen] = useState(false);
  const [turtleCode, setTurtleCode] = useState(DEFAULT_TURTLE_SAMPLE);
  const [turtleRunning, setTurtleRunning] = useState(false);
  const [turtleResult, setTurtleResult] = useState<RunResult | null>(null);

  // Day 365 Graduation Certificate modal state (Step 13, T-133)
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [toast, setToast] = useState<{
    open: boolean;
    variant: ToastVariant;
    message: string;
  }>({ open: false, variant: 'info', message: '' });

  const handleRunTurtle = useCallback(async (codeToRun: string) => {
    setTurtleRunning(true);
    try {
      await pyRunner.init();
      const res = await pyRunner.run(codeToRun);
      setTurtleResult(res);
    } finally {
      setTurtleRunning(false);
    }
  }, []);

  const sortedGallery = useMemo(
    () => [...gallery].reverse(),
    [gallery],
  );

  // Subscribe to runner state for Pyodide warmup progress
  useEffect(() => {
    const unsubscribe = pyRunner.subscribe(setRunnerSnap);
    return unsubscribe;
  }, []);

  // Resolve lesson titles for saved gallery entries lazily
  useEffect(() => {
    let cancelled = false;
    const missingDays = new Set<number>();

    for (const entry of gallery) {
      if (lessonMetaMap[entry.lessonId]) continue;
      const day = parseDayFromLessonId(entry.lessonId);
      if (day !== null) missingDays.add(day);
    }

    if (missingDays.size === 0) return;

    void Promise.all(
      Array.from(missingDays).map((day) => loadLessonByDay(day)),
    ).then((loaded) => {
      if (cancelled) return;
      const nextEntries: Record<string, Lesson> = {};
      for (const lesson of loaded) {
        if (lesson) {
          nextEntries[lesson.id] = lesson;
        }
      }
      if (Object.keys(nextEntries).length > 0) {
        setLessonMetaMap((prev) => ({ ...prev, ...nextEntries }));
      }
    });

    return () => {
      cancelled = true;
    };
  }, [gallery, lessonMetaMap]);

  const executeRerun = useCallback(async (item: GalleryItem) => {
    setIsRerunning(true);
    setRerunResult(null);
    try {
      await pyRunner.init();
      const res = await pyRunner.run(item.code);
      setRerunResult(res);
    } finally {
      setIsRerunning(false);
    }
  }, []);

  const handleOpenRerun = useCallback(
    (item: GalleryItem) => {
      setRerunItem(item);
      void executeRerun(item);
    },
    [executeRerun],
  );

  const getDisplayTitle = (lessonId: string): string => {
    const meta = lessonMetaMap[lessonId];
    if (meta) {
      return `Day ${meta.day} · ${meta.project?.showcase.title ?? meta.title}`;
    }
    const day = parseDayFromLessonId(lessonId);
    return day ? `Day ${day} 작품` : lessonId;
  };

  const openSampleOrLesson = (day: number) => {
    const isSample =
      day === 7 ||
      day === 42 ||
      day === 84 ||
      day === 119 ||
      day === 147 ||
      day === 175 ||
      day === 210 ||
      day === 238 ||
      day === 266 ||
      day === 294 ||
      day === 322 ||
      day === 364 ||
      day === 365;
    navigate(`/lesson/${day}`, {
      state: isSample ? { allowSampleProject: true } : undefined,
    });
  };

  const mascotColor: MascotColor =
    profile?.avatarColor && VALID_MASCOT_COLORS.has(profile.avatarColor as MascotColor)
      ? (profile.avatarColor as MascotColor)
      : 'mint';

  const isLoadingPyodide =
    runnerSnap.status === 'loading' || runnerSnap.status === 'idle';

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-[26px] font-extrabold text-ink">
            <Palette className="h-7 w-7 text-primary" aria-hidden="true" />
            <span>{COPY.gallery.title}</span>
          </h1>
          <p className="mt-1 text-[15px] text-ink-soft">
            {COPY.gallery.subtitle}
          </p>
        </div>

        <Chip variant="status" tone="info" icon={<Sparkles className="h-3.5 w-3.5" />}>
          {COPY.gallery.countLabel(gallery.length)}
        </Chip>
      </div>

      {/* Sample Project Quick-Try Banner (Ch1~Ch12 Showcase) */}
      <Card
        padding="md"
        className="flex flex-col gap-3 border-2 border-primary/30 bg-primary-tint/45"
      >
        <div className="flex flex-col gap-1">
          <h2 className="text-[17px] font-extrabold text-primary-ink">
            {COPY.gallery.sampleBannerTitle}
          </h2>
          <p className="text-[14px] text-ink-soft">
            {COPY.gallery.sampleBannerBody}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {SAMPLE_PROJECTS.map((sample) => (
            <Button
              key={sample.day}
              variant="primary"
              size="md"
              onClick={() => openSampleOrLesson(sample.day)}
              className="h-11 px-4 text-[14px]"
            >
              <span aria-hidden="true">{sample.emoji}</span>
              <span>
                {sample.chapterLabel} Day {sample.day} · {sample.title}
              </span>
            </Button>
          ))}
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              setTurtleOpen(true);
              if (!turtleResult) {
                void handleRunTurtle(turtleCode);
              }
            }}
            className="h-11 px-4 text-[14px]"
          >
            🐢 {COPY.turtle.playgroundOpenBtn}
          </Button>
        </div>
      </Card>

      {/* Day 365 Graduation Project & Certificate Banner (Step 13, T-133) */}
      <Card
        padding="md"
        className="flex flex-col gap-3 border-2 border-accent/55 bg-accent-tint/45 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-col gap-1">
          <h2 className="text-[17px] font-extrabold text-accent-ink">
            {COPY.graduation.previewBannerTitle}
          </h2>
          <p className="text-[14px] text-ink-soft">
            {COPY.graduation.previewBannerBody}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="md"
            leftIcon={<GraduationCap className="h-4 w-4" />}
            onClick={() => openSampleOrLesson(365)}
            className="h-11 px-4 text-[14px]"
          >
            {COPY.graduation.openProjectBtn}
          </Button>
          <Button
            variant="secondary"
            size="md"
            leftIcon={<Award className="h-4 w-4" />}
            onClick={() => setCertificateOpen(true)}
            className="h-11 px-4 text-[14px]"
          >
            {COPY.graduation.openCertBtn}
          </Button>
        </div>
      </Card>

      {/* Gallery Grid or Empty State */}
      {sortedGallery.length === 0 ? (
        <Card
          padding="lg"
          className="flex flex-col items-center gap-4 py-12 text-center"
        >
          <Mascot state="idle" color={mascotColor} size="md" />
          <div className="flex flex-col gap-1">
            <h2 className="text-[20px] font-extrabold text-ink">
              {COPY.gallery.emptyTitle}
            </h2>
            <p className="max-w-md text-[15px] text-ink-soft">
              {COPY.gallery.emptyBody}
            </p>
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={() => openSampleOrLesson(7)}
          >
            🪪 Day 7 자기소개 카드 만들어 보기
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {sortedGallery.map((entry, idx) => {
            const title = getDisplayTitle(entry.lessonId);
            const previewLines = entry.code.split('\n').slice(0, 4).join('\n');

            return (
              <Card
                key={`${entry.lessonId}-${entry.savedAt}-${idx}`}
                variant="tile"
                padding="md"
                className="flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-0.5">
                    <h2 className="text-[17px] font-extrabold text-ink">
                      {title}
                    </h2>
                    <span className="text-[12px] font-semibold text-ink-soft">
                      {formatSavedDate(entry.savedAt)}
                    </span>
                  </div>
                  <Chip variant="status" tone="success">
                    🎨 작품
                  </Chip>
                </div>

                <pre className="overflow-hidden rounded-input border border-line bg-code-bg px-3.5 py-2.5 font-mono text-[13px] leading-[1.55] text-ink">
                  {previewLines}
                </pre>

                <div className="mt-auto flex flex-wrap items-center justify-end gap-2 pt-1">
                  <Button
                    variant="secondary"
                    size="md"
                    leftIcon={<Code2 className="h-4 w-4" />}
                    onClick={() => setCodeItem(entry)}
                    className="h-10 min-h-[40px] px-3.5 text-[13px]"
                  >
                    {COPY.gallery.viewCodeBtn}
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    leftIcon={<Play className="h-4 w-4" />}
                    onClick={() => handleOpenRerun(entry)}
                    className="h-10 min-h-[40px] px-3.5 text-[13px]"
                  >
                    {COPY.gallery.rerunBtn}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Live Rerun Modal */}
      <Modal
        open={Boolean(rerunItem)}
        onClose={() => {
          setRerunItem(null);
          setRerunResult(null);
        }}
        title={
          rerunItem
            ? `${COPY.gallery.rerunModalTitle} · ${getDisplayTitle(rerunItem.lessonId)}`
            : COPY.gallery.rerunModalTitle
        }
        className="max-w-xl"
        footer={
          rerunItem && (
            <>
              <Button
                variant="secondary"
                size="md"
                disabled={isRerunning}
                leftIcon={<Play className="h-4 w-4" />}
                onClick={() => void executeRerun(rerunItem)}
              >
                {COPY.gallery.rerunBtn}
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  setRerunItem(null);
                  setRerunResult(null);
                }}
              >
                {COPY.ui.close}
              </Button>
            </>
          )
        }
      >
        <div className="flex flex-col gap-4">
          {isRerunning && (
            <div className="rounded-input border border-line bg-bg p-3.5">
              <ProgressBar
                variant="linear"
                value={isLoadingPyodide ? runnerSnap.progress : 75}
                label={
                  isLoadingPyodide
                    ? COPY.lesson.loadingPython(runnerSnap.progress)
                    : COPY.gallery.runningText
                }
                showPercent={isLoadingPyodide}
                tone="primary"
              />
            </div>
          )}

          {rerunResult && rerunResult.ok && (
            <div className="flex flex-col overflow-hidden rounded-card border-2 border-primary/40 bg-surface">
              <div className="flex items-center gap-1.5 border-b border-line bg-primary-tint/55 px-3.5 py-2 text-[14px] font-extrabold text-primary-ink">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{COPY.project.showcaseTitle}</span>
              </div>
              {rerunResult.turtleCommands && rerunResult.turtleCommands.length > 0 && (
                <div className="border-b border-line p-3">
                  <TurtleCanvas
                    commands={rerunResult.turtleCommands}
                    turtleState={rerunResult.turtleState}
                  />
                </div>
              )}
              <pre className="whitespace-pre-wrap break-words bg-code-bg px-4 py-3 font-mono text-[16px] leading-[1.6] text-ink">
                {rerunResult.stdout || '(출력 없음)'}
              </pre>
            </div>
          )}

          {rerunResult && !rerunResult.ok && (
            <div className="flex items-start gap-2.5 rounded-input border border-danger/40 bg-danger-tint px-3.5 py-3 text-danger-ink">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="text-[14px] font-bold">
                  {rerunResult.stderr?.kidMessage ?? COPY.grader.errorMessage}
                </p>
                {rerunResult.stderr?.tip && (
                  <p className="text-[13px] opacity-90">{rerunResult.stderr.tip}</p>
                )}
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* Code View Modal */}
      <Modal
        open={Boolean(codeItem)}
        onClose={() => setCodeItem(null)}
        title={
          codeItem
            ? `${COPY.gallery.codeModalTitle} · ${getDisplayTitle(codeItem.lessonId)}`
            : COPY.gallery.codeModalTitle
        }
        className="max-w-xl"
        footer={
          codeItem && (
            <>
              {parseDayFromLessonId(codeItem.lessonId) !== null && (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    const day = parseDayFromLessonId(codeItem.lessonId);
                    setCodeItem(null);
                    if (day !== null) openSampleOrLesson(day);
                  }}
                >
                  {COPY.gallery.openLessonBtn}
                </Button>
              )}
              <Button
                variant="primary"
                size="md"
                onClick={() => setCodeItem(null)}
              >
                {COPY.ui.close}
              </Button>
            </>
          )
        }
      >
        {codeItem && <CodeBlock code={codeItem.code} />}
      </Modal>

      {/* Mini Turtle Free Playground Modal (T-125) */}
      <Modal
        open={turtleOpen}
        onClose={() => setTurtleOpen(false)}
        title={COPY.turtle.playgroundTitle}
        className="max-w-3xl"
        footer={
          <>
            <Button
              variant="primary"
              size="md"
              disabled={turtleRunning}
              onClick={() => void handleRunTurtle(turtleCode)}
            >
              {COPY.turtle.playgroundRunBtn}
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setTurtleOpen(false)}
            >
              {COPY.ui.close}
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <p className="text-[14px] text-ink-soft">{COPY.turtle.playgroundDesc}</p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex min-h-[260px] flex-col overflow-hidden rounded-input border border-line">
              <CodeEditor
                value={turtleCode}
                onChange={setTurtleCode}
                onRunShortcut={() => void handleRunTurtle(turtleCode)}
              />
            </div>
            <div className="flex flex-col gap-2">
              {turtleRunning && (
                <ProgressBar
                  variant="linear"
                  value={isLoadingPyodide ? runnerSnap.progress : 75}
                  label={
                    isLoadingPyodide
                      ? COPY.lesson.loadingPython(runnerSnap.progress)
                      : COPY.lesson.runningCode
                  }
                  showPercent={isLoadingPyodide}
                  tone="primary"
                />
              )}
              <TurtleCanvas
                commands={turtleResult?.turtleCommands ?? []}
                turtleState={turtleResult?.turtleState ?? null}
              />
              {turtleResult?.stdout && (
                <pre className="whitespace-pre-wrap rounded-input border border-line bg-code-bg px-3 py-2 font-mono text-[13px] text-ink">
                  {turtleResult.stdout}
                </pre>
              )}
              {turtleResult && !turtleResult.ok && turtleResult.stderr && (
                <p className="rounded-input border border-danger/40 bg-danger-tint px-3 py-2 text-[13px] font-bold text-danger-ink">
                  {turtleResult.stderr.kidMessage}
                </p>
              )}
            </div>
          </div>
        </div>
      </Modal>
      {/* Day 365 Graduation Certificate Modal (T-133) */}
      <CertificateModal
        open={certificateOpen}
        mascotColor={mascotColor}
        data={{
          nickname: profile?.nickname ?? '파이탐험가',
          avatarColor: profile?.avatarColor,
          completedCount: Object.keys(progress.completed).length,
          totalStars: Object.values(progress.completed).reduce(
            (acc, item) => acc + item.stars,
            0,
          ),
          badgeCount: progress.badges.length,
          islandLevel: progress.game.wallet.level,
        }}
        onClose={() => setCertificateOpen(false)}
        onSaved={(format) =>
          setToast({
            open: true,
            variant: 'success',
            message:
              format === 'png'
                ? COPY.graduation.savedPngToast
                : COPY.graduation.savedPdfToast,
          })
        }
      />

      <Toast
        open={toast.open}
        variant={toast.variant}
        message={toast.message}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
