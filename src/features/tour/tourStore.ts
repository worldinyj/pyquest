import { create } from 'zustand';
import { TOUR_STEPS_MAP, type TourId } from './tourTypes';

const STORAGE_KEY = 'pyquest:tour:completed:v2';

type CompletedMap = Record<TourId, boolean>;

const DEFAULT_COMPLETED: CompletedMap = {
  home: false,
  lesson: false,
};

function loadCompletedMap(): CompletedMap {
  if (typeof window === 'undefined') return { ...DEFAULT_COMPLETED };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_COMPLETED };
    const parsed = JSON.parse(raw) as Partial<CompletedMap>;
    return {
      home: Boolean(parsed.home),
      lesson: Boolean(parsed.lesson),
    };
  } catch {
    return { ...DEFAULT_COMPLETED };
  }
}

function saveCompletedMap(map: CompletedMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore private-mode storage restrictions gracefully
  }
}

interface TourStoreState {
  activeTour: TourId | null;
  stepIndex: number;
  completed: CompletedMap;
  startTour: (tourId: TourId) => void;
  startIfFirstVisit: (tourId: TourId) => boolean;
  nextStep: () => 'step' | 'finished';
  prevStep: () => void;
  skipTour: () => void;
  completeTour: () => void;
  resetTour: (tourId?: TourId) => void;
}

export const useTourStore = create<TourStoreState>((set, get) => ({
  activeTour: null,
  stepIndex: 0,
  completed: loadCompletedMap(),

  startTour: (tourId) => {
    set({
      activeTour: tourId,
      stepIndex: 0,
    });
  },

  startIfFirstVisit: (tourId) => {
    const state = get();
    if (state.activeTour !== null) return false;
    if (state.completed[tourId]) return false;
    set({
      activeTour: tourId,
      stepIndex: 0,
    });
    return true;
  },

  nextStep: () => {
    const { activeTour, stepIndex, completed } = get();
    if (!activeTour) return 'finished';
    const total = TOUR_STEPS_MAP[activeTour].length;
    if (stepIndex + 1 >= total) {
      const nextCompleted: CompletedMap = {
        ...completed,
        [activeTour]: true,
      };
      saveCompletedMap(nextCompleted);
      set({
        activeTour: null,
        stepIndex: 0,
        completed: nextCompleted,
      });
      return 'finished';
    }
    set({ stepIndex: stepIndex + 1 });
    return 'step';
  },

  prevStep: () => {
    const { stepIndex } = get();
    if (stepIndex > 0) {
      set({ stepIndex: stepIndex - 1 });
    }
  },

  skipTour: () => {
    const { activeTour, completed } = get();
    if (!activeTour) return;
    const nextCompleted: CompletedMap = {
      ...completed,
      [activeTour]: true,
    };
    saveCompletedMap(nextCompleted);
    set({
      activeTour: null,
      stepIndex: 0,
      completed: nextCompleted,
    });
  },

  completeTour: () => {
    const { activeTour, completed } = get();
    if (!activeTour) return;
    const nextCompleted: CompletedMap = {
      ...completed,
      [activeTour]: true,
    };
    saveCompletedMap(nextCompleted);
    set({
      activeTour: null,
      stepIndex: 0,
      completed: nextCompleted,
    });
  },

  resetTour: (tourId) => {
    const current = get().completed;
    const nextCompleted: CompletedMap = tourId
      ? { ...current, [tourId]: false }
      : { ...DEFAULT_COMPLETED };
    saveCompletedMap(nextCompleted);
    set({ completed: nextCompleted });
  },
}));
