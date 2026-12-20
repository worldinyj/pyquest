import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Flame,
  FolderHeart,
  HelpCircle,
  Home,
  Map,
  Palmtree,
  Puzzle,
  Settings,
  Star,
  Target,
  Users,
} from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { getUnlockedSlotCount } from '@/features/game/islandActions';
import { useProgressStore } from '@/features/progress/progressStore';
import { PWAInstallButton } from '@/features/pwa';
import { useTourStore } from '@/features/tour';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';
import { CoinCounter, Mascot, type MascotColor } from '@/ui';

const NAV_ITEMS = [
  { to: '/', label: COPY.nav.home, Icon: Home, end: true, tourId: 'nav-home' },
  { to: '/roadmap', label: COPY.nav.roadmap, Icon: Map, end: false, tourId: 'nav-roadmap' },
  { to: '/puzzles', label: COPY.nav.puzzles, Icon: Puzzle, end: false, tourId: 'nav-puzzles' },
  { to: '/island', label: COPY.nav.island, Icon: Palmtree, end: false, tourId: 'nav-island' },
  { to: '/quests', label: COPY.nav.quests, Icon: Target, end: false, tourId: 'nav-quests' },
  { to: '/friends', label: COPY.nav.friends, Icon: Users, end: false, tourId: 'nav-friends' },
  { to: '/gallery', label: COPY.nav.gallery, Icon: FolderHeart, end: false, tourId: 'nav-gallery' },
  { to: '/settings', label: COPY.nav.settings, Icon: Settings, end: false, tourId: 'nav-settings' },
] as const;

const VALID_COLORS = new Set<MascotColor>([
  'mint',
  'sky',
  'lavender',
  'peach',
  'lemon',
  'berry',
]);

function safeMascotColor(color?: string): MascotColor {
  return color && VALID_COLORS.has(color as MascotColor)
    ? (color as MascotColor)
    : 'mint';
}

/**
 * 03_UXUI §3.3 전역 구조: 상단 바(56px) + 좌측 아이콘 내비(72px)
 * (레슨 화면은 공간 확보를 위해 AppShell 밖에서 전체 화면 사용)
 */
export function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const profile = useProgressStore((s) => s.profile);
  const progress = useProgressStore((s) => s.progress);
  const startTour = useTourStore((s) => s.startTour);
  const streakCount = progress.streak.count;
  const totalStars = progress.totalStars;
  const wallet = progress.game.wallet;
  const unlockedSlots = getUnlockedSlotCount(progress);
  const mascotColor = safeMascotColor(profile?.avatarColor);

  const handleOpenGuide = () => {
    playSfx('click', progress.settings.sound);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => startTour('home'), 180);
    } else {
      startTour('home');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-50 focus:rounded-button focus:bg-primary focus:px-4 focus:py-2 focus:text-[14px] focus:font-bold focus:text-on-primary"
      >
        {COPY.settings.skipToContent}
      </a>

      {/* Top Bar (56px) */}
      <header className="sticky top-0 z-30 flex h-[56px] shrink-0 items-center justify-between gap-4 border-b border-line bg-surface px-5">
        <NavLink
          to="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[18px] font-extrabold text-ink"
        >
          <Mascot state="idle" color={mascotColor} size="sm" className="h-9 w-9" />
          <span>{COPY.app.name}</span>
        </NavLink>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            data-tour="top-help-btn"
            onClick={handleOpenGuide}
            aria-label={COPY.tour.helpBtnAria}
            title={COPY.tour.helpBtnAria}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-button border border-line bg-bg px-2.5 text-[13px] font-bold text-ink-soft transition-colors hover:border-primary/50 hover:bg-primary-tint hover:text-primary-ink"
          >
            <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{COPY.tour.helpBtnLabel}</span>
          </button>

          <PWAInstallButton compact />

          <div data-tour="top-wallet" className="inline-flex items-center">
            <CoinCounter
              coins={wallet.coins}
              gems={wallet.gems}
              level={wallet.level}
              xp={wallet.xp}
              unlockedSlots={unlockedSlots}
            />
          </div>

          <div
            className="hidden items-center gap-1.5 whitespace-nowrap text-[15px] font-bold tabular-nums text-ink sm:flex"
            title={COPY.home.streakTitle}
          >
            <Flame className="h-4 w-4 text-danger" aria-hidden="true" />
            <span>{COPY.nav.streakShort(streakCount)}</span>
          </div>

          <div
            className="hidden items-center gap-1.5 whitespace-nowrap text-[15px] font-bold tabular-nums text-ink sm:flex"
            title={COPY.home.starsCountLabel}
          >
            <Star className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
            <span>{totalStars}</span>
          </div>

          {profile && (
            <div className="flex items-center gap-2 whitespace-nowrap border-l border-line pl-4 text-[15px] font-bold text-ink">
              <span>{profile.nickname}</span>
            </div>
          )}
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Left Icon Nav (72px) */}
        <aside
          aria-label="주요 메뉴"
          className="sticky top-[56px] hidden h-[calc(100vh-56px)] w-[72px] shrink-0 flex-col items-center gap-1.5 overflow-y-auto border-r border-line bg-surface py-3 sm:flex"
        >
          {NAV_ITEMS.map(({ to, label, Icon, end, tourId }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              data-tour={tourId}
              className={({ isActive }) =>
                cn(
                  'flex h-[56px] w-[58px] flex-col items-center justify-center gap-1 rounded-button text-[11px] font-bold transition-colors',
                  isActive
                    ? 'bg-primary-tint text-primary-ink'
                    : 'text-ink-soft hover:bg-bg hover:text-ink',
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{label}</span>
            </NavLink>
          ))}
        </aside>

        {/* Main Content */}
        <main
          id="main-content"
          className="min-w-0 flex-1 overflow-y-auto p-5 pb-24 sm:p-6 lg:p-8"
        >
          <Outlet />
        </main>
      </div>

      {/* Mobile / Narrow-Viewport Bottom Nav (PWA standalone friendly) */}
      <nav
        aria-label={COPY.pwa.mobileNavAria}
        className="fixed inset-x-0 bottom-0 z-30 flex h-[64px] items-center justify-between gap-0.5 overflow-x-auto border-t border-line bg-surface px-1 sm:hidden"
      >
        {NAV_ITEMS.map(({ to, label, Icon, end, tourId }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            data-tour={tourId}
            className={({ isActive }) =>
              cn(
                'flex min-h-[48px] min-w-[42px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-button px-1 text-[10px] font-bold transition-colors',
                isActive
                  ? 'bg-primary-tint text-primary-ink'
                  : 'text-ink-soft hover:text-ink',
              )
            }
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
