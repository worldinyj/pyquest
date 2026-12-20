import { create } from 'zustand';
import {
  createDefaultProgress,
  type Progress,
  type UserProfile,
  UserProfileSchema,
} from '@/lib/schema';
import { repository, type Repository } from '@/repo';

interface ProgressStoreState {
  hydrated: boolean;
  hydrating: boolean;
  profile: UserProfile | null;
  progress: Progress;
  init: (repo?: Repository) => Promise<void>;
  setProfile: (profile: UserProfile, repo?: Repository) => Promise<void>;
  updateProgress: (
    updater: (prev: Progress) => Progress,
    repo?: Repository,
  ) => void;
  saveDraft: (lessonId: string, code: string, repo?: Repository) => void;
  updateSettings: (
    partial: Partial<Progress['settings']>,
    repo?: Repository,
  ) => void;
  exportData: (repo?: Repository) => Promise<string>;
  importData: (json: string, repo?: Repository) => Promise<void>;
  resetProgress: (repo?: Repository) => Promise<void>;
}

export const useProgressStore = create<ProgressStoreState>((set, get) => ({
  hydrated: false,
  hydrating: false,
  profile: null,
  progress: createDefaultProgress(),

  init: async (repo: Repository = repository) => {
    if (get().hydrated || get().hydrating) return;
    set({ hydrating: true });
    try {
      const [profile, progress] = await Promise.all([
        repo.loadProfile(),
        repo.loadProgress(),
      ]);
      set({
        profile,
        progress,
        hydrated: true,
        hydrating: false,
      });
    } catch {
      set({
        profile: null,
        progress: createDefaultProgress(),
        hydrated: true,
        hydrating: false,
      });
    }
  },

  setProfile: async (profile: UserProfile, repo: Repository = repository) => {
    const validated = UserProfileSchema.parse(profile);
    await repo.saveProfile(validated);
    set({ profile: validated, hydrated: true });
  },

  updateProgress: (updater, repo: Repository = repository) => {
    const next = updater(get().progress);
    set({ progress: next });
    void repo.saveProgress(next);
  },

  saveDraft: (lessonId, code, repo: Repository = repository) => {
    get().updateProgress(
      (prev) => ({
        ...prev,
        drafts: {
          ...prev.drafts,
          [lessonId]: code,
        },
      }),
      repo,
    );
  },

  updateSettings: (partial, repo: Repository = repository) => {
    get().updateProgress(
      (prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          ...partial,
        },
      }),
      repo,
    );
  },

  exportData: async (repo: Repository = repository) => {
    return repo.exportAll();
  },

  importData: async (json: string, repo: Repository = repository) => {
    await repo.importAll(json);
    const [profile, progress] = await Promise.all([
      repo.loadProfile(),
      repo.loadProgress(),
    ]);
    set({ profile, progress, hydrated: true });
  },

  resetProgress: async (repo: Repository = repository) => {
    const fresh = createDefaultProgress();
    set({ progress: fresh });
    await repo.saveProgress(fresh);
  },
}));
