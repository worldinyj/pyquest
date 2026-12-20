import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/app/AppShell';
import { ProfileGuard } from '@/app/ProfileGuard';

const OnboardingPage = lazy(() =>
  import('@/pages/OnboardingPage').then((m) => ({ default: m.OnboardingPage })),
);
const HomePage = lazy(() =>
  import('@/pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const RoadmapPage = lazy(() =>
  import('@/pages/RoadmapPage').then((m) => ({ default: m.RoadmapPage })),
);
const LessonPage = lazy(() =>
  import('@/pages/LessonPage').then((m) => ({ default: m.LessonPage })),
);
const GalleryPage = lazy(() =>
  import('@/pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
);
const SettingsPage = lazy(() =>
  import('@/pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);
const ParentPage = lazy(() =>
  import('@/pages/ParentPage').then((m) => ({ default: m.ParentPage })),
);
const IslandPage = lazy(() =>
  import('@/pages/IslandPage').then((m) => ({ default: m.IslandPage })),
);
const QuestsPage = lazy(() =>
  import('@/pages/QuestsPage').then((m) => ({ default: m.QuestsPage })),
);
const PuzzlesPage = lazy(() =>
  import('@/pages/PuzzlesPage').then((m) => ({ default: m.PuzzlesPage })),
);
const FriendsPage = lazy(() =>
  import('@/pages/FriendsPage').then((m) => ({ default: m.FriendsPage })),
);
const LegalPage = lazy(() =>
  import('@/pages/LegalPage').then((m) => ({ default: m.LegalPage })),
);

function RouteFallback() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-bg text-ink-soft"
      aria-busy="true"
    />
  );
}

export function AppRouter() {
  return (
    <HashRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/welcome" element={<OnboardingPage />} />
          <Route path="/parent" element={<ParentPage />} />
          <Route path="/legal" element={<LegalPage />} />

          <Route element={<ProfileGuard />}>
            {/* Full-screen 4-split Lesson & Code Puzzle (SCR-13) Workspace */}
            <Route path="/lesson/:day" element={<LessonPage />} />
            <Route path="/puzzle/:puzzleId" element={<LessonPage />} />

            {/* Standard AppShell Pages */}
            <Route element={<AppShell />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/puzzles" element={<PuzzlesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/island" element={<IslandPage />} />
              <Route path="/quests" element={<QuestsPage />} />
              <Route path="/friends" element={<FriendsPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
