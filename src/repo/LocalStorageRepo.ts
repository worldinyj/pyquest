import {
  createDefaultProgress,
  ExportBundleSchema,
  ProgressSchema,
  UserProfileSchema,
  type Progress,
  type UserProfile,
} from '@/lib/schema';
import type { Repository } from '@/repo/Repository';

export const STORAGE_PREFIX = 'pyquest:v1:';
export const PROFILE_KEY = `${STORAGE_PREFIX}profile`;
export const PROGRESS_KEY = `${STORAGE_PREFIX}progress`;

const DEFAULT_DEBOUNCE_MS = 500;

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

class MemoryStorageFallback implements StorageLike {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
}

function resolveDefaultStorage(): StorageLike {
  if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
    try {
      return globalThis.localStorage;
    } catch {
      return new MemoryStorageFallback();
    }
  }
  return new MemoryStorageFallback();
}

export class LocalStorageRepo implements Repository {
  private storage: StorageLike;
  private debounceMs: number;
  private pendingProgress: Progress | null = null;
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private pendingResolvers: Array<() => void> = [];

  constructor(options?: { storage?: StorageLike; debounceMs?: number }) {
    this.storage = options?.storage ?? resolveDefaultStorage();
    this.debounceMs = options?.debounceMs ?? DEFAULT_DEBOUNCE_MS;

    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', this.flushSync);
      window.addEventListener('beforeunload', this.flushSync);
    }
  }

  private flushSync = (): void => {
    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }

    if (this.pendingProgress !== null) {
      const validated = ProgressSchema.parse(this.pendingProgress);
      this.storage.setItem(PROGRESS_KEY, JSON.stringify(validated));
      this.pendingProgress = null;
    }

    if (this.pendingResolvers.length > 0) {
      const resolvers = this.pendingResolvers;
      this.pendingResolvers = [];
      resolvers.forEach((resolve) => resolve());
    }
  };

  flush(): Promise<void> {
    this.flushSync();
    return Promise.resolve();
  }

  async loadProfile(): Promise<UserProfile | null> {
    const raw = this.storage.getItem(PROFILE_KEY);
    if (!raw) return null;

    try {
      const parsed: unknown = JSON.parse(raw);
      const result = UserProfileSchema.safeParse(parsed);
      return result.success ? result.data : null;
    } catch {
      return null;
    }
  }

  async saveProfile(profile: UserProfile): Promise<void> {
    const validated = UserProfileSchema.parse(profile);
    this.storage.setItem(PROFILE_KEY, JSON.stringify(validated));
  }

  async loadProgress(): Promise<Progress> {
    if (this.pendingProgress !== null) {
      return this.pendingProgress;
    }

    const raw = this.storage.getItem(PROGRESS_KEY);
    if (!raw) {
      return createDefaultProgress();
    }

    try {
      const parsed: unknown = JSON.parse(raw);
      const result = ProgressSchema.safeParse(parsed);
      if (result.success) {
        return result.data;
      }
      return createDefaultProgress();
    } catch {
      return createDefaultProgress();
    }
  }

  saveProgress(progress: Progress): Promise<void> {
    const validated = ProgressSchema.parse(progress);
    this.pendingProgress = validated;

    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
    }

    return new Promise<void>((resolve) => {
      this.pendingResolvers.push(resolve);
      this.debounceTimer = setTimeout(() => {
        this.flushSync();
      }, this.debounceMs);
    });
  }

  async exportAll(): Promise<string> {
    this.flushSync();
    const [profile, progress] = await Promise.all([
      this.loadProfile(),
      this.loadProgress(),
    ]);

    const bundle = ExportBundleSchema.parse({
      version: 1,
      exportedAt: new Date().toISOString(),
      profile,
      progress,
    });

    return JSON.stringify(bundle, null, 2);
  }

  async importAll(json: string): Promise<void> {
    const parsed: unknown = JSON.parse(json);
    const bundle = ExportBundleSchema.parse(parsed);

    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    this.pendingProgress = null;
    if (this.pendingResolvers.length > 0) {
      const resolvers = this.pendingResolvers;
      this.pendingResolvers = [];
      resolvers.forEach((resolve) => resolve());
    }

    if (bundle.profile) {
      this.storage.setItem(PROFILE_KEY, JSON.stringify(bundle.profile));
    } else {
      this.storage.removeItem(PROFILE_KEY);
    }
    this.storage.setItem(PROGRESS_KEY, JSON.stringify(bundle.progress));
  }
}
