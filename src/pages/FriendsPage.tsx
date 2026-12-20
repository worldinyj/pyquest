import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Copy,
  HeartHandshake,
  LogOut,
  Plus,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';
import { COPY } from '@/data/copy.ko';
import { useAuthStore } from '@/features/auth/authStore';
import { useProgressStore } from '@/features/progress/progressStore';
import {
  cheerFriendDirectly,
  createSquad,
  createSquadPost,
  deleteSquadPost,
  getSquadInfo,
  joinSquadByCode,
  leaveSquad,
  listMySquads,
  MAX_POST_BODY_LENGTH,
  MAX_SQUAD_MEMBERS,
  MAX_SQUAD_NAME_LENGTH,
  normalizeSquadCode,
  PRAISE_PRESETS,
  sanitizeFriendlyText,
  SQUAD_EMOJIS,
  type SquadInfo,
  type SquadMember,
  type SquadPost,
  subscribeSquadMembers,
  subscribeSquadPosts,
  syncMemberSnapshotInSquad,
  type UserSquadMembership,
} from '@/features/squad';
import { playSfx } from '@/lib/sfx';
import { cn } from '@/lib/utils';
import {
  Button,
  Card,
  Chip,
  Mascot,
  Modal,
  Toast,
  type MascotColor,
  type ToastVariant,
} from '@/ui';
import { SquadMemberCard } from '@/features/squad/SquadMemberCard';
import { SquadPostCard } from '@/features/squad/SquadPostCard';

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

interface ToastState {
  message: string;
  variant: ToastVariant;
}

export function FriendsPage() {
  const authReady = useAuthStore((s) => s.authReady);
  const user = useAuthStore((s) => s.user);
  const signInWithGoogle = useAuthStore((s) => s.signInWithGoogle);

  const profile = useProgressStore((s) => s.profile);
  const progress = useProgressStore((s) => s.progress);
  const soundEnabled = progress.settings.sound;

  const [memberships, setMemberships] = useState<UserSquadMembership[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const [activeSquad, setActiveSquad] = useState<SquadInfo | null>(null);
  const [members, setMembers] = useState<SquadMember[]>([]);
  const [posts, setPosts] = useState<SquadPost[]>([]);
  const [syncingProgress, setSyncingProgress] = useState(false);

  // Create / Join form state
  const [newSquadName, setNewSquadName] = useState('');
  const [newSquadEmoji, setNewSquadEmoji] = useState<string>(SQUAD_EMOJIS[0]);
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [formBusy, setFormBusy] = useState(false);
  const [addSquadModalOpen, setAddSquadModalOpen] = useState(false);
  const [leaveModalOpen, setLeaveModalOpen] = useState(false);

  // Feed shout-out composer state
  const [shoutText, setShoutText] = useState('');
  const [shoutBusy, setShoutBusy] = useState(false);

  // Direct friend praise modal state
  const [praiseTarget, setPraiseTarget] = useState<SquadMember | null>(null);
  const [praiseText, setPraiseText] = useState('');
  const [praiseBusy, setPraiseBusy] = useState(false);

  // Sign-in loading & Toast
  const [signingIn, setSigningIn] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const notify = useCallback((message: string, variant: ToastVariant = 'info') => {
    setToast({ message, variant });
  }, []);

  // 1. Load user's joined squads once signed in
  const refreshMySquads = useCallback(
    async (preferredCode?: string | null) => {
      if (!user) {
        setMemberships([]);
        setActiveCode(null);
        setActiveSquad(null);
        return;
      }
      setLoadingList(true);
      try {
        const list = await listMySquads(user.uid);
        setMemberships(list);
        if (list.length === 0) {
          setActiveCode(null);
          setActiveSquad(null);
        } else {
          const nextCode =
            preferredCode && list.some((m) => m.squadCode === preferredCode)
              ? preferredCode
              : list[0].squadCode;
          setActiveCode(nextCode);
        }
      } catch {
        notify('모임 목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.', 'error');
      } finally {
        setLoadingList(false);
      }
    },
    [user, notify],
  );

  useEffect(() => {
    if (!authReady) return;
    void refreshMySquads();
  }, [authReady, user?.uid, refreshMySquads]);

  // 2. Subscribe to active squad's metadata, members, and posts (bounded real-time listeners)
  useEffect(() => {
    if (!user || !activeCode) {
      setActiveSquad(null);
      setMembers([]);
      setPosts([]);
      return;
    }

    let cancelled = false;
    void getSquadInfo(activeCode)
      .then((info) => {
        if (!cancelled) setActiveSquad(info);
      })
      .catch(() => {
        if (!cancelled) setActiveSquad(null);
      });

    const unsubMembers = subscribeSquadMembers(
      activeCode,
      (list) => {
        if (!cancelled) setMembers(list);
      },
      () => {
        if (!cancelled) {
          notify('친구 진도를 불러오는 중 잠시 문제가 생겼어요.', 'error');
        }
      },
    );

    const unsubPosts = subscribeSquadPosts(
      activeCode,
      (list) => {
        if (!cancelled) setPosts(list);
      },
      () => {
        if (!cancelled) {
          notify('탐험 소식을 불러오는 중 잠시 문제가 생겼어요.', 'error');
        }
      },
    );

    return () => {
      cancelled = true;
      unsubMembers();
      unsubPosts();
    };
  }, [user, activeCode, notify]);

  // Order members warmly: myself first, then recently active friends (NO competitive rank ordering!)
  const orderedMembers = useMemo(() => {
    if (!user) return members;
    return [...members].sort((a, b) => {
      if (a.uid === user.uid) return -1;
      if (b.uid === user.uid) return 1;
      return b.updatedAtMs - a.updatedAtMs;
    });
  }, [members, user]);

  async function handleSignIn() {
    setSigningIn(true);
    try {
      const res = await signInWithGoogle();
      notify(res.message, res.ok ? 'success' : 'info');
    } finally {
      setSigningIn(false);
    }
  }

  async function handleCreateSquad(e: React.FormEvent) {
    e.preventDefault();
    if (!user || formBusy) return;
    setFormBusy(true);
    try {
      const res = await createSquad({
        uid: user.uid,
        name: newSquadName,
        emoji: newSquadEmoji,
        profile,
        progress,
      });
      if (!res.ok) {
        notify(res.message, 'error');
        return;
      }
      playSfx('pass', soundEnabled);
      setNewSquadName('');
      setAddSquadModalOpen(false);
      await refreshMySquads(res.squad.code);
      notify(`"${res.squad.name}" 모임을 만들었어요! 초대 코드: ${res.squad.code}`, 'success');
    } catch {
      notify('모임을 만드는 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      setFormBusy(false);
    }
  }

  async function handleJoinSquad(e: React.FormEvent) {
    e.preventDefault();
    if (!user || formBusy) return;
    setFormBusy(true);
    try {
      const res = await joinSquadByCode({
        uid: user.uid,
        rawCode: joinCodeInput,
        profile,
        progress,
      });
      if (!res.ok) {
        notify(res.message, 'error');
        return;
      }
      playSfx('pass', soundEnabled);
      setJoinCodeInput('');
      setAddSquadModalOpen(false);
      await refreshMySquads(res.squad.code);
      notify(
        res.alreadyMember
          ? `이미 "${res.squad.name}" 모임에 함께하고 있어요!`
          : `"${res.squad.name}" 탐험대 모임에 합류했어요! 🎉`,
        'success',
      );
    } catch {
      notify('모임에 들어가는 중 문제가 생겼어요. 코드를 다시 확인해 주세요.', 'error');
    } finally {
      setFormBusy(false);
    }
  }

  async function handleCopyCode() {
    if (!activeCode) return;
    try {
      await navigator.clipboard.writeText(activeCode);
      playSfx('click', soundEnabled);
      notify(COPY.friends.copiedCodeToast(activeCode), 'success');
    } catch {
      notify(`초대 코드: ${activeCode}`, 'info');
    }
  }

  async function handleSyncProgressNow() {
    if (!user || !activeCode || syncingProgress) return;
    setSyncingProgress(true);
    try {
      await syncMemberSnapshotInSquad({
        uid: user.uid,
        squadCode: activeCode,
        profile,
        progress,
      });
      playSfx('coin', soundEnabled);
      notify(COPY.friends.syncedNowToast, 'success');
    } catch {
      notify('진도를 새로고침하지 못했어요. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      setSyncingProgress(false);
    }
  }

  async function handleLeaveSquad() {
    if (!user || !activeCode) return;
    try {
      await leaveSquad({ uid: user.uid, squadCode: activeCode });
      playSfx('click', soundEnabled);
      setLeaveModalOpen(false);
      notify(COPY.friends.leftSquadToast, 'info');
      await refreshMySquads(null);
    } catch {
      notify('모임 나가기 처리 중 문제가 생겼어요.', 'error');
    }
  }

  async function handleSendShout(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !activeCode || shoutBusy) return;
    const clean = sanitizeFriendlyText(shoutText, MAX_POST_BODY_LENGTH);
    if (clean.hadUnkind) {
      notify('친구들과 함께 보는 공간이에요. 고운 말을 사용해 주세요!', 'error');
      return;
    }
    if (!clean.text) return;

    setShoutBusy(true);
    try {
      await createSquadPost({
        squadCode: activeCode,
        authorUid: user.uid,
        profile,
        kind: 'cheer',
        day: progress.currentDay,
        title: `💬 ${profile?.nickname ?? '탐험가'}님의 응원 한마디`,
        body: clean.text,
      });
      playSfx('coin', soundEnabled);
      setShoutText('');
      notify(
        clean.hadPii
          ? COPY.friends.commentPiiMaskedToast
          : COPY.friends.feedPostedToast,
        'success',
      );
    } catch {
      notify('소식을 올리지 못했어요. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      setShoutBusy(false);
    }
  }

  async function handleSendDirectPraise(text: string) {
    if (!user || !activeCode || !praiseTarget || praiseBusy) return;
    setPraiseBusy(true);
    try {
      const res = await cheerFriendDirectly({
        squadCode: activeCode,
        fromUid: user.uid,
        fromProfile: profile,
        targetUid: praiseTarget.uid,
        targetNickname: praiseTarget.nickname,
        message: text,
      });
      if (!res.ok) {
        notify(res.message, 'error');
        return;
      }
      playSfx('coin', soundEnabled);
      const targetName = praiseTarget.nickname;
      setPraiseTarget(null);
      setPraiseText('');
      notify(COPY.friends.praiseSentToast(targetName), 'success');
    } catch {
      notify('칭찬을 보내지 못했어요. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      setPraiseBusy(false);
    }
  }

  async function handleDeletePost(postId: string) {
    if (!activeCode) return;
    try {
      await deleteSquadPost({ squadCode: activeCode, postId });
      playSfx('click', soundEnabled);
      notify(COPY.friends.postDeletedToast, 'info');
    } catch {
      notify('소식을 삭제하지 못했어요.', 'error');
    }
  }

  const mascotColor = safeMascotColor(profile?.avatarColor);

  // Guest / Not Signed In State
  if (authReady && !user) {
    return (
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="text-[24px] font-extrabold text-ink">{COPY.friends.title}</h1>
          <p className="text-[15px] text-ink-soft">{COPY.friends.subtitle}</p>
        </header>

        <Card padding="lg" className="flex flex-col items-center gap-6 text-center">
          <Mascot state="cheer" color={mascotColor} size="lg" />
          <div className="max-w-xl space-y-2">
            <h2 className="text-[21px] font-extrabold text-ink">
              {COPY.friends.guestHeroTitle}
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-soft">
              {COPY.friends.guestHeroBody}
            </p>
          </div>

          <div className="grid w-full gap-3 text-left sm:grid-cols-3">
            <div className="rounded-card border border-line bg-bg p-4">
              <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-button bg-primary-tint text-primary-ink">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-[15px] font-extrabold text-ink">
                {COPY.friends.guestFeature1Title}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                {COPY.friends.guestFeature1Desc}
              </p>
            </div>

            <div className="rounded-card border border-line bg-bg p-4">
              <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-button bg-accent-tint text-accent-ink">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-[15px] font-extrabold text-ink">
                {COPY.friends.guestFeature2Title}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                {COPY.friends.guestFeature2Desc}
              </p>
            </div>

            <div className="rounded-card border border-line bg-bg p-4">
              <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-button bg-success-tint text-success-ink">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-[15px] font-extrabold text-ink">
                {COPY.friends.guestFeature3Title}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                {COPY.friends.guestFeature3Desc}
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            loading={signingIn}
            onClick={() => void handleSignIn()}
            leftIcon={<Sparkles className="h-5 w-5" />}
          >
            {COPY.friends.signInCta}
          </Button>
        </Card>

        {toast && (
          <Toast
            open
            message={toast.message}
            variant={toast.variant}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      {/* Page Header */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-extrabold text-ink">{COPY.friends.title}</h1>
          <p className="mt-0.5 text-[15px] text-ink-soft">{COPY.friends.subtitle}</p>
        </div>

        {memberships.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              size="md"
              loading={syncingProgress}
              onClick={() => void handleSyncProgressNow()}
              leftIcon={<RefreshCw className="h-4 w-4" />}
            >
              {COPY.friends.syncNowBtn}
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setAddSquadModalOpen(true)}
              leftIcon={<Plus className="h-4 w-4" />}
            >
              {COPY.friends.addOrJoinBtn}
            </Button>
          </div>
        )}
      </header>

      {/* Loading State */}
      {(!authReady || loadingList) && memberships.length === 0 && (
        <Card padding="lg" className="text-center text-[15px] font-bold text-ink-soft">
          {COPY.friends.loadingSquads}
        </Card>
      )}

      {/* No Squad Yet -> Create or Join Cards */}
      {authReady && !loadingList && memberships.length === 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          {/* Create Squad Card */}
          <Card padding="md" className="flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-card bg-primary-tint text-primary-ink">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-[19px] font-extrabold text-ink">
                {COPY.friends.createTitle}
              </h2>
              <p className="text-[14px] leading-relaxed text-ink-soft">
                {COPY.friends.createDesc}
              </p>
            </div>

            <form onSubmit={(e) => void handleCreateSquad(e)} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="create-squad-name"
                  className="mb-1.5 block text-[13px] font-bold text-ink"
                >
                  {COPY.friends.squadNameLabel}
                </label>
                <input
                  id="create-squad-name"
                  type="text"
                  value={newSquadName}
                  onChange={(e) => setNewSquadName(e.target.value)}
                  maxLength={MAX_SQUAD_NAME_LENGTH}
                  placeholder={COPY.friends.squadNamePlaceholder}
                  className="h-[44px] w-full rounded-button border border-line bg-bg px-3.5 text-[15px] font-medium text-ink placeholder:text-ink-soft/70 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-[13px] font-bold text-ink">
                  {COPY.friends.squadEmojiLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {SQUAD_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setNewSquadEmoji(emoji)}
                      aria-pressed={newSquadEmoji === emoji}
                      className={cn(
                        'flex h-10 w-10 cursor-pointer items-center justify-center rounded-button border text-[20px] transition-transform hover:scale-105',
                        newSquadEmoji === emoji
                          ? 'border-primary bg-primary-tint ring-2 ring-primary/30'
                          : 'border-line bg-bg',
                      )}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={formBusy}
                disabled={newSquadName.trim().length < 2}
                className="w-full"
              >
                {COPY.friends.createBtn}
              </Button>
            </form>
          </Card>

          {/* Join Squad Card */}
          <Card padding="md" className="flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-card bg-success-tint text-success-ink">
                <UserPlus className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-[19px] font-extrabold text-ink">
                {COPY.friends.joinTitle}
              </h2>
              <p className="text-[14px] leading-relaxed text-ink-soft">
                {COPY.friends.joinDesc}
              </p>
            </div>

            <form onSubmit={(e) => void handleJoinSquad(e)} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="join-squad-code"
                  className="mb-1.5 block text-[13px] font-bold text-ink"
                >
                  {COPY.friends.joinCodeLabel}
                </label>
                <input
                  id="join-squad-code"
                  type="text"
                  value={joinCodeInput}
                  onChange={(e) => setJoinCodeInput(normalizeSquadCode(e.target.value))}
                  maxLength={6}
                  placeholder={COPY.friends.joinCodePlaceholder}
                  className="h-[48px] w-full rounded-button border border-line bg-bg px-4 font-mono text-[20px] font-extrabold tracking-[0.2em] text-ink uppercase placeholder:tracking-normal placeholder:font-sans placeholder:text-[15px] placeholder:font-normal placeholder:text-ink-soft/70 focus:border-primary focus:outline-none"
                />
              </div>

              <div className="rounded-button border border-line bg-bg px-3.5 py-3 text-[13px] text-ink-soft">
                <ShieldCheck className="mr-1.5 inline h-4 w-4 text-success" aria-hidden="true" />
                {COPY.friends.safetyFooter}
              </div>

              <Button
                type="submit"
                variant="success"
                size="lg"
                loading={formBusy}
                disabled={joinCodeInput.length !== 6}
                className="w-full"
              >
                {COPY.friends.joinBtn}
              </Button>
            </form>
          </Card>
        </div>
      )}

      {/* Active Squad Workspace */}
      {memberships.length > 0 && activeCode && (
        <>
          {/* Multi-Squad Switcher */}
          {memberships.length > 1 && (
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="참여 중인 모임">
              {memberships.map((m) => {
                const selected = m.squadCode === activeCode;
                return (
                  <button
                    key={m.squadCode}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      playSfx('click', soundEnabled);
                      setActiveCode(m.squadCode);
                    }}
                    className={cn(
                      'inline-flex h-10 cursor-pointer items-center gap-2 rounded-chip border px-3.5 text-[14px] font-bold transition-colors',
                      selected
                        ? 'border-primary bg-primary-tint text-primary-ink'
                        : 'border-line bg-surface text-ink-soft hover:text-ink',
                    )}
                  >
                    <span aria-hidden="true">{m.emoji}</span>
                    <span>{m.squadName}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Squad Banner */}
          <Card padding="sm" className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-card border border-line bg-primary-tint text-[24px]">
                {activeSquad?.emoji ??
                  memberships.find((m) => m.squadCode === activeCode)?.emoji ??
                  '🚀'}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[19px] font-extrabold text-ink">
                    {activeSquad?.name ??
                      memberships.find((m) => m.squadCode === activeCode)?.squadName ??
                      '탐험대 모임'}
                  </h2>
                  <Chip tone="info">
                    {COPY.friends.memberCountBadge(
                      Math.max(members.length, activeSquad?.memberCount ?? 1),
                      MAX_SQUAD_MEMBERS,
                    )}
                  </Chip>
                </div>
                <p className="mt-0.5 text-[13px] text-ink-soft">
                  초대 코드:{' '}
                  <span className="font-mono font-extrabold tracking-widest text-ink">
                    {activeCode}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => void handleCopyCode()}
                leftIcon={<Copy className="h-4 w-4" />}
              >
                {COPY.friends.copyCodeBtn}
              </Button>
              <Button
                variant="ghost"
                size="md"
                onClick={() => setLeaveModalOpen(true)}
                leftIcon={<LogOut className="h-4 w-4" />}
              >
                {COPY.friends.leaveBtn}
              </Button>
            </div>
          </Card>

          {/* Main 2-Column Content: Explorers Progress + Encouragement Feed */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Section 1: Friend Progress Cards (7 cols) */}
            <section className="flex flex-col gap-3.5 lg:col-span-7" aria-label={COPY.friends.membersSectionTitle}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-[18px] font-extrabold text-ink">
                  {COPY.friends.membersSectionTitle}
                </h2>
                <span className="text-[13px] font-medium text-ink-soft">
                  {COPY.friends.membersSectionHint}
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {orderedMembers.map((member) => (
                  <SquadMemberCard
                    key={member.uid}
                    member={member}
                    isMe={member.uid === user?.uid}
                    onPraise={(target) => {
                      playSfx('click', soundEnabled);
                      setPraiseTarget(target);
                      setPraiseText('');
                    }}
                  />
                ))}
              </div>
            </section>

            {/* Section 2: Shared Activity & Praise Feed (5 cols) */}
            <section className="flex flex-col gap-3.5 lg:col-span-5" aria-label={COPY.friends.feedSectionTitle}>
              <h2 className="text-[18px] font-extrabold text-ink">
                {COPY.friends.feedSectionTitle}
              </h2>

              {/* Quick Encouragement Composer */}
              <Card padding="sm" className="flex flex-col gap-2.5">
                <form onSubmit={(e) => void handleSendShout(e)} className="flex flex-col gap-2.5">
                  <textarea
                    value={shoutText}
                    onChange={(e) => setShoutText(e.target.value)}
                    maxLength={MAX_POST_BODY_LENGTH}
                    rows={2}
                    placeholder={COPY.friends.feedComposerPlaceholder}
                    className="w-full resize-none rounded-button border border-line bg-bg px-3 py-2 text-[14px] text-ink placeholder:text-ink-soft/70 focus:border-primary focus:outline-none"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {PRAISE_PRESETS.slice(0, 2).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setShoutText(p.text)}
                          className="cursor-pointer rounded-chip border border-line bg-bg px-2 py-0.5 text-[11px] font-bold text-ink-soft hover:border-primary/40 hover:text-ink"
                        >
                          {p.text}
                        </button>
                      ))}
                    </div>
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      loading={shoutBusy}
                      disabled={!shoutText.trim()}
                      leftIcon={<Send className="h-4 w-4" />}
                      className="h-[38px] px-3.5 text-[13px]"
                    >
                      {COPY.friends.feedPostBtn}
                    </Button>
                  </div>
                </form>
              </Card>

              {/* Feed Stream */}
              {posts.length === 0 ? (
                <Card padding="md" className="text-center">
                  <p className="text-[15px] font-extrabold text-ink">
                    {COPY.friends.feedEmptyTitle}
                  </p>
                  <p className="mt-1 text-[13px] text-ink-soft">
                    {COPY.friends.feedEmptyBody}
                  </p>
                </Card>
              ) : (
                <div className="flex flex-col gap-3">
                  {posts.map((post) => (
                    <SquadPostCard
                      key={post.id}
                      squadCode={activeCode}
                      post={post}
                      currentUid={user?.uid ?? ''}
                      currentProfile={profile}
                      onDeletePost={(id) => void handleDeletePost(id)}
                      onNotify={notify}
                    />
                  ))}
                </div>
              )}

              <p className="px-1 text-[12px] text-ink-soft">
                <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-success" aria-hidden="true" />
                {COPY.friends.safetyFooter}
              </p>
            </section>
          </div>
        </>
      )}

      {/* Direct Praise Modal */}
      <Modal
        open={Boolean(praiseTarget)}
        onClose={() => setPraiseTarget(null)}
        title={praiseTarget ? COPY.friends.praiseModalTitle(praiseTarget.nickname) : ''}
      >
        <div className="flex flex-col gap-4">
          <p className="text-[14px] text-ink-soft">{COPY.friends.praiseModalDesc}</p>

          <div className="flex flex-wrap gap-2">
            {PRAISE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                disabled={praiseBusy}
                onClick={() => void handleSendDirectPraise(preset.text)}
                className="cursor-pointer rounded-chip border border-line bg-bg px-3 py-1.5 text-[13px] font-bold text-ink transition-colors hover:border-primary hover:bg-primary-tint hover:text-primary-ink disabled:opacity-50"
              >
                {preset.text}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSendDirectPraise(praiseText);
            }}
            className="flex flex-col gap-3"
          >
            <input
              type="text"
              value={praiseText}
              onChange={(e) => setPraiseText(e.target.value)}
              maxLength={120}
              placeholder={COPY.friends.praisePlaceholder}
              className="h-[44px] w-full rounded-button border border-line bg-bg px-3.5 text-[14px] text-ink placeholder:text-ink-soft/70 focus:border-primary focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setPraiseTarget(null)}>
                {COPY.ui.close}
              </Button>
              <Button
                type="submit"
                variant="primary"
                loading={praiseBusy}
                disabled={!praiseText.trim()}
                leftIcon={<HeartHandshake className="h-4 w-4" />}
              >
                {COPY.friends.praiseSendBtn}
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Add / Join Another Squad Modal */}
      <Modal
        open={addSquadModalOpen}
        onClose={() => setAddSquadModalOpen(false)}
        title="새 모임 만들기 · 초대 코드로 들어가기"
      >
        <div className="flex flex-col gap-6">
          <form onSubmit={(e) => void handleJoinSquad(e)} className="flex flex-col gap-3">
            <h3 className="text-[15px] font-extrabold text-ink">{COPY.friends.joinTitle}</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={joinCodeInput}
                onChange={(e) => setJoinCodeInput(normalizeSquadCode(e.target.value))}
                maxLength={6}
                placeholder={COPY.friends.joinCodePlaceholder}
                className="h-[44px] min-w-0 flex-1 rounded-button border border-line bg-bg px-3.5 font-mono text-[17px] font-extrabold tracking-widest text-ink uppercase focus:border-primary focus:outline-none"
              />
              <Button
                type="submit"
                variant="success"
                loading={formBusy}
                disabled={joinCodeInput.length !== 6}
              >
                {COPY.friends.joinBtn}
              </Button>
            </div>
          </form>

          <hr className="border-line" />

          <form onSubmit={(e) => void handleCreateSquad(e)} className="flex flex-col gap-3">
            <h3 className="text-[15px] font-extrabold text-ink">{COPY.friends.createTitle}</h3>
            <input
              type="text"
              value={newSquadName}
              onChange={(e) => setNewSquadName(e.target.value)}
              maxLength={MAX_SQUAD_NAME_LENGTH}
              placeholder={COPY.friends.squadNamePlaceholder}
              className="h-[44px] w-full rounded-button border border-line bg-bg px-3.5 text-[14px] text-ink focus:border-primary focus:outline-none"
            />
            <div className="flex flex-wrap gap-1.5">
              {SQUAD_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setNewSquadEmoji(emoji)}
                  className={cn(
                    'flex h-9 w-9 cursor-pointer items-center justify-center rounded-button border text-[18px]',
                    newSquadEmoji === emoji
                      ? 'border-primary bg-primary-tint'
                      : 'border-line bg-bg',
                  )}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <Button
              type="submit"
              variant="primary"
              loading={formBusy}
              disabled={newSquadName.trim().length < 2}
              className="w-full"
            >
              {COPY.friends.createBtn}
            </Button>
          </form>
        </div>
      </Modal>

      {/* Leave Squad Confirm Modal */}
      <Modal
        open={leaveModalOpen}
        onClose={() => setLeaveModalOpen(false)}
        title={COPY.friends.leaveModalTitle}
      >
        <div className="flex flex-col gap-4">
          <p className="text-[14px] leading-relaxed text-ink-soft">
            {COPY.friends.leaveModalBody(
              activeSquad?.name ??
                memberships.find((m) => m.squadCode === activeCode)?.squadName ??
                '모임',
            )}
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setLeaveModalOpen(false)}>
              {COPY.friends.leaveCancelBtn}
            </Button>
            <Button variant="primary" onClick={() => void handleLeaveSquad()}>
              {COPY.friends.leaveConfirmBtn}
            </Button>
          </div>
        </div>
      </Modal>

      {toast && (
        <Toast
          open
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
