import {
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import type { Progress, UserProfile } from '@/lib/schema';
import {
  buildMemberProgressFields,
  type CheerStickerId,
  CreateSquadInputSchema,
  generateSquadCode,
  JoinSquadCodeSchema,
  MAX_COMMENT_LENGTH,
  MAX_POST_BODY_LENGTH,
  MAX_POST_TITLE_LENGTH,
  MAX_SQUAD_MEMBERS,
  normalizeSquadCode,
  safeAvatarColor,
  safeSquadNickname,
  sanitizeFriendlyText,
  type SquadCheer,
  type SquadComment,
  type SquadInfo,
  type SquadMember,
  type SquadPost,
  type SquadPostKind,
  type SquadRole,
  type UserSquadMembership,
} from './squadTypes';

function toMillis(value: unknown): number {
  if (value instanceof Timestamp) return value.toMillis();
  if (
    typeof value === 'object' &&
    value !== null &&
    'toMillis' in value &&
    typeof (value as { toMillis?: unknown }).toMillis === 'function'
  ) {
    return (value as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 9);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

export async function listMySquads(uid: string): Promise<UserSquadMembership[]> {
  const path = `users/${uid}/squadMemberships`;
  try {
    const q = query(
      collection(db, 'users', uid, 'squadMemberships'),
      orderBy('joinedAt', 'desc'),
      limit(10),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: String(data.uid ?? uid),
        squadCode: String(data.squadCode ?? d.id),
        squadName: String(data.squadName ?? '파이 모임'),
        emoji: String(data.emoji ?? '🚀'),
        role: (data.role === 'host' ? 'host' : 'member') as SquadRole,
        joinedAtMs: toMillis(data.joinedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function getSquadInfo(squadCode: string): Promise<SquadInfo | null> {
  const code = normalizeSquadCode(squadCode);
  const path = `squads/${code}`;
  try {
    const snap = await getDoc(doc(db, 'squads', code));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      code: String(data.code ?? code),
      name: String(data.name ?? '파이 모임'),
      emoji: String(data.emoji ?? '🚀'),
      hostUid: String(data.hostUid ?? ''),
      memberCount: Number(data.memberCount ?? 1),
      createdAtMs: toMillis(data.createdAt),
      updatedAtMs: toMillis(data.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createSquad(params: {
  uid: string;
  name: string;
  emoji: string;
  profile: UserProfile | null;
  progress: Progress;
}): Promise<{ ok: true; squad: SquadInfo } | { ok: false; message: string }> {
  const cleanName = sanitizeFriendlyText(params.name, 20);
  if (cleanName.hadUnkind) {
    return { ok: false, message: '모두가 기분 좋은 모임 이름을 지어 주세요!' };
  }
  const parsed = CreateSquadInputSchema.safeParse({
    name: cleanName.text,
    emoji: params.emoji,
  });
  if (!parsed.success) {
    return { ok: false, message: '모임 이름은 2~20글자로 적어 주세요.' };
  }

  // Pick a fresh unused 6-char squad code (up to 4 attempts)
  let code = generateSquadCode();
  for (let i = 0; i < 4; i += 1) {
    const existing = await getSquadInfo(code);
    if (!existing) break;
    code = generateSquadCode();
  }

  const memberFields = buildMemberProgressFields(params.profile, params.progress);
  const postId = makeDocId('post');
  const nowTs = serverTimestamp();

  const squadRef = doc(db, 'squads', code);
  const memberRef = doc(db, 'squads', code, 'members', params.uid);
  const membershipRef = doc(db, 'users', params.uid, 'squadMemberships', code);
  const welcomePostRef = doc(db, 'squads', code, 'posts', postId);

  const batch = writeBatch(db);
  batch.set(squadRef, {
    code,
    name: parsed.data.name,
    emoji: parsed.data.emoji,
    hostUid: params.uid,
    memberCount: 1,
    createdAt: nowTs,
    updatedAt: nowTs,
  });
  batch.set(memberRef, {
    uid: params.uid,
    squadCode: code,
    role: 'host',
    ...memberFields,
    cheersReceived: 0,
    joinedAt: nowTs,
    updatedAt: nowTs,
  });
  batch.set(membershipRef, {
    uid: params.uid,
    squadCode: code,
    squadName: parsed.data.name,
    emoji: parsed.data.emoji,
    role: 'host',
    joinedAt: nowTs,
  });
  batch.set(welcomePostRef, {
    id: postId,
    squadCode: code,
    authorUid: params.uid,
    authorNickname: memberFields.nickname,
    authorAvatarColor: memberFields.avatarColor,
    kind: 'welcome' as SquadPostKind,
    day: memberFields.currentDay,
    targetNickname: '',
    title: `${parsed.data.emoji} "${parsed.data.name}" 탐험대 모임이 열렸어요!`,
    body: `${memberFields.nickname}님이 모임을 만들었어요. 초대 코드 ${code}를 친구에게 알려 주고 함께 응원해 봐요!`,
    cheersCount: 0,
    commentsCount: 0,
    createdAt: nowTs,
    updatedAt: nowTs,
  });

  try {
    await batch.commit();
    const nowMs = Date.now();
    return {
      ok: true,
      squad: {
        code,
        name: parsed.data.name,
        emoji: parsed.data.emoji,
        hostUid: params.uid,
        memberCount: 1,
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `squads/${code}`);
  }
}

export async function joinSquadByCode(params: {
  uid: string;
  rawCode: string;
  profile: UserProfile | null;
  progress: Progress;
}): Promise<{ ok: true; squad: SquadInfo; alreadyMember?: boolean } | { ok: false; message: string }> {
  const normalized = normalizeSquadCode(params.rawCode);
  const parsedCode = JoinSquadCodeSchema.safeParse(normalized);
  if (!parsedCode.success) {
    return { ok: false, message: '영문 대문자와 숫자 6자리 초대 코드를 확인해 주세요.' };
  }

  const code = parsedCode.data;
  const squad = await getSquadInfo(code);
  if (!squad) {
    return { ok: false, message: '초대 코드에 맞는 모임을 찾지 못했어요. 코드를 다시 확인해 주세요.' };
  }

  // Check if already a member via user's own squadMemberships doc
  const membershipRef = doc(db, 'users', params.uid, 'squadMemberships', code);
  const existingMembership = await getDoc(membershipRef);
  if (existingMembership.exists()) {
    return { ok: true, squad, alreadyMember: true };
  }

  if (squad.memberCount >= MAX_SQUAD_MEMBERS) {
    return {
      ok: false,
      message: `이 모임은 이미 정원(${MAX_SQUAD_MEMBERS}명)이 가득 찼어요.`,
    };
  }

  const memberFields = buildMemberProgressFields(params.profile, params.progress);
  const postId = makeDocId('post');
  const nowTs = serverTimestamp();

  const squadRef = doc(db, 'squads', code);
  const memberRef = doc(db, 'squads', code, 'members', params.uid);
  const welcomePostRef = doc(db, 'squads', code, 'posts', postId);

  const batch = writeBatch(db);
  batch.set(memberRef, {
    uid: params.uid,
    squadCode: code,
    role: 'member',
    ...memberFields,
    cheersReceived: 0,
    joinedAt: nowTs,
    updatedAt: nowTs,
  });
  batch.update(squadRef, {
    memberCount: increment(1),
    updatedAt: nowTs,
  });
  batch.set(membershipRef, {
    uid: params.uid,
    squadCode: code,
    squadName: squad.name,
    emoji: squad.emoji,
    role: 'member',
    joinedAt: nowTs,
  });
  batch.set(welcomePostRef, {
    id: postId,
    squadCode: code,
    authorUid: params.uid,
    authorNickname: memberFields.nickname,
    authorAvatarColor: memberFields.avatarColor,
    kind: 'welcome' as SquadPostKind,
    day: memberFields.currentDay,
    targetNickname: '',
    title: `🎉 ${memberFields.nickname}님이 모임에 합류했어요!`,
    body: `지금 ${memberFields.currentTopic}을(를) 탐험하고 있어요. 반갑게 인사해 주세요!`,
    cheersCount: 0,
    commentsCount: 0,
    createdAt: nowTs,
    updatedAt: nowTs,
  });

  try {
    await batch.commit();
    return {
      ok: true,
      squad: {
        ...squad,
        memberCount: squad.memberCount + 1,
      },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `squads/${code}/members/${params.uid}`);
  }
}

export async function leaveSquad(params: {
  uid: string;
  squadCode: string;
}): Promise<void> {
  const code = normalizeSquadCode(params.squadCode);
  const squad = await getSquadInfo(code);
  const squadRef = doc(db, 'squads', code);
  const memberRef = doc(db, 'squads', code, 'members', params.uid);
  const membershipRef = doc(db, 'users', params.uid, 'squadMemberships', code);

  const batch = writeBatch(db);
  batch.delete(memberRef);
  batch.delete(membershipRef);

  if (squad) {
    if (squad.memberCount <= 1) {
      batch.delete(squadRef);
    } else {
      batch.update(squadRef, {
        memberCount: increment(-1),
        updatedAt: serverTimestamp(),
      });
    }
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `squads/${code}/members/${params.uid}`);
  }
}

export async function syncMemberSnapshotInSquad(params: {
  uid: string;
  squadCode: string;
  profile: UserProfile | null;
  progress: Progress;
  currentLessonTitle?: string;
  recentHighlight?: string;
}): Promise<void> {
  const code = normalizeSquadCode(params.squadCode);
  const fields = buildMemberProgressFields(params.profile, params.progress, {
    currentLessonTitle: params.currentLessonTitle,
    recentHighlight: params.recentHighlight,
  });
  const memberRef = doc(db, 'squads', code, 'members', params.uid);
  try {
    await updateDoc(memberRef, {
      ...fields,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `squads/${code}/members/${params.uid}`);
  }
}

export async function createSquadPost(params: {
  squadCode: string;
  authorUid: string;
  profile: UserProfile | null;
  kind: SquadPostKind;
  day: number;
  title: string;
  body: string;
  targetNickname?: string;
}): Promise<void> {
  const code = normalizeSquadCode(params.squadCode);
  const postId = makeDocId('post');
  const nowTs = serverTimestamp();

  const cleanTitle = sanitizeFriendlyText(params.title, MAX_POST_TITLE_LENGTH);
  const cleanBody = sanitizeFriendlyText(params.body, MAX_POST_BODY_LENGTH);
  if (!cleanTitle.text || !cleanBody.text) return;

  const postRef = doc(db, 'squads', code, 'posts', postId);
  const batch = writeBatch(db);
  batch.set(postRef, {
    id: postId,
    squadCode: code,
    authorUid: params.authorUid,
    authorNickname: safeSquadNickname(params.profile),
    authorAvatarColor: safeAvatarColor(params.profile),
    kind: params.kind,
    day: Math.max(0, Math.min(366, Math.floor(params.day || 0))),
    targetNickname: (params.targetNickname ?? '').slice(0, 20),
    title: cleanTitle.text,
    body: cleanBody.text,
    cheersCount: 0,
    commentsCount: 0,
    createdAt: nowTs,
    updatedAt: nowTs,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `squads/${code}/posts/${postId}`);
  }
}

export async function cheerFriendDirectly(params: {
  squadCode: string;
  fromUid: string;
  fromProfile: UserProfile | null;
  targetUid: string;
  targetNickname: string;
  message: string;
}): Promise<{ ok: true } | { ok: false; message: string }> {
  const clean = sanitizeFriendlyText(params.message, MAX_POST_BODY_LENGTH);
  if (clean.hadUnkind) {
    return { ok: false, message: '친구에게 힘이 되는 고운 칭찬 말을 적어 주세요!' };
  }
  if (!clean.text) {
    return { ok: false, message: '응원 메시지를 고르거나 짧게 적어 주세요.' };
  }

  const code = normalizeSquadCode(params.squadCode);
  const postId = makeDocId('cheer');
  const nowTs = serverTimestamp();
  const fromNickname = safeSquadNickname(params.fromProfile);

  const postRef = doc(db, 'squads', code, 'posts', postId);
  const batch = writeBatch(db);
  batch.set(postRef, {
    id: postId,
    squadCode: code,
    authorUid: params.fromUid,
    authorNickname: fromNickname,
    authorAvatarColor: safeAvatarColor(params.fromProfile),
    kind: 'cheer' as SquadPostKind,
    day: 0,
    targetNickname: params.targetNickname.slice(0, 20),
    title: `👏 ${fromNickname}님이 ${params.targetNickname}님을 칭찬했어요!`,
    body: clean.text,
    cheersCount: 0,
    commentsCount: 0,
    createdAt: nowTs,
    updatedAt: nowTs,
  });

  if (params.targetUid !== params.fromUid) {
    const targetMemberRef = doc(db, 'squads', code, 'members', params.targetUid);
    batch.update(targetMemberRef, {
      cheersReceived: increment(1),
      updatedAt: nowTs,
    });
  }

  try {
    await batch.commit();
    return { ok: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `squads/${code}/posts/${postId}`);
  }
}

export async function deleteSquadPost(params: {
  squadCode: string;
  postId: string;
}): Promise<void> {
  const code = normalizeSquadCode(params.squadCode);
  const postRef = doc(db, 'squads', code, 'posts', params.postId);
  const batch = writeBatch(db);
  batch.delete(postRef);
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `squads/${code}/posts/${params.postId}`);
  }
}

export function subscribeSquadMembers(
  squadCode: string,
  onData: (members: SquadMember[]) => void,
  onError: (err: Error) => void,
): Unsubscribe {
  const code = normalizeSquadCode(squadCode);
  const q = query(
    collection(db, 'squads', code, 'members'),
    orderBy('updatedAt', 'desc'),
    limit(MAX_SQUAD_MEMBERS),
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: SquadMember[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          uid: String(data.uid ?? d.id),
          squadCode: String(data.squadCode ?? code),
          nickname: String(data.nickname ?? '탐험가'),
          avatarColor: String(data.avatarColor ?? 'mint'),
          role: (data.role === 'host' ? 'host' : 'member') as SquadRole,
          currentDay: Number(data.currentDay ?? 1),
          currentChapter: Number(data.currentChapter ?? 1),
          currentTopic: String(data.currentTopic ?? ''),
          completedCount: Number(data.completedCount ?? 0),
          totalStars: Number(data.totalStars ?? 0),
          streakCount: Number(data.streakCount ?? 0),
          weeklyDaysCount: Number(data.weeklyDaysCount ?? 0),
          islandLevel: Number(data.islandLevel ?? 1),
          badgeCount: Number(data.badgeCount ?? 0),
          recentHighlight: String(data.recentHighlight ?? ''),
          cheersReceived: Number(data.cheersReceived ?? 0),
          joinedAtMs: toMillis(data.joinedAt),
          updatedAtMs: toMillis(data.updatedAt),
        };
      });
      onData(list);
    },
    (error) => {
      console.error('Squad members listener error:', error);
      onError(error instanceof Error ? error : new Error(String(error)));
    },
  );
}

export function subscribeSquadPosts(
  squadCode: string,
  onData: (posts: SquadPost[]) => void,
  onError: (err: Error) => void,
): Unsubscribe {
  const code = normalizeSquadCode(squadCode);
  const q = query(
    collection(db, 'squads', code, 'posts'),
    orderBy('createdAt', 'desc'),
    limit(25),
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: SquadPost[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: String(data.id ?? d.id),
          squadCode: String(data.squadCode ?? code),
          authorUid: String(data.authorUid ?? ''),
          authorNickname: String(data.authorNickname ?? '탐험가'),
          authorAvatarColor: String(data.authorAvatarColor ?? 'mint'),
          kind: (data.kind ?? 'lesson') as SquadPostKind,
          day: Number(data.day ?? 0),
          targetNickname: String(data.targetNickname ?? ''),
          title: String(data.title ?? ''),
          body: String(data.body ?? ''),
          cheersCount: Number(data.cheersCount ?? 0),
          commentsCount: Number(data.commentsCount ?? 0),
          createdAtMs: toMillis(data.createdAt),
          updatedAtMs: toMillis(data.updatedAt),
        };
      });
      onData(list);
    },
    (error) => {
      console.error('Squad posts listener error:', error);
      onError(error instanceof Error ? error : new Error(String(error)));
    },
  );
}

export async function loadPostCheers(
  squadCode: string,
  postId: string,
): Promise<SquadCheer[]> {
  const code = normalizeSquadCode(squadCode);
  const path = `squads/${code}/posts/${postId}/cheers`;
  try {
    const q = query(collection(db, 'squads', code, 'posts', postId, 'cheers'), limit(25));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: String(data.uid ?? d.id),
        nickname: String(data.nickname ?? '탐험가'),
        sticker: (data.sticker ?? 'like') as CheerStickerId,
        createdAtMs: toMillis(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function togglePostCheer(params: {
  squadCode: string;
  postId: string;
  uid: string;
  profile: UserProfile | null;
  sticker: CheerStickerId;
  existingSticker: CheerStickerId | null;
}): Promise<'added' | 'removed' | 'switched'> {
  const code = normalizeSquadCode(params.squadCode);
  const postRef = doc(db, 'squads', code, 'posts', params.postId);
  const cheerRef = doc(db, 'squads', code, 'posts', params.postId, 'cheers', params.uid);
  const nickname = safeSquadNickname(params.profile);

  try {
    if (params.existingSticker === params.sticker) {
      // Remove cheer atomically
      const batch = writeBatch(db);
      batch.delete(cheerRef);
      batch.update(postRef, {
        cheersCount: increment(-1),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      return 'removed';
    }

    if (params.existingSticker && params.existingSticker !== params.sticker) {
      // Switch sticker without altering cheersCount
      await updateDoc(cheerRef, {
        sticker: params.sticker,
        nickname,
      });
      return 'switched';
    }

    // Add new cheer atomically
    const batch = writeBatch(db);
    batch.set(cheerRef, {
      uid: params.uid,
      nickname,
      sticker: params.sticker,
      createdAt: serverTimestamp(),
    });
    batch.update(postRef, {
      cheersCount: increment(1),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    return 'added';
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `squads/${code}/posts/${params.postId}/cheers/${params.uid}`,
    );
  }
}

export async function loadPostComments(
  squadCode: string,
  postId: string,
): Promise<SquadComment[]> {
  const code = normalizeSquadCode(squadCode);
  const path = `squads/${code}/posts/${postId}/comments`;
  try {
    const q = query(
      collection(db, 'squads', code, 'posts', postId, 'comments'),
      orderBy('createdAt', 'asc'),
      limit(30),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: String(data.id ?? d.id),
        postId: String(data.postId ?? postId),
        authorUid: String(data.authorUid ?? ''),
        authorNickname: String(data.authorNickname ?? '탐험가'),
        authorAvatarColor: String(data.authorAvatarColor ?? 'mint'),
        presetId: String(data.presetId ?? ''),
        text: String(data.text ?? ''),
        createdAtMs: toMillis(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addPostComment(params: {
  squadCode: string;
  postId: string;
  authorUid: string;
  profile: UserProfile | null;
  text: string;
  presetId?: string;
}): Promise<
  | { ok: true; comment: SquadComment; hadPii: boolean }
  | { ok: false; message: string }
> {
  const clean = sanitizeFriendlyText(params.text, MAX_COMMENT_LENGTH);
  if (clean.hadUnkind) {
    return {
      ok: false,
      message: '서로 기분 좋아지는 고운 칭찬 말을 써 볼까요?',
    };
  }
  if (!clean.text) {
    return { ok: false, message: '칭찬 댓글을 입력하거나 스티커를 눌러 주세요.' };
  }

  const code = normalizeSquadCode(params.squadCode);
  const commentId = makeDocId('cmt');
  const nowTs = serverTimestamp();

  const postRef = doc(db, 'squads', code, 'posts', params.postId);
  const commentRef = doc(db, 'squads', code, 'posts', params.postId, 'comments', commentId);

  const authorNickname = safeSquadNickname(params.profile);
  const authorAvatarColor = safeAvatarColor(params.profile);
  const presetId = (params.presetId ?? '').slice(0, 32);

  const batch = writeBatch(db);
  batch.set(commentRef, {
    id: commentId,
    postId: params.postId,
    authorUid: params.authorUid,
    authorNickname,
    authorAvatarColor,
    presetId,
    text: clean.text,
    createdAt: nowTs,
  });
  batch.update(postRef, {
    commentsCount: increment(1),
    updatedAt: nowTs,
  });

  try {
    await batch.commit();
    return {
      ok: true,
      hadPii: clean.hadPii,
      comment: {
        id: commentId,
        postId: params.postId,
        authorUid: params.authorUid,
        authorNickname,
        authorAvatarColor,
        presetId,
        text: clean.text,
        createdAtMs: Date.now(),
      },
    };
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      `squads/${code}/posts/${params.postId}/comments/${commentId}`,
    );
  }
}

export async function deletePostComment(params: {
  squadCode: string;
  postId: string;
  commentId: string;
}): Promise<void> {
  const code = normalizeSquadCode(params.squadCode);
  const postRef = doc(db, 'squads', code, 'posts', params.postId);
  const commentRef = doc(
    db,
    'squads',
    code,
    'posts',
    params.postId,
    'comments',
    params.commentId,
  );

  const batch = writeBatch(db);
  batch.delete(commentRef);
  batch.update(postRef, {
    commentsCount: increment(-1),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.DELETE,
      `squads/${code}/posts/${params.postId}/comments/${params.commentId}`,
    );
  }
}

/**
 * Fire-and-forget sync called after completing a lesson or saving a gallery project.
 * Updates the user's progress card across all joined squads (max 5) and optionally
 * shares a celebratory milestone card in the squad feed.
 */
export async function syncMySquadsAfterLesson(params: {
  uid: string;
  profile: UserProfile | null;
  progress: Progress;
  completedDay: number;
  lessonTitle: string;
  stars: number;
  isProject?: boolean;
  isFirstCompletion?: boolean;
}): Promise<void> {
  try {
    const memberships = await listMySquads(params.uid);
    if (memberships.length === 0) return;

    const highlight = params.isProject
      ? `🎨 Day ${params.completedDay} "${params.lessonTitle}" 작품 완성!`
      : `Day ${params.completedDay} "${params.lessonTitle}" 완료! (★${params.stars})`;

    const targetSquads = memberships.slice(0, 5);
    await Promise.all(
      targetSquads.map(async (m) => {
        await syncMemberSnapshotInSquad({
          uid: params.uid,
          squadCode: m.squadCode,
          profile: params.profile,
          progress: params.progress,
          currentLessonTitle: params.lessonTitle,
          recentHighlight: highlight,
        });

        // Share a milestone card on first completion (avoid spamming replays)
        if (params.isFirstCompletion) {
          const nickname = safeSquadNickname(params.profile);
          const streak = params.progress.streak.count;
          const isStreakMilestone = streak > 0 && (streak === 3 || streak === 7 || streak % 10 === 0);
          const kind: SquadPostKind = params.isProject
            ? 'project'
            : isStreakMilestone
              ? 'streak'
              : 'lesson';

          const title = params.isProject
            ? `🎨 Day ${params.completedDay} 작품 완성! · ${params.lessonTitle}`
            : isStreakMilestone
              ? `🔥 연속 출석 ${streak}일 달성! (Day ${params.completedDay})`
              : `✅ Day ${params.completedDay} 완료 · ${params.lessonTitle}`;

          const body = params.isProject
            ? `${nickname}님이 나만의 파이썬 작품을 완성했어요! 아낌없는 응원을 보내 주세요.`
            : `${nickname}님이 별 ★${params.stars}개로 오늘 탐험을 마쳤어요! (총 ${Object.keys(params.progress.completed).length}일 완료)`;

          await createSquadPost({
            squadCode: m.squadCode,
            authorUid: params.uid,
            profile: params.profile,
            kind,
            day: params.completedDay,
            title,
            body,
          });
        }
      }),
    );
  } catch (error) {
    // Non-blocking background sync: never disrupt lesson flow
    console.warn('Background squad sync skipped:', error);
  }
}
