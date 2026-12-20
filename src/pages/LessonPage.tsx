import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { COPY } from '@/data/copy.ko';
import { loadLessonByDay } from '@/data/curriculum';
import { getPuzzleById, PUZZLE_LESSONS } from '@/data/puzzles';
import { SHOP_ITEMS } from '@/data/shop';
import { applyQuestEvent } from '@/features/game/questEngine';
import { gradeLesson, type MissionGradeResult } from '@/features/grader';
import {
  ActionBar,
  ExamplePane,
  ExplainPane,
  HintSheet,
  LessonHeader,
  LessonLayout,
  PracticePane,
  ResultPane,
  useLessonSession,
} from '@/features/lesson';
import { CertificateModal } from '@/features/graduation/CertificateModal';
import { LessonCompleteModal } from '@/features/lesson/LessonCompleteModal';
import {
  applyRemixOptionToCode,
  gradeProjectRun,
  saveProjectToGallery,
} from '@/features/project/projectEngine';
import {
  assemblePuzzleCode,
  getShuffledBlockIds,
  gradePuzzleRun,
} from '@/features/puzzle/parsonsGrader';
import { PuzzleBoard } from '@/features/puzzle/PuzzleBoard';
import { useAuthStore } from '@/features/auth/authStore';
import { useProgressStore } from '@/features/progress/progressStore';
import {
  completeLessonProgress,
  type CompleteLessonOutcome,
} from '@/features/progress/rewards';
import { pyRunner, type RunnerSnapshot } from '@/features/runner';
import { syncMySquadsAfterLesson } from '@/features/squad';
import { SpotlightTour, useTourStore, type LessonTourMobileTab } from '@/features/tour';
import type { Lesson } from '@/lib/schema';
import { playSfx } from '@/lib/sfx';
import {
  Button,
  Card,
  Mascot,
  Toast,
  type MascotColor,
  type ToastVariant,
} from '@/ui';

const VALID_MASCOT_COLORS = new Set<MascotColor>([
  'mint',
  'sky',
  'lavender',
  'peach',
  'lemon',
  'berry',
]);

const SAMPLE_PROJECT_DAYS = new Set<number>([7, 42, 84, 119, 147, 175, 210, 238, 266, 294, 322, 364, 365]);

function resolveMascotColor(color?: string): MascotColor {
  if (color && VALID_MASCOT_COLORS.has(color as MascotColor)) {
    return color as MascotColor;
  }
  return 'mint';
}

export function LessonPage() {
  const { day: dayParam, puzzleId } = useParams<{
    day?: string;
    puzzleId?: string;
  }>();
  const location = useLocation();
  const navigate = useNavigate();
  const isStandalonePuzzleRoute = Boolean(puzzleId);
  const dayNum = Number(dayParam);

  // 갤러리에서 '샘플 프로젝트 바로 체험'으로 진입한 경우에만 Day 7/42 순서 잠금 예외 허용
  const allowSampleProject =
    Boolean(
      (location.state as { allowSampleProject?: boolean } | null)
        ?.allowSampleProject,
    ) && SAMPLE_PROJECT_DAYS.has(dayNum);

  const profile = useProgressStore((s) => s.profile);
  const progress = useProgressStore((s) => s.progress);
  const saveDraft = useProgressStore((s) => s.saveDraft);
  const updateProgress = useProgressStore((s) => s.updateProgress);

  const session = useLessonSession();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loadingLesson, setLoadingLesson] = useState(true);
  const [runnerSnap, setRunnerSnap] = useState<RunnerSnapshot>(() =>
    pyRunner.getSnapshot(),
  );
  const [hintOpen, setHintOpen] = useState(false);
  const [missionGrades, setMissionGrades] = useState<MissionGradeResult[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [earnedStars, setEarnedStars] = useState<number>(0);
  const [completeOutcome, setCompleteOutcome] = useState<{
    stars: 1 | 2 | 3;
    outcome: CompleteLessonOutcome;
  } | null>(null);
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [forcedMobileTab, setForcedMobileTab] = useState<LessonTourMobileTab | null>(null);
  const [hasViewedExample, setHasViewedExample] = useState(false);
  const [hasEditedCode, setHasEditedCode] = useState(false);
  const [savedThisSession, setSavedThisSession] = useState(false);
  const [comboCount, setComboCount] = useState(0);
  const [puzzleTrayIds, setPuzzleTrayIds] = useState<string[]>([]);
  const [puzzlePlacedIds, setPuzzlePlacedIds] = useState<string[]>([]);
  const [puzzleWrongLine, setPuzzleWrongLine] = useState<number | null>(null);
  const [toast, setToast] = useState<{
    open: boolean;
    variant: ToastVariant;
    message: string;
  }>({ open: false, variant: 'info', message: '' });

  const isExecutingRef = useRef(false);
  const hadErrorBeforeRunRef = useRef(false);

  const showToast = useCallback((variant: ToastVariant, message: string) => {
    setToast({ open: true, variant, message });
  }, []);

  // T-076 순서 잠금 가드: day > currentDay면 /lesson/currentDay로 리다이렉트 (샘플 체험 / 코드 퍼즐 제외)
  useEffect(() => {
    if (
      !isStandalonePuzzleRoute &&
      !allowSampleProject &&
      Number.isInteger(dayNum) &&
      dayNum >= 1 &&
      dayNum <= 365 &&
      dayNum > progress.currentDay
    ) {
      navigate(`/lesson/${progress.currentDay}`, { replace: true });
    }
  }, [
    isStandalonePuzzleRoute,
    dayNum,
    progress.currentDay,
    allowSampleProject,
    navigate,
  ]);

  // Subscribe & warm up Pyodide Web Worker
  useEffect(() => {
    const unsubscribe = pyRunner.subscribe(setRunnerSnap);
    void pyRunner.init().catch(() => {
      // Handled gracefully in ResultPane / Runner status
    });
    return unsubscribe;
  }, []);

  // Load lesson by day or standalone puzzleId & restore saved draft (T-058, T-163)
  useEffect(() => {
    let cancelled = false;
    setLoadingLesson(true);
    setHintOpen(false);
    setCompleteOutcome(null);
    setMissionGrades([]);
    setFeedback(null);
    setEarnedStars(0);
    setHasViewedExample(false);
    setHasEditedCode(false);
    setSavedThisSession(false);
    setPuzzleWrongLine(null);

    const initLoadedLesson = (loaded: Lesson | null) => {
      if (cancelled) return;
      setLesson(loaded);
      setLoadingLesson(false);

      if (!loaded) return;
      if (loaded.type === 'puzzle' && loaded.puzzle) {
        const seedVal = loaded.day * 7919 + loaded.id.length * 131;
        setPuzzleTrayIds(getShuffledBlockIds(loaded.puzzle, seedVal));
        setPuzzlePlacedIds([]);
        useLessonSession.getState().startSession(loaded.id, '', []);
      } else {
        setPuzzleTrayIds([]);
        setPuzzlePlacedIds([]);
        const savedDraft = useProgressStore.getState().progress.drafts[loaded.id];
        const initialCode =
          savedDraft !== undefined ? savedDraft : loaded.practice.starterCode;
        useLessonSession
          .getState()
          .startSession(loaded.id, initialCode, loaded.practice.stdinSample);
      }
    };

    if (isStandalonePuzzleRoute && puzzleId) {
      initLoadedLesson(getPuzzleById(puzzleId) ?? null);
      return () => {
        cancelled = true;
      };
    }

    if (
      !Number.isInteger(dayNum) ||
      dayNum < 1 ||
      dayNum > 365 ||
      (!allowSampleProject && dayNum > progress.currentDay)
    ) {
      setLesson(null);
      setLoadingLesson(false);
      return;
    }

    void loadLessonByDay(dayNum).then(initLoadedLesson);

    return () => {
      cancelled = true;
    };
  }, [
    isStandalonePuzzleRoute,
    puzzleId,
    dayNum,
    progress.currentDay,
    allowSampleProject,
  ]);

  const handleCodeChange = useCallback(
    (nextCode: string) => {
      useLessonSession.getState().setCode(nextCode);
      setHasEditedCode(true);
      setSavedThisSession(false);
      if (lesson) {
        saveDraft(lesson.id, nextCode);
      }
    },
    [lesson, saveDraft],
  );

  const handlePickRemixOption = useCallback(
    (line: number, option: string) => {
      const currentCode = useLessonSession.getState().code;
      const nextCode = applyRemixOptionToCode(currentCode, line, option);
      if (nextCode !== currentCode) {
        handleCodeChange(nextCode);
      }
    },
    [handleCodeChange],
  );

  // First-visit interactive spotlight walkthrough for the 4-pane lesson screen
  useEffect(() => {
    if (!lesson || loadingLesson) return;
    const timer = window.setTimeout(() => {
      useTourStore.getState().startIfFirstVisit('lesson');
    }, 550);
    return () => window.clearTimeout(timer);
  }, [lesson?.id, loadingLesson]);

  const handleRunExample = useCallback(async () => {
    if (!lesson || isExecutingRef.current) return;
    isExecutingRef.current = true;
    setHasViewedExample(true);
    setMissionGrades([]);
    setFeedback(null);
    useLessonSession.getState().setStatus('running');

    try {
      const sourceCode =
        (lesson.type === 'project' || lesson.type === 'graduation') &&
        lesson.project
          ? lesson.project.baseCode
          : lesson.example.code;
      const res = await pyRunner.run(sourceCode, {
        stdin: lesson.practice.stdinSample ?? [],
      });
      useLessonSession.getState().setRunResult({
        output: res.stdout,
        isExampleRun: true,
        error: res.stderr ?? null,
        status: res.ok ? 'success' : res.timedOut ? 'timeout' : 'error',
        turtleCommands: res.turtleCommands ?? [],
        turtleState: res.turtleState ?? null,
      });
      if (res.ok) {
        updateProgress((prev) =>
          applyQuestEvent(prev, { type: 'run.success', amount: 1 }).nextProgress,
        );
      }
    } finally {
      isExecutingRef.current = false;
    }
  }, [lesson, updateProgress]);

  const handleCopyExample = useCallback(() => {
    if (!lesson) return;
    const sourceCode =
      (lesson.type === 'project' || lesson.type === 'graduation') &&
      lesson.project
        ? lesson.project.baseCode
        : lesson.example.code;
    handleCodeChange(sourceCode);
    setHasViewedExample(true);
    showToast('info', COPY.lesson.exampleCopiedToast);
  }, [lesson, handleCodeChange, showToast]);

  const handleRunPractice = useCallback(async () => {
    if (!lesson || isExecutingRef.current) return;
    isExecutingRef.current = true;
    setFeedback(null);
    useLessonSession.getState().setStatus('running');

    try {
      const { code, stdin } = useLessonSession.getState();
      const runnableCode =
        lesson.type === 'puzzle' && lesson.puzzle
          ? assemblePuzzleCode(lesson.puzzle, puzzlePlacedIds)
          : code;
      const res = await pyRunner.run(runnableCode, { stdin });
      useLessonSession.getState().setRunResult({
        output: res.stdout,
        isExampleRun: false,
        error: res.stderr ?? null,
        status: res.ok ? 'success' : res.timedOut ? 'timeout' : 'error',
        turtleCommands: res.turtleCommands ?? [],
        turtleState: res.turtleState ?? null,
      });

      if (res.ok) {
        const fixedError = hadErrorBeforeRunRef.current;
        hadErrorBeforeRunRef.current = false;
        // 레슨 중에는 게임 팝업 없이 조용히 퀘스트 진행만 누적 (T-153)
        updateProgress((prev) => {
          let next = applyQuestEvent(prev, {
            type: 'run.success',
            amount: 1,
          }).nextProgress;
          if (fixedError) {
            next = applyQuestEvent(next, {
              type: 'error.fixed',
              amount: 1,
            }).nextProgress;
          }
          return next;
        });
      } else {
        hadErrorBeforeRunRef.current = true;
        setComboCount(0);
      }
    } finally {
      isExecutingRef.current = false;
    }
  }, [lesson, puzzlePlacedIds, updateProgress]);

  const handleSubmit = useCallback(async () => {
    if (!lesson || isExecutingRef.current) return;
    isExecutingRef.current = true;
    useLessonSession.getState().setStatus('running');

    try {
      const state = useLessonSession.getState();
      const isProject =
        (lesson.type === 'project' || lesson.type === 'graduation') &&
        Boolean(lesson.project);
      const isPuzzle = lesson.type === 'puzzle' && Boolean(lesson.puzzle);

      let grade: Awaited<ReturnType<typeof gradeLesson>>;
      if (isPuzzle && lesson.puzzle) {
        const assembled = assemblePuzzleCode(lesson.puzzle, puzzlePlacedIds);
        const runRes = await pyRunner.run(assembled, { stdin: state.stdin });
        const pzGrade = gradePuzzleRun({
          puzzle: lesson.puzzle,
          placedIds: puzzlePlacedIds,
          runResult: runRes,
          hintsUsed: state.hintsUsed,
          revealedSolution: state.revealedSolution,
        });
        setPuzzleWrongLine(pzGrade.wrongLineNumber);
        grade = pzGrade;
      } else if (isProject) {
        grade = gradeProjectRun({
          lesson,
          code: state.code,
          runResult: await pyRunner.run(state.code, { stdin: state.stdin }),
          hintsUsed: state.hintsUsed,
          revealedSolution: state.revealedSolution,
        });
      } else {
        grade = await gradeLesson({
          lesson,
          code: state.code,
          stdin: state.stdin,
          hintsUsed: state.hintsUsed,
          revealedSolution: state.revealedSolution,
        });
      }

      setMissionGrades(grade.missions);
      setFeedback(grade.feedback);
      setEarnedStars(grade.stars);

      if (!grade.runResult.ok) {
        hadErrorBeforeRunRef.current = true;
        setComboCount(0);
        useLessonSession.getState().setRunResult({
          output: grade.runResult.stdout,
          isExampleRun: false,
          error: grade.runResult.stderr ?? null,
          status: grade.runResult.timedOut ? 'timeout' : 'error',
          turtleCommands: grade.runResult.turtleCommands ?? [],
          turtleState: grade.runResult.turtleState ?? null,
        });
        return;
      }

      const fixedError = hadErrorBeforeRunRef.current;
      hadErrorBeforeRunRef.current = false;

      useLessonSession.getState().setRunResult({
        output: grade.runResult.stdout,
        isExampleRun: false,
        error: null,
        status: grade.allPassed ? 'passed' : 'partial',
        turtleCommands: grade.runResult.turtleCommands ?? [],
        turtleState: grade.runResult.turtleState ?? null,
      });
      useLessonSession
        .getState()
        .setMissionResults(grade.missionMap, grade.allPassed);

      if (grade.allPassed && grade.stars > 0) {
        const nextCombo = comboCount + 1;
        setComboCount(nextCombo);
        const starsValue = grade.stars as 1 | 2 | 3;
        const durationSec = state.startedAt
          ? Math.max(1, Math.round((Date.now() - state.startedAt) / 1000))
          : 0;

        const withErrorEvent = fixedError
          ? applyQuestEvent(useProgressStore.getState().progress, {
              type: 'error.fixed',
              amount: 1,
            }).nextProgress
          : useProgressStore.getState().progress;

        const baseProgress =
          lesson.type === 'puzzle'
            ? applyQuestEvent(withErrorEvent, {
                type: 'puzzle.completed',
                amount: 1,
                meta: { lessonId: lesson.id, stars: starsValue },
              }).nextProgress
            : withErrorEvent;

        const wasAlreadyCompleted = Boolean(baseProgress.completed[lesson.id]);
        const outcome = completeLessonProgress(baseProgress, {
          lesson,
          stars: starsValue,
          hintsUsed: state.hintsUsed,
          durationSec,
          comboCount: nextCombo,
        });

        updateProgress(() => outcome.nextProgress);
        const signedInUser = useAuthStore.getState().user;
        if (signedInUser) {
          void syncMySquadsAfterLesson({
            uid: signedInUser.uid,
            profile: useProgressStore.getState().profile,
            progress: outcome.nextProgress,
            completedDay: lesson.day,
            lessonTitle: lesson.title,
            stars: starsValue,
            isProject: lesson.type === 'project' || lesson.type === 'graduation',
            isFirstCompletion: !wasAlreadyCompleted,
          });
        }
        setCompleteOutcome({
          stars: starsValue,
          outcome,
        });
      } else {
        setComboCount(0);
      }
    } finally {
      isExecutingRef.current = false;
    }
  }, [lesson, puzzlePlacedIds, comboCount, updateProgress]);

  const handleSaveToGallery = useCallback(() => {
    if (!lesson) return;
    const code = useLessonSession.getState().code;
    let coinsAwarded = 0;

    updateProgress((prev) => {
      const outcome = saveProjectToGallery(prev, lesson, code);
      coinsAwarded = outcome.coinsAwarded;
      return outcome.nextProgress;
    });

    setSavedThisSession(true);
    if (coinsAwarded > 0) {
      playSfx('coin', useProgressStore.getState().progress.settings.sound);
    }
    showToast('success', COPY.project.savedBonusToast(coinsAwarded));
  }, [lesson, updateProgress, showToast]);

  const handleReset = useCallback(() => {
    if (!lesson) return;
    if (lesson.type === 'puzzle' && lesson.puzzle) {
      setPuzzlePlacedIds([]);
      setPuzzleWrongLine(null);
      useLessonSession.getState().resetSession('', []);
    } else {
      useLessonSession
        .getState()
        .resetSession(lesson.practice.starterCode, lesson.practice.stdinSample);
      saveDraft(lesson.id, lesson.practice.starterCode);
    }
    setMissionGrades([]);
    setFeedback(null);
    setEarnedStars(0);
    setSavedThisSession(false);
    showToast('info', COPY.lesson.resetToast);
  }, [lesson, saveDraft, showToast]);

  const handleOpenHint = useCallback(() => {
    if (useLessonSession.getState().hintsUsed === 0) {
      useLessonSession.getState().useHint();
    }
    setHintOpen(true);
  }, []);

  const handleRevealSolution = useCallback(() => {
    if (!lesson) return;
    useLessonSession.getState().markSolutionRevealed();
    if (lesson.type === 'puzzle' && lesson.puzzle) {
      setPuzzlePlacedIds([...lesson.puzzle.solutionOrder]);
      setPuzzleWrongLine(null);
      setHasEditedCode(true);
      showToast('info', COPY.puzzle.solutionAppliedToast);
      return;
    }
    handleCodeChange(lesson.practice.solution);
    showToast('info', COPY.lesson.revealAppliedToast);
  }, [lesson, handleCodeChange, showToast]);

  const alreadyCompleted = Boolean(lesson && progress.completed[lesson.id]);
  const canGoNext = Boolean(
    lesson && (session.status === 'passed' || alreadyCompleted),
  );

  const handleNextLesson = useCallback(async () => {
    if (!lesson || !canGoNext) return;
    setCompleteOutcome(null);

    if (isStandalonePuzzleRoute) {
      const idx = PUZZLE_LESSONS.findIndex((p) => p.id === lesson.id);
      const nextPuzzle = idx >= 0 ? PUZZLE_LESSONS[idx + 1] : undefined;
      if (!nextPuzzle) {
        navigate('/puzzles');
        return;
      }
      navigate(`/puzzle/${nextPuzzle.id}`);
      return;
    }

    const nextDay = lesson.day + 1;
    const nextLesson = await loadLessonByDay(nextDay);
    if (!nextLesson) {
      showToast('success', COPY.lesson.noMoreLessonToast);
      return;
    }
    navigate(`/lesson/${nextDay}`);
  }, [lesson, canGoNext, isStandalonePuzzleRoute, navigate, showToast]);

  // Global keyboard shortcuts (03_UXUI §4.6)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        if (event.shiftKey) {
          void handleSubmit();
        } else {
          void handleRunPractice();
        }
        return;
      }

      if (event.altKey && (event.key === 'h' || event.key === 'H')) {
        event.preventDefault();
        setHintOpen((prev) => {
          if (!prev && useLessonSession.getState().hintsUsed === 0) {
            useLessonSession.getState().useHint();
          }
          return !prev;
        });
        return;
      }

      if (event.altKey && event.key === 'ArrowRight' && canGoNext) {
        event.preventDefault();
        void handleNextLesson();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleRunPractice, handleSubmit, handleNextLesson, canGoNext]);

  if (loadingLesson) {
    return <div className="min-h-screen bg-bg" aria-busy="true" />;
  }

  if (!lesson) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-bg p-6 text-ink">
        <Card padding="lg" className="flex max-w-md flex-col items-center gap-4 text-center">
          <Mascot
            state="think"
            color={resolveMascotColor(profile?.avatarColor)}
            size="md"
          />
          <h1 className="text-[22px] font-bold">{COPY.lesson.notFoundTitle}</h1>
          <p className="text-[15px] text-ink-soft">{COPY.lesson.notFoundBody}</p>
          <div className="flex items-center gap-2 pt-2">
            <Button variant="primary" onClick={() => navigate('/lesson/1')}>
              {COPY.lesson.goToDay1}
            </Button>
            <Button variant="secondary" onClick={() => navigate('/')}>
              {COPY.lesson.backHome}
            </Button>
          </div>
        </Card>
      </main>
    );
  }

  const isProjectLesson =
    (lesson.type === 'project' || lesson.type === 'graduation') &&
    Boolean(lesson.project);
  const isGraduationLesson = lesson.type === 'graduation';
  const isPuzzleLesson = lesson.type === 'puzzle' && Boolean(lesson.puzzle);
  const isLoadingPython =
    runnerSnap.status === 'loading' || runnerSnap.status === 'idle';
  const isRunning = session.status === 'running';
  const effectiveStatus =
    isLoadingPython && session.status === 'idle' ? 'loading' : session.status;

  const currentStep =
    session.status === 'passed' ||
    session.status === 'partial' ||
    session.status === 'success' ||
    session.status === 'error' ||
    session.status === 'timeout'
      ? 3
      : hasEditedCode
        ? 2
        : hasViewedExample
          ? 1
          : 0;

  const showInputTab =
    !isPuzzleLesson &&
    (Boolean(lesson.practice.stdinSample?.length) ||
      session.code.includes('input('));

  const showCanvasTab =
    lesson.project?.showcase.kind === 'canvas' ||
    session.code.includes('minituttle') ||
    session.code.includes('miniturtle') ||
    session.turtleCommands.length > 0;

  const mascotColor = resolveMascotColor(profile?.avatarColor);
  const canSaveShowcase =
    isProjectLesson &&
    !session.isExampleRun &&
    (session.status === 'success' ||
      session.status === 'passed' ||
      session.status === 'partial');

  return (
    <>
      <LessonLayout
        forcedMobileTab={forcedMobileTab}
        header={
          <LessonHeader
            day={lesson.day}
            title={lesson.title}
            currentStep={currentStep}
            startedAt={session.startedAt}
            dailyGoalMin={progress.settings.dailyGoalMin ?? 10}
            alreadyCompleted={alreadyCompleted}
            onOpenGuide={() => {
              playSfx('click', progress.settings.sound);
              useTourStore.getState().startTour('lesson');
            }}
          />
        }
        explainPane={
          <ExplainPane
            goal={lesson.goal}
            blocks={lesson.explain.blocks}
            project={isProjectLesson ? lesson.project : undefined}
            className="h-full"
          />
        }
        examplePane={
          <ExamplePane
            code={
              isProjectLesson && lesson.project
                ? lesson.project.baseCode
                : lesson.example.code
            }
            expectedOutput={
              isPuzzleLesson && lesson.puzzle
                ? lesson.puzzle.expectedOutput
                : lesson.example.expectedOutput
            }
            notes={lesson.example.notes}
            runButtonLabel={
              isProjectLesson
                ? COPY.project.viewOriginalBtn
                : COPY.lesson.exampleRun
            }
            disabled={isLoadingPython || isRunning}
            isRunning={isRunning && session.isExampleRun}
            onRunExample={() => void handleRunExample()}
            onCopyToPractice={isPuzzleLesson ? undefined : handleCopyExample}
            className="h-full"
          />
        }
        practicePane={
          isPuzzleLesson && lesson.puzzle ? (
            <PuzzleBoard
              puzzle={lesson.puzzle}
              trayOrderIds={puzzleTrayIds}
              placedIds={puzzlePlacedIds}
              wrongLineNumber={puzzleWrongLine}
              soundEnabled={progress.settings.sound}
              onChangePlacedIds={(nextIds) => {
                setPuzzlePlacedIds(nextIds);
                setPuzzleWrongLine(null);
                setHasEditedCode(true);
              }}
              className="h-full"
            />
          ) : (
            <PracticePane
              instruction={lesson.practice.instruction}
              code={session.code}
              missions={lesson.practice.missions}
              missionResults={session.missionResults}
              comboCount={comboCount}
              errorLine={session.error?.line}
              isProject={isProjectLesson}
              remixSlots={isProjectLesson ? lesson.project?.remixSlots : undefined}
              onPickRemixOption={
                isProjectLesson ? handlePickRemixOption : undefined
              }
              onChangeCode={handleCodeChange}
              onRunShortcut={() => void handleRunPractice()}
              onSubmitShortcut={() => void handleSubmit()}
              className="h-full"
            />
          )
        }
        resultPane={
          <ResultPane
            status={effectiveStatus}
            output={session.output}
            isExampleRun={session.isExampleRun}
            error={session.error}
            missionGrades={missionGrades}
            feedback={feedback}
            earnedStars={earnedStars}
            runnerProgress={runnerSnap.progress}
            showInputTab={showInputTab}
            showCanvasTab={showCanvasTab}
            turtleCommands={session.turtleCommands}
            turtleState={session.turtleState}
            stdinText={session.stdin.join('\n')}
            mascotColor={mascotColor}
            projectShowcase={
              isProjectLesson && lesson.project
                ? {
                    title: lesson.project.showcase.title,
                    saved: savedThisSession,
                    canSave: canSaveShowcase,
                    onSave: handleSaveToGallery,
                  }
                : undefined
            }
            onChangeStdinText={(next) =>
              useLessonSession
                .getState()
                .setStdin(next.length === 0 ? [] : next.split('\n'))
            }
            onClearOutput={() => {
              useLessonSession.getState().setRunResult({
                output: '',
                isExampleRun: false,
                error: null,
                status: 'idle',
                turtleCommands: [],
                turtleState: null,
              });
              setMissionGrades([]);
              setFeedback(null);
            }}
            className="h-full"
          />
        }
        actionBar={
          <ActionBar
            hintsUsed={session.hintsUsed}
            highlightHint={session.status === 'partial'}
            isLoadingPython={isLoadingPython}
            isRunning={isRunning}
            canGoNext={canGoNext}
            onOpenHint={handleOpenHint}
            onReset={handleReset}
            onRun={() => void handleRunPractice()}
            onSubmit={() => void handleSubmit()}
            onNext={() => void handleNextLesson()}
          />
        }
      />

      <HintSheet
        open={hintOpen}
        hints={lesson.practice.hints}
        hintsUsed={session.hintsUsed}
        mascotColor={mascotColor}
        tutorContext={{
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          lessonGoal: lesson.goal,
          code: session.code,
          errorMessage: session.error?.kidMessage,
          missions: lesson.practice.missions.map((m) => m.label),
        }}
        onClose={() => setHintOpen(false)}
        onRevealNextHint={() => useLessonSession.getState().useHint()}
        onConfirmRevealSolution={handleRevealSolution}
      />

      {completeOutcome && (
        <LessonCompleteModal
          open={Boolean(completeOutcome)}
          day={lesson.day}
          lessonTitle={lesson.title}
          stars={completeOutcome.stars}
          streakCount={completeOutcome.outcome.nextProgress.streak.count}
          shieldUsed={completeOutcome.outcome.shieldUsed}
          newBadgeIds={completeOutcome.outcome.newBadges}
          lessonsCompletedToday={completeOutcome.outcome.lessonsCompletedToday}
          reward={completeOutcome.outcome.reward}
          newlyCompletedQuestIds={completeOutcome.outcome.newlyCompletedQuestIds}
          earnedChests={completeOutcome.outcome.earnedChests}
          unlockedRegionId={completeOutcome.outcome.unlockedRegionId}
          updatedProgress={completeOutcome.outcome.nextProgress}
          soundEnabled={progress.settings.sound}
          canAffordNewItem={SHOP_ITEMS.some(
            (item) =>
              (completeOutcome.outcome.nextProgress.game.inventory[item.id] ?? 0) === 0 &&
              completeOutcome.outcome.nextProgress.game.wallet.coins >= item.price,
          )}
          mascotColor={mascotColor}
          onClose={() => setCompleteOutcome(null)}
          onGoHome={() => {
            setCompleteOutcome(null);
            navigate('/');
          }}
          onGoIsland={() => {
            setCompleteOutcome(null);
            navigate('/island');
          }}
          onGoNextLesson={() => void handleNextLesson()}
          onOpenCertificate={
            isGraduationLesson
              ? () => {
                  setCompleteOutcome(null);
                  setCertificateOpen(true);
                }
              : undefined
          }
        />
      )}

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
          showToast(
            'success',
            format === 'png'
              ? COPY.graduation.savedPngToast
              : COPY.graduation.savedPdfToast,
          )
        }
      />

      <Toast
        open={toast.open}
        variant={toast.variant}
        message={toast.message}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />

      <SpotlightTour
        tourId="lesson"
        onRequestMobileTab={(tab) => setForcedMobileTab(tab)}
      />
    </>
  );
}
