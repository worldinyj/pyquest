import { create } from 'zustand';
import type { TurtleCommand, TurtleState } from '@/features/runner/types';

export type LessonSessionStatus =
  | 'idle'
  | 'loading'
  | 'running'
  | 'success'
  | 'error'
  | 'timeout'
  | 'partial'
  | 'passed';

export interface LessonSessionError {
  type: string;
  line?: number;
  kidMessage: string;
  tip?: string;
}

interface LessonSessionState {
  lessonId: string | null;
  code: string;
  stdin: string[];
  status: LessonSessionStatus;
  output: string;
  turtleCommands: TurtleCommand[];
  turtleState: TurtleState | null;
  isExampleRun: boolean;
  error: LessonSessionError | null;
  missionResults: Record<string, boolean>;
  hintsUsed: number;
  revealedSolution: boolean;
  startedAt: number | null;
  startSession: (lessonId: string, initialCode: string, stdinSample?: string[]) => void;
  setCode: (code: string) => void;
  setStdin: (stdin: string[]) => void;
  setStatus: (status: LessonSessionStatus) => void;
  setRunResult: (payload: {
    output: string;
    isExampleRun?: boolean;
    error?: LessonSessionError | null;
    status: LessonSessionStatus;
    turtleCommands?: TurtleCommand[];
    turtleState?: TurtleState | null;
  }) => void;
  setMissionResults: (results: Record<string, boolean>, allPassed: boolean) => void;
  useHint: () => void;
  markSolutionRevealed: () => void;
  resetSession: (starterCode: string, stdinSample?: string[]) => void;
  clearSession: () => void;
}

const INITIAL_SESSION = {
  lessonId: null as string | null,
  code: '',
  stdin: [] as string[],
  status: 'idle' as LessonSessionStatus,
  output: '',
  turtleCommands: [] as TurtleCommand[],
  turtleState: null as TurtleState | null,
  isExampleRun: false,
  error: null as LessonSessionError | null,
  missionResults: {} as Record<string, boolean>,
  hintsUsed: 0,
  revealedSolution: false,
  startedAt: null as number | null,
};

export const useLessonSession = create<LessonSessionState>((set) => ({
  ...INITIAL_SESSION,

  startSession: (lessonId, initialCode, stdinSample = []) =>
    set({
      lessonId,
      code: initialCode,
      stdin: [...stdinSample],
      status: 'idle',
      output: '',
      turtleCommands: [],
      turtleState: null,
      isExampleRun: false,
      error: null,
      missionResults: {},
      hintsUsed: 0,
      revealedSolution: false,
      startedAt: Date.now(),
    }),

  setCode: (code) => set({ code }),

  setStdin: (stdin) => set({ stdin }),

  setStatus: (status) =>
    set((state) => ({
      status,
      error: status === 'running' ? null : state.error,
    })),

  setRunResult: ({
    output,
    isExampleRun = false,
    error = null,
    status,
    turtleCommands = [],
    turtleState = null,
  }) =>
    set({
      output,
      turtleCommands,
      turtleState,
      isExampleRun,
      error,
      status,
    }),

  setMissionResults: (results, allPassed) =>
    set({
      missionResults: results,
      status: allPassed ? 'passed' : 'partial',
    }),

  useHint: () =>
    set((state) => ({
      hintsUsed: Math.min(3, state.hintsUsed + 1),
    })),

  markSolutionRevealed: () =>
    set({
      revealedSolution: true,
    }),

  resetSession: (starterCode, stdinSample = []) =>
    set((state) => ({
      ...state,
      code: starterCode,
      stdin: [...stdinSample],
      status: 'idle',
      output: '',
      turtleCommands: [],
      turtleState: null,
      isExampleRun: false,
      error: null,
      missionResults: {},
    })),

  clearSession: () => set({ ...INITIAL_SESSION }),
}));
