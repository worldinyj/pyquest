import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  buildParentSummary,
  isValidParentCodeFormat,
  type ParentShareRecord,
} from '@/features/parent/parentSummary';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import {
  createDefaultProgress,
  ExportBundleSchema,
  ParentLinkSchema,
  ProgressSchema,
  UserProfileSchema,
  type ParentLink,
  type Progress,
  type UserProfile,
} from '@/lib/schema';
import type { LocalStorageRepo } from '@/repo/LocalStorageRepo';
import type { Repository } from '@/repo/Repository';

const DEFAULT_CLOUD_DEBOUNCE_MS = 1200;

interface UserDocSnapshotData {
  ownerId?: string;
  profile?: unknown;
  progress?: unknown;
  parentLink?: unknown;
  createdAt?: unknown;
  updatedAt?: unknown;
}

/**
 * Strips undefined keys recursively so Firestore setDoc/updateDoc never rejects undefined values.
 */
function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return value;
}

/**
 * 02_TRD §4.5 Firebase Firestore Repository
 * - Stores user profile & progress at /users/{uid} (native Maps/Lists, zero PII)
 * - Mirrors writes to LocalStorageRepo for fast reload & offline resilience
 * - Syncs read-only 6-digit parent summary to /parentShares/{code} when enabled
 */
export class FirebaseRepo implements Repository {
  private readonly uid: string;
  private readonly localCache: LocalStorageRepo;
  private readonly debounceMs: number;
  private docExistsOnCloud: boolean | null = null;
  private pendingProgress: Progress | null = null;
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private pendingResolvers: Array<() => void> = [];

  constructor(
    uid: string,
    localCache: LocalStorageRepo,
    options?: { debounceMs?: number },
  ) {
    this.uid = uid;
    this.localCache = localCache;
    this.debounceMs = options?.debounceMs ?? DEFAULT_CLOUD_DEBOUNCE_MS;
  }

  getUid(): string {
    return this.uid;
  }

  private userDocPath(): string {
    return `users/${this.uid}`;
  }

  private userDocRef() {
    return doc(db, 'users', this.uid);
  }

  /**
   * Loads the raw cloud document once so migration logic can tell whether
   * this account already has cloud data or is linking for the first time.
   */
  async loadCloudSnapshot(): Promise<{
    exists: boolean;
    profile: UserProfile | null;
    progress: Progress | null;
  }> {
    const path = this.userDocPath();
    try {
      const snap = await getDoc(this.userDocRef());
      if (!snap.exists()) {
        this.docExistsOnCloud = false;
        return { exists: false, profile: null, progress: null };
      }

      this.docExistsOnCloud = true;
      const raw = snap.data() as UserDocSnapshotData;

      const parsedProfile = raw.profile
        ? UserProfileSchema.safeParse(raw.profile)
        : null;
      const parsedProgress = raw.progress
        ? ProgressSchema.safeParse(raw.progress)
        : null;

      let progress = parsedProgress?.success ? parsedProgress.data : null;
      if (progress && !progress.parentLink && raw.parentLink) {
        const parsedLink = ParentLinkSchema.safeParse(raw.parentLink);
        if (parsedLink.success) {
          progress = { ...progress, parentLink: parsedLink.data };
        }
      }

      return {
        exists: true,
        profile: parsedProfile?.success ? parsedProfile.data : null,
        progress,
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  }

  /**
   * Writes both profile & progress cleanly during initial Local → Cloud migration
   * or multi-device merge.
   */
  async writeFullUserDoc(
    profile: UserProfile | null,
    progress: Progress,
  ): Promise<void> {
    const validatedProgress = ProgressSchema.parse(progress);
    const validatedProfile = profile ? UserProfileSchema.parse(profile) : null;

    // Mirror to local cache immediately
    if (validatedProfile) {
      await this.localCache.saveProfile(validatedProfile);
    }
    await this.localCache.saveProgress(validatedProgress);
    await this.localCache.flush();

    const path = this.userDocPath();
    const cleanProgress = stripUndefined(validatedProgress);
    const cleanProfile = validatedProfile ? stripUndefined(validatedProfile) : null;
    const cleanParentLink = validatedProgress.parentLink
      ? stripUndefined(validatedProgress.parentLink)
      : null;

    try {
      if (this.docExistsOnCloud === null) {
        const snap = await getDoc(this.userDocRef());
        this.docExistsOnCloud = snap.exists();
      }

      if (!this.docExistsOnCloud) {
        const createPayload: Record<string, unknown> = {
          ownerId: this.uid,
          progress: cleanProgress,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (cleanProfile) createPayload.profile = cleanProfile;
        if (cleanParentLink) createPayload.parentLink = cleanParentLink;

        await setDoc(this.userDocRef(), createPayload);
        this.docExistsOnCloud = true;
      } else {
        const updatePayload: Record<string, unknown> = {
          profile: cleanProfile,
          progress: cleanProgress,
          parentLink: cleanParentLink,
          updatedAt: serverTimestamp(),
        };
        await updateDoc(this.userDocRef(), updatePayload);
      }

      if (validatedProgress.parentLink) {
        await this.syncParentShareDoc(
          validatedProfile,
          validatedProgress,
          validatedProgress.parentLink,
        );
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }

  async loadProfile(): Promise<UserProfile | null> {
    const snap = await this.loadCloudSnapshot();
    if (snap.exists && snap.profile) {
      await this.localCache.saveProfile(snap.profile);
      return snap.profile;
    }
    return this.localCache.loadProfile();
  }

  async saveProfile(profile: UserProfile): Promise<void> {
    const validated = UserProfileSchema.parse(profile);
    await this.localCache.saveProfile(validated);

    const path = this.userDocPath();
    try {
      if (this.docExistsOnCloud === null) {
        const snap = await getDoc(this.userDocRef());
        this.docExistsOnCloud = snap.exists();
      }

      if (!this.docExistsOnCloud) {
        const currentProgress = await this.localCache.loadProgress();
        await this.writeFullUserDoc(validated, currentProgress);
        return;
      }

      await updateDoc(this.userDocRef(), {
        profile: stripUndefined(validated),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }

  async loadProgress(): Promise<Progress> {
    if (this.pendingProgress) {
      return this.pendingProgress;
    }
    const snap = await this.loadCloudSnapshot();
    if (snap.exists && snap.progress) {
      await this.localCache.saveProgress(snap.progress);
      await this.localCache.flush();
      return snap.progress;
    }
    const local = await this.localCache.loadProgress();
    return local ?? createDefaultProgress();
  }

  private flushCloud = async (): Promise<void> => {
    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }

    const toSave = this.pendingProgress;
    this.pendingProgress = null;

    const resolvers = this.pendingResolvers;
    this.pendingResolvers = [];

    if (toSave) {
      const path = this.userDocPath();
      try {
        if (this.docExistsOnCloud === null) {
          const snap = await getDoc(this.userDocRef());
          this.docExistsOnCloud = snap.exists();
        }

        const cleanProgress = stripUndefined(toSave);
        const cleanParentLink = toSave.parentLink
          ? stripUndefined(toSave.parentLink)
          : null;

        if (!this.docExistsOnCloud) {
          const profile = await this.localCache.loadProfile();
          await this.writeFullUserDoc(profile, toSave);
        } else {
          await updateDoc(this.userDocRef(), {
            progress: cleanProgress,
            parentLink: cleanParentLink,
            updatedAt: serverTimestamp(),
          });

          if (toSave.parentLink?.enabled) {
            const profile = await this.localCache.loadProfile();
            await this.syncParentShareDoc(profile, toSave, toSave.parentLink);
          }
        }
      } catch (error) {
        // Log structured Firestore error without crashing local progress
        try {
          handleFirestoreError(error, OperationType.UPDATE, path);
        } catch {
          // Already logged via handleFirestoreError
        }
      }
    }

    resolvers.forEach((resolve) => resolve());
  };

  async flush(): Promise<void> {
    await this.localCache.flush();
    await this.flushCloud();
  }

  saveProgress(progress: Progress): Promise<void> {
    const validated = ProgressSchema.parse(progress);
    void this.localCache.saveProgress(validated);
    this.pendingProgress = validated;

    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
    }

    return new Promise<void>((resolve) => {
      this.pendingResolvers.push(resolve);
      this.debounceTimer = setTimeout(() => {
        void this.flushCloud();
      }, this.debounceMs);
    });
  }

  /**
   * Publishes or updates the zero-PII read-only parent summary at /parentShares/{code}.
   */
  async syncParentShareDoc(
    profile: UserProfile | null,
    progress: Progress,
    link: ParentLink,
  ): Promise<void> {
    if (!isValidParentCodeFormat(link.code)) return;

    // Ensure /users/{uid} exists before creating /parentShares/{code} (rules invariant)
    if (!this.docExistsOnCloud) {
      const snap = await getDoc(this.userDocRef());
      this.docExistsOnCloud = snap.exists();
      if (!this.docExistsOnCloud) {
        await this.writeFullUserDoc(profile, progress);
        return;
      }
    }

    const sharePath = `parentShares/${link.code}`;
    const shareRef = doc(db, 'parentShares', link.code);
    const summary = buildParentSummary(progress);
    const nickname = profile?.nickname ?? '탐험가';
    const avatarColor = profile?.avatarColor ?? 'mint';

    try {
      let exists = false;
      try {
        const existingSnap = await getDoc(shareRef);
        exists = existingSnap.exists();
      } catch {
        // Non-existent doc denies get under strict rules; treat as not yet created
        exists = false;
      }

      if (!exists) {
        await setDoc(shareRef, {
          ownerId: this.uid,
          code: link.code,
          enabled: link.enabled,
          nickname,
          avatarColor,
          summary: stripUndefined(summary),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(shareRef, {
          enabled: link.enabled,
          nickname,
          avatarColor,
          summary: stripUndefined(summary),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, sharePath);
    }
  }

  async deleteParentShareDoc(oldCode: string): Promise<void> {
    if (!isValidParentCodeFormat(oldCode)) return;
    try {
      await deleteDoc(doc(db, 'parentShares', oldCode));
    } catch {
      // Ignore if already absent or never published
    }
  }

  async exportAll(): Promise<string> {
    await this.flush();
    const [profile, progress] = await Promise.all([
      this.localCache.loadProfile(),
      this.localCache.loadProgress(),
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
    await this.localCache.importAll(json);
    await this.writeFullUserDoc(bundle.profile, bundle.progress);
  }
}

/**
 * Fetches a read-only parent summary from Firestore by exact 6-digit share code.
 * Returns null if the code does not exist or is disabled.
 */
export async function fetchParentShareByCode(
  code: string,
): Promise<ParentShareRecord | null> {
  const normalized = code.trim();
  if (!isValidParentCodeFormat(normalized)) return null;

  try {
    const snap = await getDoc(doc(db, 'parentShares', normalized));
    if (!snap.exists()) return null;

    const data = snap.data() as Record<string, unknown>;
    if (data.enabled !== true) return null;

    const updatedAtRaw = data.updatedAt as
      | { toDate?: () => Date }
      | undefined;
    const updatedAtIso =
      updatedAtRaw && typeof updatedAtRaw.toDate === 'function'
        ? updatedAtRaw.toDate().toISOString()
        : undefined;

    return {
      ownerId: String(data.ownerId ?? ''),
      code: String(data.code ?? normalized),
      enabled: Boolean(data.enabled),
      nickname: String(data.nickname ?? '탐험가'),
      avatarColor: String(data.avatarColor ?? 'mint'),
      summary: data.summary as ParentShareRecord['summary'],
      updatedAtIso,
    };
  } catch {
    // Firestore denies get when code does not exist or is disabled; surface cleanly as not found
    return null;
  }
}
