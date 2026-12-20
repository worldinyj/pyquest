import { useEffect, useState } from 'react';
import { CheckCircle2, Gift, Sparkles, Target } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { getQuestDefinition } from '@/data/quests';
import { AttendanceCalendar } from '@/features/game/AttendanceCalendar';
import { claimCalendarToday } from '@/features/game/calendarEngine';
import { ChestOpenModal } from '@/features/game/ChestOpenModal';
import {
  claimQuestReward,
  syncQuestsForDate,
} from '@/features/game/questEngine';
import { useProgressStore } from '@/features/progress/progressStore';
import type { ChestTier, QuestState } from '@/lib/schema';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';
import { Button, Card, ProgressBar, Toast } from '@/ui';

interface QuestRowProps {
  quest: QuestState;
  onClaim: () => void;
}

function QuestRowCard({ quest, onClaim }: QuestRowProps) {
  const def = getQuestDefinition(quest.id);
  const completed = quest.progress >= quest.goal;

  return (
    <Card
      padding="md"
      className={cn(
        'flex flex-col gap-3 border-2 transition-colors',
        completed && !quest.claimed
          ? 'border-success bg-success-tint/45'
          : 'border-line',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-bg text-[22px]"
            aria-hidden="true"
          >
            {def?.emoji ?? '⭐'}
          </span>
          <div>
            <p className="text-[16px] font-extrabold text-ink">
              {def?.title ?? quest.id}
            </p>
            <p className="text-[13px] text-ink-soft">
              {def?.description ?? ''}
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-chip border border-coin/40 bg-accent-tint px-2.5 py-1 text-[13px] font-extrabold tabular-nums text-accent-ink">
          <span aria-hidden="true">🪙</span>
          <span>+{def?.rewardCoins ?? 10}</span>
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-[180px] flex-1">
          <ProgressBar
            variant="linear"
            value={quest.progress}
            max={quest.goal}
            label={COPY.quests.inProgressBadge(quest.progress, quest.goal)}
            tone={completed ? 'success' : 'primary'}
          />
        </div>

        {quest.claimed ? (
          <span className="inline-flex items-center gap-1 text-[13px] font-extrabold text-success-ink">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{COPY.quests.claimedBadge}</span>
          </span>
        ) : completed ? (
          <Button
            variant="success"
            size="md"
            className="h-10 min-h-[40px] px-4 text-[14px]"
            onClick={onClaim}
          >
            {COPY.quests.claimBtn}
          </Button>
        ) : null}
      </div>
    </Card>
  );
}

/**
 * SCR-12 퀘스트 & 보물상자 화면 (T-147)
 */
export function QuestsPage() {
  const progress = useProgressStore((s) => s.progress);
  const updateProgress = useProgressStore((s) => s.updateProgress);

  const [openingChest, setOpeningChest] = useState<{
    id: string;
    tier: ChestTier;
  } | null>(null);
  const [toast, setToast] = useState<{ open: boolean; message: string }>({
    open: false,
    message: '',
  });

  // 날짜/주차 변경 시 자동 재생성 (불이익 없음)
  useEffect(() => {
    const synced = syncQuestsForDate(useProgressStore.getState().progress.game);
    if (synced !== useProgressStore.getState().progress.game) {
      updateProgress((prev) => ({
        ...prev,
        game: syncQuestsForDate(prev.game),
      }));
    }
  }, [updateProgress]);

  const { daily, weekly } = progress.game.quests;
  const chests = progress.game.chests;
  const dailyDoneCount = daily.filter((q) => q.progress >= q.goal).length;
  const weeklyDoneCount = weekly.filter((q) => q.progress >= q.goal).length;

  const handleClaim = (scope: 'daily' | 'weekly', questId: string) => {
    let coinsAwarded = 0;
    updateProgress((prev) => {
      const res = claimQuestReward(prev, scope, questId);
      coinsAwarded = res.coinsAwarded;
      return res.nextProgress;
    });

    if (coinsAwarded > 0) {
      playSfx('coin', progress.settings.sound);
      setToast({ open: true, message: COPY.quests.claimedToast(coinsAwarded) });
    }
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
    setToast({
      open: true,
      message: COPY.calendar.claimedToast(res.slot.label),
    });
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <div>
        <h1 className="flex items-center gap-2 text-[26px] font-extrabold text-ink">
          <Target className="h-7 w-7 text-primary" aria-hidden="true" />
          <span>{COPY.quests.title}</span>
        </h1>
        <p className="mt-1 text-[15px] text-ink-soft">{COPY.quests.subtitle}</p>
      </div>

      {/* 7-Day Attendance Calendar (FR-23, T-162: carry-over with zero penalty) */}
      <AttendanceCalendar
        progress={progress}
        onClaimToday={handleClaimCalendar}
      />

      {/* Waiting Treasure Chests Shelf */}
      <Card padding="md" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-[17px] font-extrabold text-ink">
            <Gift className="h-5 w-5 text-accent-ink" aria-hidden="true" />
            <span>{COPY.quests.chestsTitle}</span>
          </h2>
          <span className="rounded-chip bg-accent-tint px-2.5 py-0.5 text-[12px] font-extrabold text-accent-ink">
            {chests.length}개
          </span>
        </div>

        {chests.length === 0 ? (
          <p className="rounded-input border border-dashed border-line bg-bg px-4 py-3 text-[14px] text-ink-soft">
            {COPY.quests.chestsEmpty}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {chests.map((chest) => (
              <div
                key={chest.id}
                className="flex items-center justify-between gap-3 rounded-input border-2 border-accent/60 bg-accent-tint/60 p-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[28px] leading-none" aria-hidden="true">
                    {chest.tier === 'chapter' ? '👑' : '🎁'}
                  </span>
                  <span className="text-[15px] font-extrabold text-ink">
                    {COPY.chest.tiers[chest.tier]}
                  </span>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  className="h-10 min-h-[40px] px-3.5 text-[13px]"
                  onClick={() =>
                    setOpeningChest({ id: chest.id, tier: chest.tier })
                  }
                >
                  {COPY.quests.openChestBtn}
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Daily Quests (3 cards + daily chest progress) */}
      <section className="flex flex-col gap-3" aria-label={COPY.quests.dailyTitle}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[19px] font-extrabold text-ink">
              {COPY.quests.dailyTitle}
            </h2>
            <p className="text-[13px] text-ink-soft">{COPY.quests.dailySub}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-chip bg-primary-tint px-3 py-1 text-[13px] font-extrabold text-primary-ink">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>
              🎁 {dailyDoneCount} / {daily.length || 3}
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {daily.map((quest) => (
            <QuestRowCard
              key={quest.id}
              quest={quest}
              onClaim={() => handleClaim('daily', quest.id)}
            />
          ))}
        </div>
      </section>

      {/* Weekly Quests */}
      <section className="flex flex-col gap-3" aria-label={COPY.quests.weeklyTitle}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[19px] font-extrabold text-ink">
              {COPY.quests.weeklyTitle}
            </h2>
            <p className="text-[13px] text-ink-soft">{COPY.quests.weeklySub}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-chip bg-bg px-3 py-1 text-[13px] font-extrabold text-ink-soft">
            <span>
              주간 완료 {weeklyDoneCount} / {weekly.length || 3}
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {weekly.map((quest) => (
            <QuestRowCard
              key={quest.id}
              quest={quest}
              onClaim={() => handleClaim('weekly', quest.id)}
            />
          ))}
        </div>
      </section>

      {openingChest && (
        <ChestOpenModal
          open={Boolean(openingChest)}
          chestId={openingChest.id}
          tier={openingChest.tier}
          onClose={() => setOpeningChest(null)}
        />
      )}

      <Toast
        open={toast.open}
        variant="success"
        message={toast.message}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
