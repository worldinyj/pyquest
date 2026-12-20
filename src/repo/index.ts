import { LocalStorageRepo } from '@/repo/LocalStorageRepo';
import type { Repository } from '@/repo/Repository';
import type { Progress, UserProfile } from '@/lib/schema';

export type { Repository } from '@/repo/Repository';
export {
  LocalStorageRepo,
  PROFILE_KEY,
  PROGRESS_KEY,
  STORAGE_PREFIX,
} from '@/repo/LocalStorageRepo';
export { FirebaseRepo, fetchParentShareByCode } from '@/repo/FirebaseRepo';
export {
  hasMeaningfulProgress,
  mergeProgress,
  pickProfileForSync,
} from '@/repo/mergeProgress';

export const localRepository = new LocalStorageRepo();

let activeRepo: Repository = localRepository;

export function getActiveRepository(): Repository {
  return activeRepo;
}

export function setActiveRepository(next: Repository): void {
  activeRepo = next;
}

/**
 * Delegating repository singleton: seamlessly switches between LocalStorageRepo (guest/offline)
 * and FirebaseRepo (Google-linked cloud sync) without changing store or UI callers.
 */
export const repository: Repository = {
  loadProfile: (): Promise<UserProfile | null> => activeRepo.loadProfile(),
  saveProfile: (profile: UserProfile): Promise<void> => activeRepo.saveProfile(profile),
  loadProgress: (): Promise<Progress> => activeRepo.loadProgress(),
  saveProgress: (progress: Progress): Promise<void> => activeRepo.saveProgress(progress),
  exportAll: (): Promise<string> => activeRepo.exportAll(),
  importAll: (json: string): Promise<void> => activeRepo.importAll(json),
};
