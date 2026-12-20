import { useEffect, useState } from 'react';
import { MessageCircle, Send, Trash2 } from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { useProgressStore } from '@/features/progress/progressStore';
import { playSfx } from '@/lib/sfx';
import type { UserProfile } from '@/lib/schema';
import { cn } from '@/lib/utils';
import { Button, Card, Chip, Mascot, type ChipTone, type MascotColor } from '@/ui';
import {
  addPostComment,
  deletePostComment,
  loadPostCheers,
  loadPostComments,
  togglePostCheer,
} from './squadService';
import {
  CHEER_STICKERS,
  type CheerStickerId,
  formatRelativeTimeKo,
  MAX_COMMENT_LENGTH,
  PRAISE_PRESETS,
  type SquadCheer,
  type SquadComment,
  type SquadPost,
  type SquadPostKind,
} from './squadTypes';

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

const KIND_TONES: Record<SquadPostKind, ChipTone> = {
  lesson: 'success',
  project: 'info',
  streak: 'warning',
  cheer: 'danger',
  welcome: 'neutral',
};

export interface SquadPostCardProps {
  squadCode: string;
  post: SquadPost;
  currentUid: string;
  currentProfile: UserProfile | null;
  onDeletePost?: (postId: string) => void;
  onNotify: (message: string, variant?: 'info' | 'success' | 'error') => void;
}

export function SquadPostCard({
  squadCode,
  post,
  currentUid,
  currentProfile,
  onDeletePost,
  onNotify,
}: SquadPostCardProps) {
  const [cheers, setCheers] = useState<SquadCheer[]>([]);
  const [cheersLoaded, setCheersLoaded] = useState(false);
  const [cheerBusy, setCheerBusy] = useState(false);

  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comments, setComments] = useState<SquadComment[]>([]);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [commentBusy, setCommentBusy] = useState(false);

  // Load cheers on mount only when post already has cheers (saves Firestore reads!)
  useEffect(() => {
    let cancelled = false;
    if (post.cheersCount === 0 && !cheersLoaded) {
      setCheers([]);
      setCheersLoaded(true);
      return;
    }
    void loadPostCheers(squadCode, post.id)
      .then((list) => {
        if (!cancelled) {
          setCheers(list);
          setCheersLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setCheersLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, [squadCode, post.id, post.cheersCount, cheersLoaded]);

  const myCheer = cheers.find((c) => c.uid === currentUid) ?? null;

  const stickerCounts = cheers.reduce<Record<CheerStickerId, number>>(
    (acc, item) => {
      acc[item.sticker] = (acc[item.sticker] ?? 0) + 1;
      return acc;
    },
    { like: 0, fire: 0, clap: 0, star: 0 },
  );

  async function handleToggleSticker(sticker: CheerStickerId) {
    if (cheerBusy) return;
    setCheerBusy(true);
    try {
      const result = await togglePostCheer({
        squadCode,
        postId: post.id,
        uid: currentUid,
        profile: currentProfile,
        sticker,
        existingSticker: myCheer?.sticker ?? null,
      });

      const soundOn = useProgressStore.getState().progress.settings.sound;
      if (result === 'added' || result === 'switched') {
        playSfx('coin', soundOn);
      } else {
        playSfx('click', soundOn);
      }

      const refreshed = await loadPostCheers(squadCode, post.id);
      setCheers(refreshed);
    } catch {
      onNotify('응원 스티커를 누르는 중 잠시 문제가 생겼어요.', 'error');
    } finally {
      setCheerBusy(false);
    }
  }

  async function handleToggleComments() {
    const nextOpen = !commentsOpen;
    setCommentsOpen(nextOpen);
    playSfx('click', useProgressStore.getState().progress.settings.sound);
    if (nextOpen) {
      setCommentsLoading(true);
      try {
        const list = await loadPostComments(squadCode, post.id);
        setComments(list);
      } catch {
        onNotify('댓글을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.', 'error');
      } finally {
        setCommentsLoading(false);
      }
    }
  }

  async function submitComment(rawText: string, presetId?: string) {
    if (commentBusy) return;
    setCommentBusy(true);
    try {
      const result = await addPostComment({
        squadCode,
        postId: post.id,
        authorUid: currentUid,
        profile: currentProfile,
        text: rawText,
        presetId,
      });
      if (!result.ok) {
        onNotify(result.message, 'error');
        return;
      }
      playSfx('coin', useProgressStore.getState().progress.settings.sound);
      setComments((prev) => [...prev, result.comment]);
      if (!presetId) {
        setCommentText('');
      }
      onNotify(
        result.hadPii
          ? COPY.friends.commentPiiMaskedToast
          : COPY.friends.commentAddedToast,
        'success',
      );
    } catch {
      onNotify('댓글을 등록하지 못했어요. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      setCommentBusy(false);
    }
  }

  async function handleDeleteComment(commentId: string) {
    try {
      await deletePostComment({
        squadCode,
        postId: post.id,
        commentId,
      });
      playSfx('click', useProgressStore.getState().progress.settings.sound);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      onNotify(COPY.friends.commentDeletedToast, 'info');
    } catch {
      onNotify('댓글을 삭제하지 못했어요.', 'error');
    }
  }

  const isMyPost = post.authorUid === currentUid;
  const kindLabel = COPY.friends.postKindLabels[post.kind] ?? COPY.friends.postKindLabels.lesson;

  return (
    <Card padding="sm" className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card border border-line bg-bg">
            <Mascot
              state={post.kind === 'cheer' ? 'cheer' : 'idle'}
              color={safeMascotColor(post.authorAvatarColor)}
              size="sm"
              className="h-8 w-8"
            />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="truncate text-[15px] font-extrabold text-ink">
                {post.authorNickname}
              </span>
              <Chip tone={KIND_TONES[post.kind]} className="px-2 py-0.5 text-[11px]">
                {kindLabel}
              </Chip>
              <span className="text-[12px] font-medium text-ink-soft">
                {formatRelativeTimeKo(post.createdAtMs)}
              </span>
            </div>
          </div>
        </div>

        {isMyPost && onDeletePost && (
          <button
            type="button"
            onClick={() => onDeletePost(post.id)}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-button text-ink-soft transition-colors hover:bg-bg hover:text-danger"
            aria-label="내 소식 삭제"
            title="내 소식 삭제"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1 pl-0.5">
        <p className="text-[15px] font-extrabold text-ink">{post.title}</p>
        <p className="text-[14px] leading-relaxed text-ink-soft">{post.body}</p>
      </div>

      {/* Who cheered summary */}
      {cheers.length > 0 && (
        <p className="text-[12px] font-medium text-ink-soft">
          {cheers
            .slice(0, 4)
            .map((c) => c.nickname)
            .join(', ')}
          {cheers.length > 4 ? ` 외 ${cheers.length - 4}명` : ''}님이 응원했어요
        </p>
      )}

      {/* Action Bar: 4 Cheer Stickers + Comments Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="응원 스티커">
          {CHEER_STICKERS.map((sticker) => {
            const active = myCheer?.sticker === sticker.id;
            const count = stickerCounts[sticker.id] ?? 0;
            return (
              <button
                key={sticker.id}
                type="button"
                disabled={cheerBusy}
                onClick={() => void handleToggleSticker(sticker.id)}
                aria-pressed={active}
                className={cn(
                  'inline-flex h-9 cursor-pointer items-center gap-1 rounded-chip border px-2.5 text-[13px] font-bold transition-all',
                  'hover:scale-[1.03] active:scale-[0.97] disabled:opacity-50',
                  active
                    ? 'border-primary bg-primary-tint text-primary-ink'
                    : 'border-line bg-bg text-ink-soft hover:border-primary/40 hover:text-ink',
                )}
                title={sticker.label}
              >
                <span aria-hidden="true">{sticker.emoji}</span>
                <span className="hidden sm:inline">{sticker.label}</span>
                {count > 0 && (
                  <span className="ml-0.5 tabular-nums text-[12px]">{count}</span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => void handleToggleComments()}
          aria-expanded={commentsOpen}
          className={cn(
            'inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-chip border px-3 text-[13px] font-bold transition-colors',
            commentsOpen
              ? 'border-primary bg-primary-tint text-primary-ink'
              : 'border-line bg-bg text-ink-soft hover:text-ink',
          )}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="tabular-nums">
            {COPY.friends.commentsToggleBtn(Math.max(post.commentsCount, comments.length))}
          </span>
        </button>
      </div>

      {/* Expandable Child-Safe Comments Section */}
      {commentsOpen && (
        <div className="flex flex-col gap-3 rounded-button border border-line bg-bg p-3">
          {/* Existing Comments */}
          {commentsLoading ? (
            <p className="text-[13px] text-ink-soft">댓글을 불러오는 중…</p>
          ) : comments.length === 0 ? (
            <p className="text-[13px] text-ink-soft">{COPY.friends.commentsEmpty}</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {comments.map((cmt) => (
                <li
                  key={cmt.id}
                  className="flex items-start justify-between gap-2 rounded-button border border-line bg-surface px-3 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-extrabold text-ink">
                        {cmt.authorNickname}
                      </span>
                      <span className="text-[11px] text-ink-soft">
                        {formatRelativeTimeKo(cmt.createdAtMs)}
                      </span>
                    </div>
                    <p className="mt-0.5 break-words text-[13px] text-ink">
                      {cmt.text}
                    </p>
                  </div>
                  {cmt.authorUid === currentUid && (
                    <button
                      type="button"
                      onClick={() => void handleDeleteComment(cmt.id)}
                      className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-button text-ink-soft hover:bg-bg hover:text-danger"
                      aria-label="내 댓글 삭제"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}

          {/* 1-Tap Praise Presets */}
          <div className="flex flex-wrap gap-1.5">
            {PRAISE_PRESETS.slice(0, 4).map((preset) => (
              <button
                key={preset.id}
                type="button"
                disabled={commentBusy}
                onClick={() => void submitComment(preset.text, preset.id)}
                className="cursor-pointer rounded-chip border border-line bg-surface px-2.5 py-1 text-[12px] font-bold text-ink-soft transition-colors hover:border-primary/50 hover:bg-primary-tint hover:text-primary-ink disabled:opacity-50"
              >
                {preset.text}
              </button>
            ))}
          </div>

          {/* Short Custom Comment Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void submitComment(commentText);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              maxLength={MAX_COMMENT_LENGTH}
              placeholder={COPY.friends.commentPlaceholder}
              className="h-[40px] min-w-0 flex-1 rounded-button border border-line bg-surface px-3 text-[14px] text-ink placeholder:text-ink-soft/70 focus:border-primary focus:outline-none"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={commentBusy}
              disabled={!commentText.trim()}
              leftIcon={<Send className="h-4 w-4" />}
              className="h-[40px] px-3.5 text-[14px]"
            >
              {COPY.friends.commentSendBtn}
            </Button>
          </form>
        </div>
      )}
    </Card>
  );
}
