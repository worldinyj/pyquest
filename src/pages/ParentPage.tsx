import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Copy,
  FolderHeart,
  KeyRound,
  Link2,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { useAuthStore } from '@/features/auth/authStore';
import {
  buildParentSummary,
  formatDurationKo,
  generateParentCode,
  isValidParentCodeFormat,
  type ParentShareRecord,
  type ParentSummarySnapshot,
} from '@/features/parent/parentSummary';
import { useProgressStore } from '@/features/progress/progressStore';
import { cn } from '@/lib/utils';
import { fetchParentShareByCode } from '@/repo';
import {
  Button,
  Card,
  Chip,
  Mascot,
  ProgressBar,
  Toast,
  type MascotColor,
  type ToastVariant,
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

/**
 * SCR-08 보호자 요약 화면 (읽기 전용 요약 + 6자리 코드 열람 + 하루 학습 시간 안내 10/20분)
 */
export function ParentPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const profile = useProgressStore((s) => s.profile);
  const progress = useProgressStore((s) => s.progress);
  const updateProgress = useProgressStore((s) => s.updateProgress);
  const updateSettings = useProgressStore((s) => s.updateSettings);

  const user = useAuthStore((s) => s.user);
  const publishParentLink = useAuthStore((s) => s.publishParentLink);

  const [codeInput, setCodeInput] = useState(() => searchParams.get('code') ?? '');
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookingUp, setLookingUp] = useState(false);
  const [remoteShare, setRemoteShare] = useState<ParentShareRecord | null>(null);
  const [savingLink, setSavingLink] = useState(false);
  const [toast, setToast] = useState<{
    open: boolean;
    variant: ToastVariant;
    message: string;
  }>({ open: false, variant: 'info', message: '' });

  const showToast = (variant: ToastVariant, message: string) => {
    setToast({ open: true, variant, message });
  };

  const localSummary = useMemo(
    () => buildParentSummary(progress),
    [progress],
  );

  const handleLookupCode = useCallback(
    async (rawCode: string) => {
      const normalized = rawCode.replace(/\D/g, '').slice(0, 6);
      setCodeInput(normalized);
      setLookupError(null);

      if (!isValidParentCodeFormat(normalized)) {
        setLookupError(COPY.parent.codeFormatError);
        return;
      }

      setLookingUp(true);
      try {
        // 1. Check Firestore cloud share first
        const cloudRecord = await fetchParentShareByCode(normalized);
        if (cloudRecord) {
          setRemoteShare(cloudRecord);
          setSearchParams({ code: normalized }, { replace: true });
          return;
        }

        // 2. Fallback: match local device parent code when testing offline/local
        if (
          profile &&
          progress.parentLink?.enabled &&
          progress.parentLink.code === normalized
        ) {
          setRemoteShare({
            ownerId: 'local',
            code: normalized,
            enabled: true,
            nickname: profile.nickname,
            avatarColor: profile.avatarColor,
            summary: localSummary,
          });
          setSearchParams({ code: normalized }, { replace: true });
          return;
        }

        setRemoteShare(null);
        setLookupError(COPY.parent.codeNotFoundError);
      } finally {
        setLookingUp(false);
      }
    },
    [localSummary, profile, progress.parentLink, setSearchParams],
  );

  // Automatically look up ?code=XXXXXX when opened via shared link
  useEffect(() => {
    const queryCode = searchParams.get('code');
    if (queryCode && isValidParentCodeFormat(queryCode) && !remoteShare) {
      void handleLookupCode(queryCode);
    }
  }, [searchParams, remoteShare, handleLookupCode]);

  const handleToggleParentShare = async (enabled: boolean) => {
    const existingCode = progress.parentLink?.code;
    const code = existingCode ?? generateParentCode();
    const nextLink = { code, enabled };

    setSavingLink(true);
    try {
      updateProgress((prev) => ({
        ...prev,
        parentLink: nextLink,
      }));
      if (user) {
        await publishParentLink(nextLink);
      }
      showToast(
        'success',
        enabled ? COPY.parent.shareEnabledOn : COPY.parent.shareEnabledOff,
      );
    } finally {
      setSavingLink(false);
    }
  };

  const handleRegenerateCode = async () => {
    const oldCode = progress.parentLink?.code;
    const nextLink = {
      code: generateParentCode(),
      enabled: progress.parentLink?.enabled ?? true,
    };
    setSavingLink(true);
    try {
      updateProgress((prev) => ({
        ...prev,
        parentLink: nextLink,
      }));
      if (user) {
        await publishParentLink(nextLink, oldCode);
      }
      showToast('success', COPY.parent.copiedCodeToast(nextLink.code));
    } finally {
      setSavingLink(false);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      showToast('success', COPY.parent.copiedCodeToast(code));
    } catch {
      showToast('info', COPY.parent.copiedCodeToast(code));
    }
  };

  const handleCopyShareLink = async (code: string) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#/parent?code=${code}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('success', COPY.parent.copiedLinkToast);
    } catch {
      showToast('info', COPY.parent.copiedLinkToast);
    }
  };

  const isViewingRemote = Boolean(remoteShare);
  const activeSummary: ParentSummarySnapshot | null = remoteShare
    ? remoteShare.summary
    : profile
      ? localSummary
      : null;
  const activeNickname = remoteShare
    ? remoteShare.nickname
    : profile?.nickname ?? null;
  const activeColor = safeMascotColor(
    remoteShare ? remoteShare.avatarColor : profile?.avatarColor,
  );
  const dailyGoalMin = progress.settings.dailyGoalMin ?? 10;

  return (
    <div className="min-h-screen bg-bg text-ink">
      {/* Calm Read-Only Parent Top Bar */}
      <header className="sticky top-0 z-20 flex h-[56px] items-center justify-between gap-4 border-b border-line bg-surface px-5">
        <div className="flex items-center gap-3">
          <Link
            to={profile ? '/' : '/welcome'}
            className="inline-flex h-11 items-center gap-1.5 rounded-button px-2.5 text-[14px] font-bold text-ink-soft transition-colors hover:bg-bg hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {profile ? COPY.parent.backHomeBtn : COPY.parent.startAppBtn}
            </span>
          </Link>
          <div className="h-5 w-px bg-line" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <span className="text-[17px] font-extrabold text-ink">
              {COPY.parent.title}
            </span>
            <Chip variant="status" tone="info">
              {COPY.parent.readOnlyBadge}
            </Chip>
          </div>
        </div>

        <Link
          to={profile ? '/settings' : '/welcome'}
          className="text-[13px] font-bold text-ink-soft hover:text-ink"
        >
          {profile ? COPY.nav.settings : COPY.app.name}
        </Link>
      </header>

      <main className="mx-auto flex max-w-4xl flex-col gap-5 p-6 lg:p-8">
        {/* 6-Digit Parent Code Lookup Bar */}
        <Card padding="md" className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <KeyRound
              className="h-5 w-5 text-primary-ink"
              aria-hidden="true"
            />
            <h1 className="text-[17px] font-extrabold text-ink">
              {COPY.parent.codeLookupTitle}
            </h1>
          </div>
          <p className="text-[14px] text-ink-soft">
            {COPY.parent.codeLookupDesc}
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleLookupCode(codeInput);
            }}
            className="flex flex-wrap items-center gap-2"
          >
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={codeInput}
              onChange={(e) => {
                setCodeInput(e.target.value.replace(/\D/g, '').slice(0, 6));
                setLookupError(null);
              }}
              placeholder={COPY.parent.codePlaceholder}
              aria-label={COPY.parent.codeLookupTitle}
              className="h-11 w-44 rounded-input border border-line bg-bg px-4 text-center font-mono text-[18px] font-extrabold tracking-[0.2em] text-ink"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={lookingUp}
              leftIcon={<Search className="h-4 w-4" />}
            >
              {lookingUp ? COPY.parent.codeLoading : COPY.parent.codeSubmitBtn}
            </Button>

            {isViewingRemote && profile && (
              <Button
                type="button"
                variant="ghost"
                size="md"
                onClick={() => {
                  setRemoteShare(null);
                  setLookupError(null);
                  setSearchParams({}, { replace: true });
                }}
              >
                {COPY.parent.backToMyChildBtn}
              </Button>
            )}
          </form>

          {lookupError && (
            <p
              role="alert"
              className="text-[13px] font-bold text-danger-ink"
            >
              {lookupError}
            </p>
          )}
        </Card>

        {/* Active Remote Banner */}
        {remoteShare && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-card border border-primary/35 bg-primary-tint/50 px-4 py-3 text-[14px] font-bold text-primary-ink">
            <span>
              {COPY.parent.viewingSharedBanner(
                remoteShare.nickname,
                remoteShare.code,
              )}
            </span>
            <Chip variant="status" tone="info">
              {COPY.parent.readOnlyBadge}
            </Chip>
          </div>
        )}

        {/* Read-Only Summary Content */}
        {activeSummary && activeNickname ? (
          <>
            {/* Learner Header */}
            <Card
              padding="md"
              className="flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <Mascot state="idle" color={activeColor} size="sm" />
                <div>
                  <h2 className="text-[20px] font-extrabold text-ink">
                    {activeNickname}님의 탐험 요약
                  </h2>
                  <p className="text-[14px] text-ink-soft">
                    {COPY.parent.kpiStarsBadges(
                      activeSummary.totalStars,
                      activeSummary.badgeCount,
                    )}
                  </p>
                </div>
              </div>
              <Chip variant="status" tone="success">
                Day {Math.min(activeSummary.currentDay, 365)} 진행 중
              </Chip>
            </Card>

            {/* 4 KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card padding="md" className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 text-[13px] font-bold text-ink-soft">
                  <BookOpen className="h-4 w-4 text-primary-ink" aria-hidden="true" />
                  <span>{COPY.parent.kpiCompleted}</span>
                </div>
                <p className="text-[24px] font-extrabold tabular-nums text-ink">
                  {activeSummary.completedCount}
                  <span className="ml-1 text-[14px] font-bold text-ink-soft">
                    / {activeSummary.totalLessons}일
                  </span>
                </p>
              </Card>

              <Card padding="md" className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 text-[13px] font-bold text-ink-soft">
                  <Calendar className="h-4 w-4 text-success-ink" aria-hidden="true" />
                  <span>{COPY.parent.kpiWeeklyAttendance}</span>
                </div>
                <p className="text-[24px] font-extrabold tabular-nums text-ink">
                  {activeSummary.weeklyDaysCount}
                  <span className="ml-1 text-[14px] font-bold text-ink-soft">
                    / 7일
                  </span>
                </p>
                <p className="text-[12px] font-semibold text-ink-soft">
                  {COPY.parent.kpiStreak(activeSummary.streakCount)}
                </p>
              </Card>

              <Card padding="md" className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 text-[13px] font-bold text-ink-soft">
                  <Clock className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                  <span>{COPY.parent.kpiAvgDuration}</span>
                </div>
                <p className="text-[22px] font-extrabold tabular-nums text-ink">
                  {formatDurationKo(activeSummary.avgDurationSec)}
                </p>
              </Card>

              <Card padding="md" className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 text-[13px] font-bold text-ink-soft">
                  <Sparkles className="h-4 w-4 text-pane-explain-ink" aria-hidden="true" />
                  <span>{COPY.parent.kpiDailyGoal}</span>
                </div>
                <p className="text-[24px] font-extrabold tabular-nums text-ink">
                  하루 {activeSummary.dailyGoalMin}분
                </p>
              </Card>
            </div>

            {/* Weekly Attendance Strip */}
            <Card padding="md" className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[16px] font-extrabold text-ink">
                  {COPY.parent.weeklyTitle}
                </h3>
                <span className="text-[13px] font-bold text-primary-ink">
                  {COPY.parent.weeklySummary(activeSummary.weeklyDaysCount)}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {COPY.home.weekdays.map((dayLabel, idx) => {
                  const attended = Boolean(activeSummary.weeklyAttendance[idx]);
                  return (
                    <div
                      key={dayLabel}
                      className={cn(
                        'flex flex-col items-center justify-center gap-1.5 rounded-input border py-3',
                        attended
                          ? 'border-success/40 bg-success-tint text-success-ink'
                          : 'border-line bg-bg text-ink-soft',
                      )}
                    >
                      <span className="text-[13px] font-bold">{dayLabel}</span>
                      <div
                        className={cn(
                          'flex h-7 w-7 items-center justify-center rounded-full',
                          attended
                            ? 'bg-success text-on-success'
                            : 'border border-line bg-surface',
                        )}
                      >
                        {attended && (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Chapter Progress */}
            <Card padding="md" className="flex flex-col gap-3">
              <h3 className="text-[16px] font-extrabold text-ink">
                {COPY.parent.chapterTitle}
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeSummary.chapters.map((ch) => {
                  const percent =
                    ch.total > 0
                      ? Math.round((ch.completed / ch.total) * 100)
                      : 0;
                  return (
                    <div
                      key={ch.chapter}
                      className="flex flex-col gap-1.5 rounded-input border border-line bg-bg p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[14px] font-bold text-ink">
                          Ch{ch.chapter}. {ch.title}
                        </span>
                        <span className="shrink-0 text-[12px] font-bold tabular-nums text-ink-soft">
                          {COPY.parent.chapterDoneCount(ch.completed, ch.total)}
                        </span>
                      </div>
                      <ProgressBar
                        variant="linear"
                        value={percent}
                        tone={percent >= 100 ? 'success' : 'primary'}
                      />
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Recent Gallery Works */}
            <Card padding="md" className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <FolderHeart
                  className="h-5 w-5 text-primary-ink"
                  aria-hidden="true"
                />
                <h3 className="text-[16px] font-extrabold text-ink">
                  {COPY.parent.galleryTitle}
                </h3>
              </div>

              {activeSummary.recentGallery.length === 0 ? (
                <p className="rounded-input border border-line bg-bg px-4 py-5 text-center text-[14px] text-ink-soft">
                  {COPY.parent.galleryEmpty}
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeSummary.recentGallery.map((item) => (
                    <div
                      key={`${item.lessonId}-${item.savedAt}`}
                      className="flex flex-col gap-2 rounded-input border border-line bg-bg p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-extrabold text-ink">
                          {item.lessonId}
                        </span>
                        <span className="text-[12px] text-ink-soft">
                          {item.savedAt.slice(0, 10)}
                        </span>
                      </div>
                      <pre className="max-h-28 overflow-hidden whitespace-pre-wrap break-words rounded-[8px] border border-line bg-code-bg p-2.5 font-mono text-[12px] leading-[1.5] text-ink">
                        {item.codePreview}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Owner-only Controls (Hidden when viewing a remote 6-digit code) */}
            {!isViewingRemote && profile && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {/* 6-Digit Share Code Manager */}
                <Card padding="md" className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[16px] font-extrabold text-ink">
                      {COPY.parent.shareCardTitle}
                    </h3>
                    <Chip
                      variant="status"
                      tone={progress.parentLink?.enabled ? 'success' : 'neutral'}
                    >
                      {progress.parentLink?.enabled
                        ? COPY.parent.shareEnabledOn
                        : COPY.parent.shareEnabledOff}
                    </Chip>
                  </div>
                  <p className="text-[13px] text-ink-soft">
                    {COPY.parent.shareCardDesc}
                  </p>

                  {progress.parentLink?.code && (
                    <div className="flex items-center justify-between gap-2 rounded-input border border-line bg-bg px-4 py-3">
                      <span className="font-mono text-[24px] font-extrabold tracking-[0.22em] text-ink">
                        {progress.parentLink.code}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Button
                          variant="ghost"
                          size="md"
                          onClick={() =>
                            void handleCopyCode(progress.parentLink!.code)
                          }
                          leftIcon={<Copy className="h-4 w-4" />}
                          className="h-9 min-h-[36px] px-2.5 text-[12px]"
                        >
                          {COPY.parent.copyCodeBtn}
                        </Button>
                        <Button
                          variant="ghost"
                          size="md"
                          onClick={() =>
                            void handleCopyShareLink(progress.parentLink!.code)
                          }
                          leftIcon={<Link2 className="h-4 w-4" />}
                          className="h-9 min-h-[36px] px-2.5 text-[12px]"
                        >
                          {COPY.parent.copyLinkBtn}
                        </Button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant={
                        progress.parentLink?.enabled ? 'secondary' : 'primary'
                      }
                      size="md"
                      disabled={savingLink}
                      onClick={() =>
                        void handleToggleParentShare(
                          !progress.parentLink?.enabled,
                        )
                      }
                    >
                      {progress.parentLink?.enabled
                        ? '열람 코드 끄기'
                        : '6자리 코드 켜기'}
                    </Button>
                    {progress.parentLink?.code && (
                      <Button
                        variant="ghost"
                        size="md"
                        disabled={savingLink}
                        onClick={() => void handleRegenerateCode()}
                        leftIcon={<RefreshCw className="h-4 w-4" />}
                      >
                        {COPY.parent.regenerateCodeBtn}
                      </Button>
                    )}
                  </div>

                  <p className="text-[12px] font-medium text-ink-soft">
                    {user
                      ? COPY.parent.cloudCodeReady
                      : COPY.parent.localCodeNotice}
                  </p>
                </Card>

                {/* Daily Learning Time Guidance (10 / 20 min) */}
                <Card padding="md" className="flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-[16px] font-extrabold text-ink">
                      {COPY.parent.dailyGoalCardTitle}
                    </h3>
                    <p className="mt-1 text-[13px] text-ink-soft">
                      {COPY.parent.dailyGoalCardDesc}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-button bg-bg p-1.5">
                    {([10, 20] as const).map((minutes) => (
                      <button
                        key={minutes}
                        type="button"
                        onClick={() => {
                          updateSettings({ dailyGoalMin: minutes });
                          if (user && progress.parentLink?.enabled) {
                            void publishParentLink(progress.parentLink);
                          }
                        }}
                        aria-pressed={dailyGoalMin === minutes}
                        className={cn(
                          'h-11 flex-1 cursor-pointer rounded-button px-3 text-[14px] font-extrabold transition-colors',
                          dailyGoalMin === minutes
                            ? 'bg-primary text-on-primary'
                            : 'text-ink-soft hover:text-ink',
                        )}
                      >
                        {minutes === 10
                          ? COPY.settings.dailyGoal10
                          : COPY.settings.dailyGoal20}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-col gap-1.5 rounded-input bg-bg px-3 py-2 text-[12px] text-ink-soft">
                    <div className="flex items-start gap-2">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-success-ink"
                        aria-hidden="true"
                      />
                      <span>{COPY.settings.privacyBody}</span>
                    </div>
                    <Link
                      to="/legal"
                      className="self-end text-[12px] font-bold text-primary-ink underline-offset-2 hover:underline"
                    >
                      {COPY.legal.openFromSettingsBtn}
                    </Link>
                  </div>
                </Card>
              </div>
            )}
          </>
        ) : (
          <Card
            padding="lg"
            className="flex flex-col items-center gap-3 text-center"
          >
            <Mascot state="idle" color="mint" size="md" />
            <h2 className="text-[19px] font-extrabold text-ink">
              {COPY.parent.noChildYetTitle}
            </h2>
            <p className="max-w-md text-[14px] text-ink-soft">
              {COPY.parent.noChildYetBody}
            </p>
          </Card>
        )}
      </main>

      <Toast
        open={toast.open}
        variant={toast.variant}
        message={toast.message}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
