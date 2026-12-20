import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Gift,
  Map,
  Palmtree,
  Play,
  Shield,
  Star,
  Target,
} from 'lucide-react';
import { getBadgeById } from '@/data/badges';
import { COPY } from '@/data/copy.ko';
import {
  CHAPTER_META,
  getChapterNumberForDay,
  loadLessonByDay,
} from '@/data/curriculum';
import { getQuestDefinition } from '@/data/quests';
import { AttendanceCalendar } from '@/features/game/AttendanceCalendar';
import { claimCalendarToday } from '@/features/game/calendarEngine';
import { ChestOpenModal } from '@/features/game/ChestOpenModal';
import {
  checkReturnWelcome,
  grantWelcomeChest,
} from '@/features/game/healthyUse';
import { getUnlockedSlotCount } from '@/features/game/islandActions';
import {
  NextRewardGauge,
  TomorrowPreviewCard,
} from '@/features/game/NextRewardGauge';
import { syncQuestsForDate } from '@/features/game/questEngine';
import { IslandScene } from '@/features/island/IslandScene';
import { useProgressStore } from '@/features/progress/progressStore';
import { hasStudiedToday } from '@/features/progress/rewards';
import { getCurrentWeekActivity } from '@/features/progress/streak';
import { SpotlightTour, useTourStore } from '@/features/tour';
import { getLocalWeekKey } from '@/lib/date';
import type { Lesson } from '@/lib/schema';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';
import {
  Button,
  Card,
  Mascot,
  Modal,
  ProgressBar,
  Toast,
  type MascotColor,
} from '@/ui';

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

function formatDayId(day: number): string {
  return `d${String(day).padStart(3, '0')}`;
}

export function HomePage() {
  const navigate = useNavigate();
  const profile = useProgressStore((s) => s.profile);
  const progress = useProgressStore((s) => s.progress);
  const updateProgress = useProgressStore((s) => s.updateProgress);

  const [todayLesson, setTodayLesson] = useState<Lesson | null>(null);
  const [softLimitOpen, setSoftLimitOpen] = useState(false);
  const [welcomeChestId, setWelcomeChestId] = useState<string | null>(null);
  const [openingWelcomeChest, setOpeningWelcomeChest] = useState(false);
  const [calendarToast, setCalendarToast] = useState<{
    open: boolean;
    message: string;
  }>({ open: false, message: '' });

  const currentDay = Math.min(365, Math.max(1, progress.currentDay));
  const mascotColor = safeMascotColor(profile?.avatarColor);
  const studiedToday = hasStudiedToday(progress);
  const placedPetIds = Object.entries(progress.game.pets)
    .filter(([, st]) => st.placed)
    .map(([id]) => id);

  // 날짜/주차 퀘스트 동기화 + 3일 이상 복귀 환영 상자 체크 (T-146, T-152)
  useEffect(() => {
    const current = useProgressStore.getState().progress;
    const syncedGame = syncQuestsForDate(current.game);
    const welcome = checkReturnWelcome(current);

    if (syncedGame !== current.game || welcome.shouldWelcome) {
      let grantedId: string | null = null;
      updateProgress((prev) => {
        let next = {
          ...prev,
          game: syncQuestsForDate(prev.game),
        };
        if (checkReturnWelcome(next).shouldWelcome) {
          const granted = grantWelcomeChest(next);
          grantedId = granted.chestId;
          next = granted.nextProgress;
        }
        return next;
      });
      if (grantedId) {
        setWelcomeChestId(grantedId);
      }
    }
  }, [updateProgress]);

  useEffect(() => {
    let cancelled = false;
    void loadLessonByDay(currentDay).then((loaded) => {
      if (!cancelled) setTodayLesson(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, [currentDay]);

  // First-visit interactive onboarding spotlight tour (runs once when no blocking modal is open)
  useEffect(() => {
    if (welcomeChestId) return;
    const timer = window.setTimeout(() => {
      useTourStore.getState().startIfFirstVisit('home');
    }, 450);
    return () => window.clearTimeout(timer);
  }, [welcomeChestId]);

  const currentChapterNum = getChapterNumberForDay(currentDay);
  const chapterMeta =
    CHAPTER_META.find((c) => c.chapter === currentChapterNum) ?? CHAPTER_META[0];
  const chapterTotalDays = chapterMeta.endDay - chapterMeta.startDay + 1;
  let chapterDoneDays = 0;
  for (let d = chapterMeta.startDay; d <= chapterMeta.endDay; d += 1) {
    if (progress.completed[formatDayId(d)]) {
      chapterDoneDays += 1;
    }
  }

  // Current curriculum week (7 days block)
  const currentWeekNum = Math.min(52, Math.ceil(currentDay / 7));
  const weekStartDay = (currentWeekNum - 1) * 7 + 1;
  const weekDays = Array.from({ length: 7 }, (_, idx) => {
    const d = weekStartDay + idx;
    const isCompleted = Boolean(progress.completed[formatDayId(d)]);
    const isCurrent = d === currentDay;
    const icon = idx === 5 ? '🔁' : idx === 6 ? '🎮' : '📘';
    return { day: d, isCompleted, isCurrent, icon };
  });

  // Weekday activity dots (Mon-Sun)
  const weekActivity = getCurrentWeekActivity(progress.completed);
  const todayDow = new Date().getDay();
  const todayMonIndex = todayDow === 0 ? 6 : todayDow - 1;
  const shieldUsedThisWeek =
    progress.streak.shieldUsedWeek === getLocalWeekKey();

  // Daily Quests summary for Home Tile
  const dailyQuests = progress.game.quests.daily;
  const allDailyQuestsDone =
    dailyQuests.length > 0 &&
    dailyQuests.every((q) => q.progress >= q.goal);

  // Recent 3 badges
  const recentBadges = [...progress.badges]
    .reverse()
    .slice(0, 3)
    .map((id) => getBadgeById(id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const handleStartLesson = () => {
    if (studiedToday) {
      setSoftLimitOpen(true);
      return;
    }
    navigate(`/lesson/${currentDay}`);
  };

  const handleClaimCalendar = () => {
    const current = useProgressStore.getState().progress;
    const res = claimCalendarToday(current);
    if (!res.ok) return;
    updateProgress(() => res.nextProgress);
    playSfx(
      res.slot.kind === 'chest' ? 'chest' : 'coin',
      current.settings.sound,
    );
    setCalendarToast({
      open: true,
      message: COPY.calendar.claimedToast(res.slot.label),
    });
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[26px] font-extrabold text-ink">
          {COPY.home.greeting(profile?.nickname ?? COPY.step0.tempNickname)}
        </h1>
      </div>

      {/* 12-Column Soft Bento Grid (03_UXUI SCR-02 v1.1) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Row 1 Left: Today's Lesson / Soft Finish State (7 cols) */}
        <Card
          variant="tile"
          padding="lg"
          data-tour="home-today-lesson"
          className="flex flex-col justify-between gap-4 lg:col-span-7"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[13px] font-bold text-ink-soft">
                <span>{COPY.home.todayLessonKicker}</span>
                <span aria-hidden="true">·</span>
                <span>Day {currentDay}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {COPY.home.estimatedTime}
                </span>
              </div>

              {studiedToday ? (
                <>
                  <h2 className="text-[24px] font-extrabold leading-snug text-ink">
                    {COPY.nextGoal.softFinishTitle}
                  </h2>
                  <p className="text-[15px] text-ink-soft">
                    {COPY.nextGoal.softFinishBody}
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-[26px] font-extrabold leading-snug text-ink">
                    {todayLesson
                      ? todayLesson.title
                      : `Day ${currentDay} · ${chapterMeta.title}`}
                  </h2>
                  <p className="text-[15px] text-ink-soft">
                    {todayLesson
                      ? todayLesson.goal
                      : COPY.home.upcomingLessonBody}
                  </p>
                </>
              )}
            </div>

            <Mascot
              state={studiedToday ? 'sleep' : 'cheer'}
              color={mascotColor}
              size="md"
              className="shrink-0"
            />
          </div>

          {studiedToday && <TomorrowPreviewCard currentDay={currentDay} />}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {studiedToday ? (
              <Button
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight className="h-5 w-5" />}
                onClick={handleStartLesson}
              >
                {COPY.home.extraLessonBtn}
              </Button>
            ) : (
              <Button
                variant="primary"
                size="lg"
                leftIcon={<Play className="h-5 w-5" />}
                onClick={handleStartLesson}
              >
                {COPY.home.startLesson}
              </Button>
            )}
          </div>
        </Card>

        {/* Row 1 Right: Live Pie Island Preview Tile (5 cols) */}
        <Card
          variant="tile"
          padding="md"
          data-tour="home-island"
          className="flex flex-col justify-between gap-3 lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Palmtree className="h-5 w-5 text-success-ink" aria-hidden="true" />
              <h2 className="text-[16px] font-extrabold text-ink">
                {COPY.home.islandSlotTitle}
              </h2>
            </div>
            <div className="flex items-center gap-1.5 text-[12px] font-bold">
              <span className="rounded-chip bg-primary-tint px-2 py-0.5 text-primary-ink">
                {COPY.home.islandLevelChip(progress.game.wallet.level)}
              </span>
              <span className="text-ink-soft">
                {COPY.home.islandPlacedSummary(
                  Object.values(progress.game.island.slots).filter(Boolean).length,
                  getUnlockedSlotCount(progress),
                )}
              </span>
            </div>
          </div>

          <IslandScene
            slots={progress.game.island.slots}
            unlockedSlots={getUnlockedSlotCount(progress)}
            level={progress.game.wallet.level}
            mascotColor={mascotColor}
            themeRegionId={progress.game.island.theme}
            placedPets={placedPetIds}
            compact
          />

          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[13px] font-medium text-ink-soft">
              {COPY.home.islandSlotBody}
            </p>
            <Button
              variant="secondary"
              size="md"
              className="h-10 min-h-[40px] shrink-0 px-3.5 text-[13px]"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/island')}
            >
              {COPY.home.islandVisitBtn}
            </Button>
          </div>
        </Card>

        {/* Row 2 Left: Today's Quests Tile (7 cols) */}
        <Card
          variant="tile"
          padding="md"
          data-tour="home-quests"
          className="flex flex-col gap-3 lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-[16px] font-extrabold text-ink">
              <Target className="h-5 w-5 text-primary" aria-hidden="true" />
              <span>{COPY.quests.homeTileTitle}</span>
            </h2>
            <Link
              to="/quests"
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-button border border-line bg-bg px-3 text-[13px] font-bold text-ink hover:bg-primary-tint hover:text-primary-ink"
            >
              {progress.game.chests.length > 0 && (
                <Gift className="h-4 w-4 text-accent-ink" aria-hidden="true" />
              )}
              <span>{COPY.quests.homeTileLink}</span>
            </Link>
          </div>

          {allDailyQuestsDone && (
            <p className="rounded-input bg-accent-tint px-3 py-2 text-[13px] font-extrabold text-accent-ink">
              {COPY.quests.homeTileAllDone}
            </p>
          )}

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {dailyQuests.map((quest) => {
              const def = getQuestDefinition(quest.id);
              const done = quest.progress >= quest.goal;
              return (
                <div
                  key={quest.id}
                  className={cn(
                    'flex flex-col gap-2 rounded-input border p-2.5',
                    done
                      ? 'border-success bg-success-tint/50'
                      : 'border-line bg-bg',
                  )}
                >
                  <div className="flex items-center gap-1.5 text-[13px] font-bold text-ink">
                    <span aria-hidden="true">{def?.emoji ?? '⭐'}</span>
                    <span className="truncate">{def?.title ?? quest.id}</span>
                    {done && (
                      <CheckCircle2
                        className="ml-auto h-4 w-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <ProgressBar
                    variant="linear"
                    value={quest.progress}
                    max={quest.goal}
                    tone={done ? 'success' : 'primary'}
                  />
                </div>
              );
            })}
          </div>
        </Card>

        {/* Row 2 Right: Next Reward Gauge Tile (5 cols) */}
        <Card
          variant="tile"
          padding="md"
          data-tour="home-next-reward"
          className="flex flex-col justify-between gap-3 lg:col-span-5"
        >
          <NextRewardGauge progress={progress} />

          {progress.game.chests.length > 0 ? (
            <Link
              to="/quests"
              className="flex items-center justify-between gap-2 rounded-input border border-accent/60 bg-accent-tint px-3.5 py-2.5 text-[13px] font-extrabold text-accent-ink hover:opacity-95"
            >
              <span className="flex items-center gap-2">
                <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  기다리는 보물상자 {progress.game.chests.length}개가 있어요!
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          ) : (
            <TomorrowPreviewCard currentDay={currentDay} />
          )}
        </Card>

        {/* Row 3 Left: Streak (5 cols) */}
        <Card
          variant="tile"
          padding="md"
          data-tour="home-streak"
          className="flex flex-col gap-4 lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-[16px] font-bold text-ink">
              <Flame className="h-5 w-5 text-danger" aria-hidden="true" />
              <span>{COPY.home.streakTitle}</span>
            </h2>
            <span className="text-[28px] font-extrabold leading-none tabular-nums text-ink">
              {COPY.home.streakDays(progress.streak.count)}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {COPY.home.weekdays.map((dayLabel, idx) => {
              const active = weekActivity[idx];
              const isToday = idx === todayMonIndex;
              return (
                <div
                  key={dayLabel}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span
                    className={cn(
                      'flex h-9 w-9 items-center justify-center rounded-chip text-[13px] font-bold transition-colors',
                      active
                        ? 'bg-success text-on-success'
                        : isToday
                          ? 'border-2 border-primary bg-primary-tint text-primary-ink'
                          : 'border border-line bg-bg text-ink-soft',
                    )}
                  >
                    {dayLabel}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="flex items-center gap-1.5 text-[13px] font-medium text-ink-soft">
            <Shield className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              {progress.streak.count === 0
                ? COPY.home.streakEmpty
                : shieldUsedThisWeek
                  ? COPY.home.streakShieldActive
                  : COPY.home.streakShieldReady}
            </span>
          </p>
        </Card>

        {/* Row 3 Right: Weekly Progress (7 cols) */}
        <Card
          variant="tile"
          padding="md"
          data-tour="home-weekly"
          className="flex flex-col gap-4 lg:col-span-7"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[16px] font-bold text-ink">
              {COPY.home.weekProgressTitle}
            </h2>
            <span className="text-[13px] font-semibold text-ink-soft">
              {COPY.home.weekProgressSub(currentWeekNum)}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((item) => {
              const canOpen = item.day <= currentDay;
              return (
                <button
                  key={item.day}
                  type="button"
                  disabled={!canOpen}
                  onClick={() => navigate(`/lesson/${item.day}`)}
                  className={cn(
                    'flex min-h-[68px] flex-col items-center justify-center gap-1 rounded-input border p-2 text-center transition-colors',
                    item.isCompleted
                      ? 'cursor-pointer border-success bg-success-tint text-success-ink'
                      : item.isCurrent
                        ? 'cursor-pointer border-2 border-primary bg-primary-tint text-primary-ink'
                        : 'cursor-not-allowed border-line bg-bg text-ink-soft opacity-70',
                  )}
                >
                  <span className="text-[16px] leading-none" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="text-[12px] font-bold tabular-nums">
                    D{item.day}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Row 4 Left: Chapter Progress (6 cols) */}
        <Card
          variant="tile"
          padding="md"
          data-tour="home-chapter"
          className="flex flex-col gap-4 lg:col-span-6"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[13px] font-bold text-ink-soft">
                {COPY.home.chapterTitle}
              </span>
              <h2 className="text-[19px] font-extrabold text-ink">
                Ch{chapterMeta.chapter} · {chapterMeta.title}
              </h2>
              <p className="text-[13px] font-semibold text-ink-soft">
                {chapterMeta.regionName}
              </p>
            </div>

            <Link
              to="/roadmap"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-button border border-line bg-bg px-3.5 text-[13px] font-bold text-ink hover:bg-primary-tint hover:text-primary-ink"
            >
              <Map className="h-4 w-4" aria-hidden="true" />
              <span>{COPY.home.viewRoadmap}</span>
            </Link>
          </div>

          <ProgressBar
            variant="linear"
            value={chapterDoneDays}
            max={chapterTotalDays}
            label={COPY.home.chapterProgressText(chapterDoneDays, chapterTotalDays)}
            showPercent
            tone="primary"
          />
        </Card>

        {/* Row 4 Right: Stars & Badges (6 cols) */}
        <Card
          variant="tile"
          padding="md"
          data-tour="home-badges"
          className="flex flex-col gap-4 lg:col-span-6"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-[16px] font-bold text-ink">
              <Award className="h-5 w-5 text-primary" aria-hidden="true" />
              <span>{COPY.home.starsAndBadgesTitle}</span>
            </h2>
            <div className="flex items-center gap-1.5 text-[22px] font-extrabold tabular-nums text-ink">
              <Star className="h-6 w-6 fill-accent text-accent" aria-hidden="true" />
              <span>{progress.totalStars}</span>
            </div>
          </div>

          {recentBadges.length === 0 ? (
            <p className="rounded-input border border-line bg-bg px-4 py-3 text-[14px] font-medium text-ink-soft">
              {COPY.home.badgesEmpty}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {recentBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex items-center gap-2.5 rounded-input border border-line bg-bg px-3 py-2.5"
                >
                  <span className="text-[22px] leading-none" aria-hidden="true">
                    {badge.emoji}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-bold text-ink">
                      {badge.name}
                    </p>
                    <p className="truncate text-[11px] text-ink-soft">
                      {badge.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Row 5: 7-Day Attendance Calendar Tile (12 cols) */}
        <div data-tour="home-calendar" className="lg:col-span-12">
          <AttendanceCalendar
            progress={progress}
            compact
            onClaimToday={handleClaimCalendar}
          />
        </div>
      </div>

      {/* Soft Limit Confirmation Modal (T-074 + T-152 Decay Notice) */}
      <Modal
        open={softLimitOpen}
        onClose={() => setSoftLimitOpen(false)}
        variant="center"
        title={COPY.complete.softLimitTitle}
        footer={
          <>
            <Button variant="ghost" onClick={() => setSoftLimitOpen(false)}>
              {COPY.complete.softLimitTomorrow}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setSoftLimitOpen(false);
                navigate(`/lesson/${currentDay}`);
              }}
            >
              {COPY.complete.softLimitContinue}
            </Button>
          </>
        }
      >
        <div className="flex items-center gap-4">
          <Mascot state="sleep" color={mascotColor} size="sm" />
          <div className="flex flex-1 flex-col gap-1.5">
            <p className="text-[15px] leading-relaxed text-ink">
              {COPY.complete.softLimitBody}
            </p>
            <p className="text-[13px] font-semibold text-ink-soft">
              {COPY.nextGoal.decayNotice}
            </p>
          </div>
        </div>
      </Modal>

      {/* 3+ Days Return Welcome Modal (T-152, zero guilt copy) */}
      <Modal
        open={Boolean(welcomeChestId) && !openingWelcomeChest}
        onClose={() => setWelcomeChestId(null)}
        variant="center"
        title={COPY.nextGoal.welcomeModalTitle}
        footer={
          <>
            <Button variant="ghost" onClick={() => setWelcomeChestId(null)}>
              {COPY.nextGoal.welcomeLaterBtn}
            </Button>
            <Button
              variant="primary"
              leftIcon={<Gift className="h-4 w-4" />}
              onClick={() => setOpeningWelcomeChest(true)}
            >
              {COPY.nextGoal.welcomeOpenBtn}
            </Button>
          </>
        }
      >
        <div className="flex items-center gap-4">
          <Mascot state="cheer" color={mascotColor} size="sm" />
          <p className="flex-1 text-[15px] leading-relaxed text-ink">
            {COPY.nextGoal.welcomeModalBody}
          </p>
        </div>
      </Modal>

      {welcomeChestId && openingWelcomeChest && (
        <ChestOpenModal
          open={openingWelcomeChest}
          chestId={welcomeChestId}
          tier="welcome"
          onClose={() => {
            setOpeningWelcomeChest(false);
            setWelcomeChestId(null);
          }}
        />
      )}

      <Toast
        open={calendarToast.open}
        variant="success"
        message={calendarToast.message}
        onClose={() => setCalendarToast((prev) => ({ ...prev, open: false }))}
      />

      <SpotlightTour tourId="home" />
    </div>
  );
}
