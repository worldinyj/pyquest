import type { Progress, UserProfile } from '@/lib/schema';

/**
 * 02_TRD §4.4 Repository 인터페이스
 * MVP는 LocalStorageRepo, 이후 FirebaseRepo(P1)로 교체 가능
 */
export interface Repository {
  loadProfile(): Promise<UserProfile | null>;
  saveProfile(profile: UserProfile): Promise<void>;
  loadProgress(): Promise<Progress>;
  saveProgress(progress: Progress): Promise<void>;
  exportAll(): Promise<string>;
  importAll(json: string): Promise<void>;
}
