# PyQuest Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Default-Deny Catch-All**: Any path outside `/users/{uid}`, `/users/{uid}/squadMemberships/{squadCode}`, `/parentShares/{shareCode}`, and `/squads/{squadCode}` (and its defined subcollections `members`, `posts`, `posts/*/cheers`, `posts/*/comments`) is unconditionally denied for read and write.
2. **Owner-Only User Data (`/users/{uid}` & `/users/{uid}/squadMemberships/{squadCode}`)**: Only the verified authenticated owner (`request.auth.uid == uid && request.auth.token.email_verified == true`) may access their user doc or list their own squad memberships. Top-level `LIST /users` is unconditionally denied.
3. **Zero PII & Strict Schema**: All collections reject shadow/arbitrary fields (`hasAll` + `hasOnly`), validate every string length and enum, and never store email, phone, or real names.
4. **Immutable Ownership & Timestamps**: `ownerId`, `hostUid`, `authorUid`, `uid`, `code`, `squadCode`, `role`, `createdAt`, and `joinedAt` are immutable after creation. `createdAt == request.time` / `joinedAt == request.time` on create; `updatedAt == request.time` on create and update.
5. **Parent Share Consistency (`/parentShares/{shareCode}`)**:
   - Document ID `{shareCode}` MUST match `^[0-9]{6}$` and equal `data.code`.
   - Creating a share requires an existing `/users/{request.auth.uid}` document (`exists()`).
   - `list` is unconditionally denied (prevents enumerating 6-digit codes).
   - `get` succeeds only if the document exists AND (`enabled == true` OR the caller is the verified owner).
   - Only the owning verified user may `create`, `update`, or `delete` their share document.
6. **Private Invite-Only Friend Squads (`/squads/{squadCode}`)**:
   - Top-level `LIST /squads` is unconditionally denied; squads are only addressed by exact 6-char uppercase alphanumeric invite code (`^[A-Z0-9]{6}$`).
   - Creating a squad atomically creates the host's `members/{uid}` document (`existsAfter`) with `memberCount == 1`.
   - `memberCount` is capped at `20` and may only change by `+1` or `-1` atomically with the caller's own `members/{uid}` creation/deletion (`exists`/`existsAfter`).
7. **Squad Membership Master Gate**:
   - Reading or listing `members`, `posts`, `cheers`, or `comments` under `/squads/{squadCode}` requires verified auth AND membership (`exists(/databases/$(database)/documents/squads/$(squadCode)/members/$(request.auth.uid))`).
   - Only the member themselves may update their own learning snapshot fields; squadmates may only increment `cheersReceived` by `+1` on another member's card.
   - Cheer reactions live in `posts/{postId}/cheers/{request.auth.uid}` (structural 1-cheer-per-user-per-post deduplication) and atomically update `posts/{postId}.cheersCount` by `±1` via `exists` / `existsAfter`.
   - Comments are max 120 characters, immutable after creation, and deletable only by their original `authorUid`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated user doc read**: `GET /users/userA` with `auth = null`.
2. **Cross-user read**: `GET /users/userA` as `userB` (verified).
3. **Collection scraping (users / parentShares / squads)**: `LIST /users`, `LIST /parentShares`, or `LIST /squads` as any user.
4. **Unverified email write**: `CREATE /users/userA` or `CREATE /squads/ABC234` with `email_verified: false`.
5. **Identity / Role spoofing**: `CREATE /users/userA` with `{ ownerId: "userB" }`, OR joining `/squads/ABC234/members/userB` with `{ role: "host" }` when `hostUid != "userB"`.
6. **Shadow / ghost field injection**: `CREATE /squads/ABC234/posts/p1` with extra key `isPinned: true` or `isAdmin: true`.
7. **Client-forged timestamp**: `CREATE /squads/ABC234/posts/p1` with `createdAt` != `request.time`.
8. **Immortal field tamper**: `UPDATE /squads/ABC234` changing `hostUid` or `createdAt`, or `UPDATE /squads/ABC234/posts/p1` changing `authorUid`.
9. **Path ID poisoning**: `CREATE /squads/abc` (lowercase/short) or `CREATE /parentShares/abcdef`.
10. **Non-member snooping**: `LIST /squads/ABC234/members` or `LIST /squads/ABC234/posts` as verified `userOutsider` who is not in `members/`.
11. **Counter spoofing / non-atomic cheer**: `UPDATE /squads/ABC234/posts/p1` setting `cheersCount: +10` or `+1` without creating `cheers/{uid}` in the same batch; OR `UPDATE /squads/ABC234/members/userA` setting own `cheersReceived: +1`.
12. **Comment vandalism / value poisoning**: `DELETE /squads/ABC234/posts/p1/comments/c1` by non-author, OR `CREATE` comment with `text.size() > 120`, OR `UPDATE /squads/ABC234/members/userA` editing another member's `completedCount`.
