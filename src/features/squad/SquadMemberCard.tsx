import { Award, Flame, HeartHandshake, Palmtree, Sparkles, Star } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { cn } from '@/lib/utils';
import { Button, Card, Chip, Mascot, ProgressBar, type MascotColor } from '@/ui';
import { formatRelativeTimeKo, type SquadMember } from './squadTypes';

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

export interface SquadMemberCardProps {
  member: SquadMember;
  isMe: boolean;
  onPraise?: (member: SquadMember) => void;
}

/**
 * Non-toxic explorer card: highlights each friend's current topic, effort,
 * streak, and recent highlight — intentionally NO competitive rank numbers.
 */
export function SquadMemberCard({ member, isMe, onPraise }: SquadMemberCardProps) {
  const mascotColor = safeMascotColor(member.avatarColor);
  const completedPercent = Math.min(100, Math.round((member.completedCount / 365) * 100));

  return (
    <Card
      variant="tile"
      padding="sm"
      className={cn(
        'flex flex-col justify-between gap-3.5',
        isMe && 'border-primary/50 bg-primary-tint/25',
      )}
    >
      <div className="flex flex-col gap-3">
        {/* Header: Mascot + Nickname + Gentle Status Badges */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-card border border-line bg-bg">
              <Mascot
                state={member.streakCount >= 3 ? 'cheer' : 'idle'}
                color={mascotColor}
                size="sm"
                className="h-10 w-10"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="truncate text-[16px] font-extrabold text-ink">
                  {member.nickname}
                </h3>
                {isMe && (
                  <Chip tone="info" className="px-2 py-0.5 text-[11px]">
                    {COPY.friends.meBadge}
                  </Chip>
                )}
                {member.role === 'host' && (
                  <Chip tone="warning" className="px-2 py-0.5 text-[11px]">
                    {COPY.friends.hostBadge}
                  </Chip>
                )}
              </div>
              <p className="mt-0.5 text-[12px] font-medium text-ink-soft">
                Day {Math.min(365, member.currentDay)} 탐험 중 ·{' '}
                {formatRelativeTimeKo(member.updatedAtMs)}
              </p>
            </div>
          </div>

          {member.cheersReceived > 0 && (
            <span
              className="inline-flex shrink-0 items-center gap-1 rounded-chip border border-accent/40 bg-accent-tint px-2 py-0.5 text-[12px] font-bold text-accent-ink tabular-nums"
              title="친구들에게 받은 칭찬"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {COPY.friends.cheersReceivedBadge(member.cheersReceived)}
            </span>
          )}
        </div>

        {/* Current Study Topic */}
        <div className="rounded-button border border-line bg-bg px-3 py-2">
          <p className="text-[11px] font-bold text-ink-soft">지금 탐험하는 주제</p>
          <p className="mt-0.5 line-clamp-1 text-[14px] font-bold text-ink">
            {member.currentTopic || `Ch.${member.currentChapter} 파이썬 탐험`}
          </p>
          {member.recentHighlight && (
            <p className="mt-1 line-clamp-1 text-[12px] text-ink-soft">
              ✨ {member.recentHighlight}
            </p>
          )}
        </div>

        {/* 365-Day Journey Progress Bar */}
        <ProgressBar
          value={member.completedCount}
          max={365}
          tone={isMe ? 'primary' : 'success'}
          label={`365일 여정 · ${member.completedCount}일 완료 (${completedPercent}%)`}
        />

        {/* Effort & Growth Indicators (No rank numbers) */}
        <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold text-ink-soft">
          <span className="inline-flex items-center gap-1 rounded-chip border border-line bg-surface px-2.5 py-1 tabular-nums text-ink">
            <Flame className="h-3.5 w-3.5 text-danger" aria-hidden="true" />
            {COPY.friends.streakBadge(member.streakCount)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-chip border border-line bg-surface px-2.5 py-1 tabular-nums text-ink">
            {COPY.friends.weeklyBadge(member.weeklyDaysCount)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-chip border border-line bg-surface px-2.5 py-1 tabular-nums text-ink">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden="true" />
            {member.totalStars}
          </span>
          <span className="inline-flex items-center gap-1 rounded-chip border border-line bg-surface px-2.5 py-1 tabular-nums text-ink">
            <Palmtree className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            Lv.{member.islandLevel}
          </span>
          {member.badgeCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-chip border border-line bg-surface px-2.5 py-1 tabular-nums text-ink">
              <Award className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {member.badgeCount}
            </span>
          )}
        </div>
      </div>

      {/* Action: Send Praise to Friend */}
      {!isMe && onPraise && (
        <Button
          variant="secondary"
          size="md"
          onClick={() => onPraise(member)}
          leftIcon={<HeartHandshake className="h-4 w-4 text-primary" />}
          className="w-full"
        >
          {COPY.friends.praiseFriendBtn}
        </Button>
      )}
    </Card>
  );
}
