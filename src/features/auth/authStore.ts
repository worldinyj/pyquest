import {
  linkWithPopup,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { create } from 'zustand';
import { useProgressStore } from '@/features/progress/progressStore';
import { auth, googleProvider } from '@/lib/firebase';
import { createDefaultProgress, type ParentLink } from '@/lib/schema';
import {
  FirebaseRepo,
  hasMeaningfulProgress,
  localRepository,
  mergeProgress,
  pickProfileForSync,
  setActiveRepository,
} from '@/repo';

export type CloudSyncStatus = 'local' | 'syncing' | 'synced' | 'error';

interface AuthStoreState {
  authReady: boolean;
  user: User | null;
  syncStatus: CloudSyncStatus;
  syncMessage: string | null;
  activeFirebaseRepo: FirebaseRepo | null;
  initAuth: () => () => void;
  signInWithGoogle: () => Promise<{ ok: boolean; message: string }>;
  signOutGoogle: () => Promise<void>;
  publishParentLink: (link: ParentLink, oldCode?: string) => Promise<void>;
}

let authUnsubscribe: (() => void) | null = null;

export const useAuthStore = create<AuthStoreState>((set, get) => ({
  authReady: false,
  user: null,
  syncStatus: 'local',
  syncMessage: null,
  activeFirebaseRepo: null,

  initAuth: () => {
    if (authUnsubscribe) return authUnsubscribe;

    authUnsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      void (async () => {
        if (!firebaseUser || firebaseUser.isAnonymous) {
          setActiveRepository(localRepository);
          set({
            authReady: true,
            user: null,
            syncStatus: 'local',
            syncMessage: null,
            activeFirebaseRepo: null,
          });
          return;
        }

        set({
          authReady: true,
          user: firebaseUser,
          syncStatus: 'syncing',
          syncMessage: null,
        });

        try {
          const fbRepo = new FirebaseRepo(firebaseUser.uid, localRepository);
          const [cloudSnap, localProfile, localProgress] = await Promise.all([
            fbRepo.loadCloudSnapshot(),
            localRepository.loadProfile(),
            localRepository.loadProgress(),
          ]);

          let resolvedProfile = localProfile;
          let resolvedProgress = localProgress;

          if (!cloudSnap.exists) {
            // First-time link: migrate local profile & progress up to Firestore
            await fbRepo.writeFullUserDoc(localProfile, localProgress);
          } else {
            const cloudProgress = cloudSnap.progress ?? createDefaultProgress();
            resolvedProfile = pickProfileForSync(localProfile, cloudSnap.profile);

            if (hasMeaningfulProgress(localProgress)) {
              resolvedProgress = mergeProgress(localProgress, cloudProgress);
              await fbRepo.writeFullUserDoc(resolvedProfile, resolvedProgress);
            } else {
              // Fresh device: restore directly from cloud into local cache
              resolvedProgress = cloudProgress;
              if (resolvedProfile) {
                await localRepository.saveProfile(resolvedProfile);
              }
              await localRepository.saveProgress(resolvedProgress);
              await localRepository.flush();
            }
          }

          setActiveRepository(fbRepo);
          useProgressStore.setState({
            profile: resolvedProfile,
            progress: resolvedProgress,
            hydrated: true,
            hydrating: false,
          });

          set({
            activeFirebaseRepo: fbRepo,
            syncStatus: 'synced',
            syncMessage: null,
          });
        } catch (error) {
          console.error('Cloud sync failed, keeping local data:', error);
          setActiveRepository(localRepository);
          set({
            activeFirebaseRepo: null,
            syncStatus: 'error',
            syncMessage:
              '클라우드 동기화 중 잠시 문제가 생겼어요. 이 기기에 안전하게 저장되고 있어요.',
          });
        }
      })();
    });

    return () => {
      if (authUnsubscribe) {
        authUnsubscribe();
        authUnsubscribe = null;
      }
    };
  },

  signInWithGoogle: async () => {
    try {
      set({ syncStatus: 'syncing', syncMessage: null });

      if (auth.currentUser && auth.currentUser.isAnonymous) {
        try {
          await linkWithPopup(auth.currentUser, googleProvider);
        } catch {
          await signInWithPopup(auth, googleProvider);
        }
      } else {
        await signInWithPopup(auth, googleProvider);
      }

      return {
        ok: true,
        message: 'Google 계정과 연동했어요! 이제 다른 기기에서도 진도를 이어갈 수 있어요.',
      };
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      const cancelled =
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request';

      set({
        syncStatus: get().user ? 'synced' : 'local',
        syncMessage: cancelled
          ? null
          : 'Google 로그인 창을 열지 못했어요. 팝업 차단을 해제하고 다시 시도해 주세요.',
      });

      return {
        ok: false,
        message: cancelled
          ? '로그인을 취소했어요.'
          : 'Google 로그인 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요.',
      };
    }
  },

  signOutGoogle: async () => {
    const repo = get().activeFirebaseRepo;
    if (repo) {
      await repo.flush();
    }
    await signOut(auth);
    setActiveRepository(localRepository);
    set({
      user: null,
      activeFirebaseRepo: null,
      syncStatus: 'local',
      syncMessage: null,
    });
  },

  publishParentLink: async (link: ParentLink, oldCode?: string) => {
    const repo = get().activeFirebaseRepo;
    if (!repo) return;

    const { profile, progress } = useProgressStore.getState();
    const updatedProgress = { ...progress, parentLink: link };

    if (oldCode && oldCode !== link.code) {
      await repo.deleteParentShareDoc(oldCode);
    }

    await repo.syncParentShareDoc(profile, updatedProgress, link);
  },
}));
