import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { useProgressStore } from '@/features/progress/progressStore';
import { pyRunner, type RunnerSnapshot } from '@/features/runner';
import { cn } from '@/lib/utils';
import { Button, Card, Mascot, ProgressBar, type MascotColor } from '@/ui';

const MASCOT_COLORS: MascotColor[] = [
  'mint',
  'sky',
  'lavender',
  'peach',
  'lemon',
  'berry',
];

const NICKNAME_PATTERN = /^[가-힣a-zA-Z0-9]{2,8}$/;

export function OnboardingPage() {
  const navigate = useNavigate();
  const hydrated = useProgressStore((s) => s.hydrated);
  const existingProfile = useProgressStore((s) => s.profile);
  const setProfile = useProgressStore((s) => s.setProfile);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [nickname, setNickname] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<MascotColor>('mint');
  const [nicknameError, setNicknameError] = useState<string | null>(null);
  const [runnerSnap, setRunnerSnap] = useState<RunnerSnapshot>(() =>
    pyRunner.getSnapshot(),
  );

  useEffect(() => {
    const unsubscribe = pyRunner.subscribe(setRunnerSnap);
    return unsubscribe;
  }, []);

  // Preload Pyodide automatically when reaching Step 3 (or start warming up on Step 2)
  useEffect(() => {
    if (step >= 2) {
      void pyRunner.init().catch(() => {
        // Handled cleanly in UI
      });
    }
  }, [step]);

  const handleSaveProfile = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = nickname.trim();
    if (!NICKNAME_PATTERN.test(trimmed)) {
      setNicknameError(COPY.onboarding.nicknameError);
      return;
    }
    setNicknameError(null);
    await setProfile({
      nickname: trimmed,
      avatarColor: selectedColor,
      createdAt: new Date().toISOString(),
    });
    setStep(3);
  };

  if (!hydrated) {
    return <main className="min-h-screen bg-bg" aria-busy="true" />;
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 py-10 text-ink">
      <div className="flex w-full max-w-xl flex-col gap-6">
        {/* Top 3-Step Dots */}
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-extrabold text-ink">
            {COPY.app.name}
          </span>
          <div className="flex items-center gap-2" aria-label={COPY.onboarding.stepLabel(step)}>
            {[1, 2, 3].map((idx) => (
              <span
                key={idx}
                className={cn(
                  'h-2.5 rounded-chip transition-all duration-[200ms]',
                  idx === step
                    ? 'w-8 bg-primary'
                    : idx < step
                      ? 'w-2.5 bg-success'
                      : 'w-2.5 bg-line',
                )}
              />
            ))}
          </div>
        </div>

        {/* Step 1: Welcome */}
        {step === 1 && (
          <Card padding="lg" className="flex flex-col items-center gap-6 text-center">
            <Mascot state="cheer" color={selectedColor} size="lg" />

            <div className="flex flex-col gap-2">
              <h1 className="text-[30px] font-extrabold leading-tight text-ink">
                {COPY.onboarding.step1Title}
              </h1>
              <p className="text-[18px] font-medium text-ink-soft">
                {COPY.onboarding.step1Body}
              </p>
            </div>

            <div className="flex w-full flex-col items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-5 w-5" />}
                onClick={() => setStep(2)}
                className="w-full max-w-xs"
              >
                {COPY.onboarding.step1Cta}
              </Button>

              {existingProfile && (
                <Button
                  variant="ghost"
                  size="md"
                  onClick={() => navigate('/')}
                >
                  {COPY.step2.goHome} ({existingProfile.nickname})
                </Button>
              )}
            </div>

            <div className="flex items-center gap-2 text-[13px] font-semibold text-ink-soft">
              <ShieldCheck className="h-4 w-4 text-success" aria-hidden="true" />
              <span>{COPY.onboarding.privacyNote}</span>
            </div>
          </Card>
        )}

        {/* Step 2: Nickname & Pie Color */}
        {step === 2 && (
          <Card padding="lg">
            <form onSubmit={handleSaveProfile} className="flex flex-col gap-6">
              <div className="flex flex-col items-center gap-3 text-center">
                <Mascot state="idle" color={selectedColor} size="md" />
                <h1 className="text-[24px] font-extrabold leading-snug text-ink">
                  {COPY.onboarding.step2Title}
                </h1>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="onboarding-nickname"
                  className="text-[15px] font-bold text-ink"
                >
                  {COPY.onboarding.nicknameLabel}
                </label>
                <input
                  id="onboarding-nickname"
                  type="text"
                  maxLength={8}
                  value={nickname}
                  onChange={(e) => {
                    setNickname(e.target.value);
                    if (nicknameError) setNicknameError(null);
                  }}
                  placeholder={COPY.onboarding.nicknamePlaceholder}
                  autoFocus
                  className="h-[48px] w-full rounded-input border border-line bg-bg px-4 text-[17px] font-semibold text-ink placeholder:text-ink-soft/70"
                />
                {nicknameError ? (
                  <p role="alert" className="text-[13px] font-bold text-danger-ink">
                    {nicknameError}
                  </p>
                ) : (
                  <p className="text-[13px] font-medium text-ink-soft">
                    {COPY.onboarding.nicknameGuide}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="text-[15px] font-bold text-ink">
                  {COPY.onboarding.colorLabel}
                </span>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {MASCOT_COLORS.map((colorKey) => {
                    const active = selectedColor === colorKey;
                    return (
                      <button
                        key={colorKey}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedColor(colorKey)}
                        className={cn(
                          'flex cursor-pointer flex-col items-center gap-1.5 rounded-input border p-2.5 transition-all',
                          active
                            ? 'border-2 border-primary bg-primary-tint text-primary-ink'
                            : 'border-line bg-bg text-ink-soft hover:border-primary/40 hover:text-ink',
                        )}
                      >
                        <Mascot state="idle" color={colorKey} size="sm" className="h-11 w-11" />
                        <span className="text-[12px] font-bold">
                          {COPY.ui.mascotColors[colorKey]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <Button
                  variant="ghost"
                  size="md"
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                  onClick={() => setStep(1)}
                >
                  {COPY.onboarding.step2Back}
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-5 w-5" />}
                >
                  {COPY.onboarding.step2Next}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Step 3: Pyodide Preload & Launch */}
        {step === 3 && (
          <Card padding="lg" className="flex flex-col items-center gap-6 text-center">
            <Mascot
              state={runnerSnap.status === 'ready' ? 'cheer' : 'think'}
              color={selectedColor}
              size="lg"
            />

            <div className="flex flex-col gap-2">
              <h1 className="text-[26px] font-extrabold leading-snug text-ink">
                {COPY.onboarding.step3Title(nickname.trim() || existingProfile?.nickname || COPY.step0.tempNickname)}
              </h1>
              <p className="text-[16px] font-medium text-ink-soft">
                {runnerSnap.status === 'ready'
                  ? COPY.onboarding.step3Ready
                  : COPY.onboarding.step3Loading(runnerSnap.progress)}
              </p>
            </div>

            <div className="w-full max-w-md">
              <ProgressBar
                variant="linear"
                value={runnerSnap.status === 'ready' ? 100 : runnerSnap.progress}
                showPercent
                tone={runnerSnap.status === 'ready' ? 'success' : 'primary'}
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                leftIcon={
                  runnerSnap.status === 'ready' ? (
                    <Check className="h-5 w-5" />
                  ) : undefined
                }
                rightIcon={<ArrowRight className="h-5 w-5" />}
                onClick={() => navigate('/lesson/1')}
              >
                {COPY.onboarding.step3StartDay1}
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/')}
              >
                {COPY.onboarding.step3GoHome}
              </Button>
            </div>
          </Card>
        )}
      </div>
    </main>
  );
}
