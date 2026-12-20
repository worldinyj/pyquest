import { useEffect } from 'react';
import { AppRouter } from '@/app/Router';
import { useAuthStore } from '@/features/auth/authStore';
import { useProgressStore } from '@/features/progress/progressStore';
import { OfflineIndicator } from '@/features/pwa';

const FONT_SCALE_MAP: Record<0 | 1 | 2, '-1' | '0' | '1'> = {
  0: '-1',
  1: '0',
  2: '1',
};

export function App() {
  const init = useProgressStore((state) => state.init);
  const hydrated = useProgressStore((state) => state.hydrated);
  const theme = useProgressStore((state) => state.progress.settings.theme);
  const fontScale = useProgressStore((state) => state.progress.settings.fontScale);
  const initAuth = useAuthStore((state) => state.initAuth);

  useEffect(() => {
    void init();
  }, [init]);

  useEffect(() => {
    return initAuth();
  }, [initAuth]);

  useEffect(() => {
    if (!hydrated) return;
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.dataset.fontScale = FONT_SCALE_MAP[fontScale];
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#12142A' : '#4C5CEB');
    }
  }, [hydrated, theme, fontScale]);

  return (
    <>
      <AppRouter />
      <OfflineIndicator />
    </>
  );
}
