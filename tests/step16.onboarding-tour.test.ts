import { beforeEach, describe, expect, it } from 'vitest';
import {
  HOME_TOUR_STEPS,
  LESSON_TOUR_STEPS,
  useTourStore,
} from '@/features/tour';

describe('Step 16: First-Time Interactive Onboarding Tour (Spotlight Coachmarks)', () => {
  beforeEach(() => {
    useTourStore.getState().resetTour();
    useTourStore.setState({ activeTour: null, stepIndex: 0 });
  });

  it('defines comprehensive Home (16-step) and Lesson (12-step) walkthroughs with unique IDs and categories', () => {
    expect(HOME_TOUR_STEPS.length).toBeGreaterThanOrEqual(15);
    expect(LESSON_TOUR_STEPS.length).toBeGreaterThanOrEqual(11);

    const allSteps = [...HOME_TOUR_STEPS, ...LESSON_TOUR_STEPS];
    const allIds = allSteps.map((s) => s.id);
    expect(new Set(allIds).size).toBe(allIds.length);
    for (const step of allSteps) {
      expect(step.category.trim().length).toBeGreaterThan(0);
      expect(step.title.trim().length).toBeGreaterThan(0);
      expect(step.body.trim().length).toBeGreaterThan(0);
    }
  });

  it('auto-starts only on the first visit and persists completion after stepping through', () => {
    const startedFirst = useTourStore.getState().startIfFirstVisit('home');
    expect(startedFirst).toBe(true);
    expect(useTourStore.getState().activeTour).toBe('home');
    expect(useTourStore.getState().stepIndex).toBe(0);

    // Step forward and back
    expect(useTourStore.getState().nextStep()).toBe('step');
    expect(useTourStore.getState().stepIndex).toBe(1);
    useTourStore.getState().prevStep();
    expect(useTourStore.getState().stepIndex).toBe(0);

    // Complete all remaining steps
    let lastStatus: 'step' | 'finished' = 'step';
    for (let i = 0; i < HOME_TOUR_STEPS.length; i += 1) {
      lastStatus = useTourStore.getState().nextStep();
    }
    expect(lastStatus).toBe('finished');
    expect(useTourStore.getState().activeTour).toBeNull();
    expect(useTourStore.getState().completed.home).toBe(true);

    // Second visit does not auto-start again
    const startedSecond = useTourStore.getState().startIfFirstVisit('home');
    expect(startedSecond).toBe(false);
    expect(useTourStore.getState().activeTour).toBeNull();
  });

  it('supports skipping and manual replay anytime via Guide button or Settings', () => {
    expect(useTourStore.getState().startIfFirstVisit('lesson')).toBe(true);
    useTourStore.getState().skipTour();
    expect(useTourStore.getState().activeTour).toBeNull();
    expect(useTourStore.getState().completed.lesson).toBe(true);

    // Manual replay always works even after completion
    useTourStore.getState().startTour('lesson');
    expect(useTourStore.getState().activeTour).toBe('lesson');
    expect(useTourStore.getState().stepIndex).toBe(0);
  });
});
