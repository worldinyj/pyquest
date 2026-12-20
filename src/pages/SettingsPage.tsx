import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Clock,
  Cloud,
  CloudOff,
  Download,
  HelpCircle,
  LogIn,
  LogOut,
  Moon,
  ShieldCheck,
  Smartphone,
  Sun,
  Type,
  Upload,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { useAuthStore } from '@/features/auth/authStore';
import { useProgressStore } from '@/features/progress/progressStore';
import { PWAInstallButton, usePWAInstall } from '@/features/pwa';
import { useTourStore } from '@/features/tour';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';
import { Button, Card, Chip, Toast, type ToastVariant } from '@/ui';

/**
 * SCR-07 설정 화면
 * - 계정 연동 · 클라우드 동기화 (Google 로그인 / 로컬→클라우드 이관 / JSON 백업)
 * - 보호자 요약 바로가기 (SCR-08)
 * - 하루 학습 시간 안내 (10분 / 20분)
 * - 효과음 · 화면 테마 · 본문 글자 크기 · 개인정보 안내
 */
export function SettingsPage() {
  const navigate = useNavigate();
  const settings = useProgressStore((s) => s.progress.settings);
  const currentDay = useProgressStore((s) => s.progress.currentDay);
  const parentLink = useProgressStore((s) => s.progress.parentLink);
  const updateSettings = useProgressStore((s) => s.updateSettings);
  const exportData = useProgressStore((s) => s.exportData);
  const importData = useProgressStore((s) => s.importData);
  const startTour = useTourStore((s) => s.startTour);

  const user = useAuthStore((s) => s.user);
  const syncStatus = useAuthStore((s) => s.syncStatus);
  const syncMessage = useAuthStore((s) => s.syncMessage);
  const signInWithGoogle = useAuthStore((s) => s.signInWithGoogle);
  const signOutGoogle = useAuthStore((s) => s.signOutGoogle);
  const { isInstalled } = usePWAInstall();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [busyAuth, setBusyAuth] = useState(false);
  const [toast, setToast] = useState<{
    open: boolean;
    variant: ToastVariant;
    message: string;
  }>({ open: false, variant: 'info', message: '' });

  const showToast = (variant: ToastVariant, message: string) => {
    setToast({ open: true, variant, message });
  };

  const handleToggleSound = (enabled: boolean) => {
    updateSettings({ sound: enabled });
    if (enabled) {
      playSfx('coin', true);
    }
  };

  const handleGoogleSignIn = async () => {
    setBusyAuth(true);
    try {
      const res = await signInWithGoogle();
      showToast(res.ok ? 'success' : 'info', res.message);
    } finally {
      setBusyAuth(false);
    }
  };

  const handleSignOut = async () => {
    setBusyAuth(true);
    try {
      await signOutGoogle();
      showToast('info', COPY.account.signedOutToast);
    } finally {
      setBusyAuth(false);
    }
  };

  const handleExportJson = async () => {
    const json = await exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pyquest-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('success', COPY.account.exportedToast);
  };

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      await importData(text);
      showToast('success', COPY.account.importedToast);
    } catch {
      showToast('error', COPY.account.importErrorToast);
    }
  };

  const dailyGoalMin = settings.dailyGoalMin ?? 10;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5">
      <div>
        <h1 className="text-[26px] font-extrabold text-ink">
          {COPY.settings.title}
        </h1>
        <p className="mt-1 text-[15px] text-ink-soft">
          {COPY.settings.subtitle}
        </p>
      </div>

      {/* Account & Cloud Sync (T-120, T-121, T-122) */}
      <Card padding="md" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-primary-tint text-primary-ink">
              {user ? (
                <Cloud className="h-5 w-5" aria-hidden="true" />
              ) : (
                <CloudOff className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[16px] font-extrabold text-ink">
                  {COPY.account.title}
                </h2>
                <Chip
                  variant="status"
                  tone={
                    syncStatus === 'synced'
                      ? 'success'
                      : syncStatus === 'syncing'
                        ? 'info'
                        : syncStatus === 'error'
                          ? 'warning'
                          : 'neutral'
                  }
                >
                  {syncStatus === 'synced'
                    ? COPY.account.syncedStatus
                    : syncStatus === 'syncing'
                      ? COPY.account.syncingStatus
                      : syncStatus === 'error'
                        ? COPY.account.errorStatus
                        : COPY.account.localStatus}
                </Chip>
              </div>
              <p className="mt-1 text-[13px] text-ink-soft">
                {user
                  ? COPY.account.signedInAs(
                      user.displayName || user.email || 'Google',
                    )
                  : COPY.account.subtitle}
              </p>
              {!user && (
                <p className="mt-1 text-[12px] font-medium text-primary-ink">
                  {COPY.account.localNotice}
                </p>
              )}
              {syncMessage && (
                <p className="mt-1 text-[12px] font-semibold text-danger-ink">
                  {syncMessage}
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {user ? (
              <Button
                variant="secondary"
                size="md"
                disabled={busyAuth}
                onClick={() => void handleSignOut()}
                leftIcon={<LogOut className="h-4 w-4" />}
              >
                {COPY.account.signOutBtn}
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                disabled={busyAuth}
                onClick={() => void handleGoogleSignIn()}
                leftIcon={<LogIn className="h-4 w-4" />}
              >
                {COPY.account.connectGoogleBtn}
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
          <span className="text-[13px] font-bold text-ink-soft">
            {COPY.account.backupTitle}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="ghost"
              size="md"
              onClick={() => void handleExportJson()}
              leftIcon={<Download className="h-4 w-4" />}
              className="h-10 min-h-[40px] px-3 text-[13px]"
            >
              {COPY.account.exportBtn}
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => fileInputRef.current?.click()}
              leftIcon={<Upload className="h-4 w-4" />}
              className="h-10 min-h-[40px] px-3 text-[13px]"
            >
              {COPY.account.importBtn}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => void handleImportFile(e)}
              className="hidden"
              aria-label={COPY.account.importBtn}
            />
          </div>
        </div>
      </Card>

      {/* Parent Summary Link Card (SCR-08, T-123) */}
      <Card padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-pane-explain-tint text-pane-explain-ink">
            <Users className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-[16px] font-extrabold text-ink">
                {COPY.parent.openFromSettingsTitle}
              </h2>
              {parentLink?.enabled && (
                <Chip variant="code">{parentLink.code}</Chip>
              )}
            </div>
            <p className="text-[13px] text-ink-soft">
              {COPY.parent.openFromSettingsDesc}
            </p>
          </div>
        </div>

        <Link
          to="/parent"
          className="inline-flex h-11 items-center justify-center rounded-button bg-primary-tint px-4 text-[14px] font-extrabold text-primary-ink transition-colors hover:bg-primary hover:text-on-primary"
        >
          {COPY.parent.openParentPageBtn}
        </Link>
      </Card>

      {/* Daily Learning Goal Setting (10 / 20 min, T-124) */}
      <Card padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-button bg-accent-tint text-accent-ink">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[16px] font-extrabold text-ink">
              {COPY.settings.dailyGoalTitle}
            </h2>
            <p className="text-[13px] text-ink-soft">
              {COPY.settings.dailyGoalDesc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-button bg-bg p-1">
          {([10, 20] as const).map((minutes) => (
            <button
              key={minutes}
              type="button"
              onClick={() => updateSettings({ dailyGoalMin: minutes })}
              aria-pressed={dailyGoalMin === minutes}
              className={cn(
                'h-11 cursor-pointer rounded-button px-3.5 text-[14px] font-bold transition-colors',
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
      </Card>

      {/* Sound SFX Toggle (T-157) */}
      <Card padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-button bg-primary-tint text-primary-ink">
            {settings.sound ? (
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div>
            <h2 className="text-[16px] font-extrabold text-ink">
              {COPY.settings.soundTitle}
            </h2>
            <p className="text-[13px] text-ink-soft">
              {COPY.settings.soundDesc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-button bg-bg p-1">
          <button
            type="button"
            onClick={() => handleToggleSound(true)}
            aria-pressed={settings.sound}
            className={cn(
              'h-11 min-w-[72px] cursor-pointer rounded-button px-3 text-[14px] font-bold transition-colors',
              settings.sound
                ? 'bg-primary text-on-primary'
                : 'text-ink-soft hover:text-ink',
            )}
          >
            {COPY.settings.soundOn}
          </button>
          <button
            type="button"
            onClick={() => handleToggleSound(false)}
            aria-pressed={!settings.sound}
            className={cn(
              'h-11 min-w-[72px] cursor-pointer rounded-button px-3 text-[14px] font-bold transition-colors',
              !settings.sound
                ? 'bg-primary text-on-primary'
                : 'text-ink-soft hover:text-ink',
            )}
          >
            {COPY.settings.soundOff}
          </button>
        </div>
      </Card>

      {/* Theme Toggle */}
      <Card padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-button bg-accent-tint text-accent-ink">
            {settings.theme === 'dark' ? (
              <Moon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Sun className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div>
            <h2 className="text-[16px] font-extrabold text-ink">
              {COPY.settings.themeTitle}
            </h2>
            <p className="text-[13px] text-ink-soft">
              {COPY.settings.themeDesc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-button bg-bg p-1">
          <button
            type="button"
            onClick={() => updateSettings({ theme: 'light' })}
            aria-pressed={settings.theme === 'light'}
            className={cn(
              'h-11 cursor-pointer rounded-button px-3.5 text-[14px] font-bold transition-colors',
              settings.theme === 'light'
                ? 'bg-primary text-on-primary'
                : 'text-ink-soft hover:text-ink',
            )}
          >
            {COPY.settings.themeLight}
          </button>
          <button
            type="button"
            onClick={() => updateSettings({ theme: 'dark' })}
            aria-pressed={settings.theme === 'dark'}
            className={cn(
              'h-11 cursor-pointer rounded-button px-3.5 text-[14px] font-bold transition-colors',
              settings.theme === 'dark'
                ? 'bg-primary text-on-primary'
                : 'text-ink-soft hover:text-ink',
            )}
          >
            {COPY.settings.themeDark}
          </button>
        </div>
      </Card>

      {/* Font Scale */}
      <Card padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-button bg-success-tint text-success-ink">
            <Type className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[16px] font-extrabold text-ink">
              {COPY.settings.fontTitle}
            </h2>
            <p className="text-[13px] text-ink-soft">
              {COPY.settings.fontDesc}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-button bg-bg p-1">
          {(
            [
              [0, COPY.settings.fontScaleOptions['-1']],
              [1, COPY.settings.fontScaleOptions['0']],
              [2, COPY.settings.fontScaleOptions['1']],
            ] as const
          ).map(([scale, label]) => (
            <button
              key={scale}
              type="button"
              onClick={() => updateSettings({ fontScale: scale })}
              aria-pressed={settings.fontScale === scale}
              className={cn(
                'h-11 cursor-pointer rounded-button px-3 text-[13px] font-bold transition-colors',
                settings.fontScale === scale
                  ? 'bg-primary text-on-primary'
                  : 'text-ink-soft hover:text-ink',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </Card>

      {/* PWA Install & Offline Learning */}
      <Card padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-primary-tint text-primary-ink">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-[16px] font-extrabold text-ink">
                {COPY.pwa.settingsCardTitle}
              </h2>
              {isInstalled && (
                <Chip variant="status" tone="success">
                  {COPY.pwa.installedBadge}
                </Chip>
              )}
            </div>
            <p className="mt-1 text-[13px] text-ink-soft">
              {COPY.pwa.settingsCardSubtitle}
            </p>
          </div>
        </div>
        <PWAInstallButton />
      </Card>

      {/* Interactive Onboarding Tour Replay */}
      <Card padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-primary-tint text-primary-ink">
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-[16px] font-extrabold text-ink">
              {COPY.tour.settingsTitle}
            </h2>
            <p className="mt-1 text-[13px] text-ink-soft">
              {COPY.tour.settingsDesc}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              playSfx('click', settings.sound);
              navigate('/');
              window.setTimeout(() => startTour('home'), 200);
            }}
          >
            {COPY.tour.replayHomeBtn}
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              playSfx('click', settings.sound);
              const safeDay = Math.min(365, Math.max(1, currentDay));
              navigate(`/lesson/${safeDay}`);
              window.setTimeout(() => startTour('lesson'), 400);
            }}
          >
            {COPY.tour.replayLessonBtn}
          </Button>
        </div>
      </Card>

      {/* Privacy Notice & Legal Draft Link (T-134) */}
      <Card padding="md" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 h-5 w-5 shrink-0 text-success-ink"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-[15px] font-extrabold text-ink">
              {COPY.settings.privacyTitle}
            </h2>
            <p className="mt-1 text-[14px] text-ink-soft">
              {COPY.settings.privacyBody}
            </p>
          </div>
        </div>
        <Link
          to="/legal"
          className="inline-flex h-10 items-center justify-center rounded-button border border-line bg-bg px-3.5 text-[13px] font-bold text-ink transition-colors hover:border-primary hover:text-primary-ink"
        >
          {COPY.legal.openFromSettingsBtn}
        </Link>
      </Card>

      <Toast
        open={toast.open}
        variant={toast.variant}
        message={toast.message}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
