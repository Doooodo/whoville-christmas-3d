# Security Specification — Whoville Christmas Plaza Firestore Rules

## 1. Data Invariants
1. **Identity Integrity**: Every wish (`Wish.authorUid`), user profile (`UserProfile.uid`), and heart marker (`WishHeart.userId`) MUST match `request.auth.uid` on creation and remain immutable on updates.
2. **Zero-Start Hearts & Atomic Counter Sync**: New wishes MUST start with `hearts == 0`. Incrementing or decrementing `Wish.hearts` MUST happen by strictly `+1` or `-1` in an atomic batch paired with creating or deleting `/users/{uid}/wishHearts/{wishId}`.
3. **Scoped Deletion**: Only the original author (`existing().authorUid == request.auth.uid`) or a verified admin (`eunbyoul0918@gmail.com` with `email_verified == true` or `/admins/{uid}`) may delete a wish.
4. **Strict Temporal & Volumetric Bounds**: All timestamps (`createdAt`, `updatedAt`) MUST equal `request.time`. All string fields MUST pass strict `.size()` and regex bounds matching `firebase-blueprint.json`.
5. **PII Isolation & Bounded List Queries**: `/users/{userId}` and `/users/{userId}/wishHearts/{wishId}` are strictly owner-only. Public `/maps/{mapId}/wishes` list queries MUST validate `resource.data.mapId == mapId` and enforce `request.query.limit <= 60`.
6. **Admin Protection**: `/admins/{adminId}` is never writable from client SDKs; `isAdmin()` always checks `email_verified == true`.
7. **Live Plaza Presence Integrity**: `/maps/{mapId}/presence/{sessionId}` documents MUST enforce `mapId == path mapId`, `sessionId == path sessionId`, immutable `uid` (`request.auth.uid` for verified users or `'guest'` for unauthenticated visitors), numeric bounds (`-30 <= x, z <= 30`, `-6.5 <= angle <= 6.5`), enum-checked `avatar` & `emote`, bounded `nickname` (`1..12`) & `chatText` (`0..36`), `updatedAt == request.time`, and bounded `list` queries (`limit <= 30`).

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Identity Spoofing on Wish Create**: Creating a wish at `/maps/whoville-plaza/wishes/w1` with `authorUid: "victim_uid"` while signed in as `"attacker_uid"`.
2. **Pre-Inflated Hearts on Create**: Creating a wish with `hearts: 999` instead of `0`.
3. **Shadow / Ghost Field Injection**: Creating a wish or presence doc with an extra field `isAdmin: true` or `featured: true`.
4. **Oversized String DoS**: Creating a wish with `text` of 500 characters (`> 36`) or presence `chatText` of 200 characters (`> 36`) or `nickname` of 50 characters (`> 12`).
5. **Client-Forged Timestamp**: Creating a wish or presence update with a client timestamp instead of `serverTimestamp()`.
6. **Non-Atomic Heart Inflation**: Updating `Wish.hearts` from `0` to `1` without creating `/users/{uid}/wishHearts/{wishId}` in the same batch.
7. **Multi-Jump Heart Manipulation**: Updating `Wish.hearts` from `0` to `5` even while creating a heart marker.
8. **Unauthorized Wish Text Tampering**: Updating `Wish.text` or `Wish.authorUid` after creation.
9. **Unauthorized Wish Deletion / Presence Hijack**: Deleting another user's wish or overwriting a signed-in user's presence document while signed in as a different non-admin user.
10. **Unverified Admin Email Spoof**: Attempting admin deletion with `email: "eunbyoul0918@gmail.com"` and `email_verified: false`.
11. **Cross-User Profile / Heart Snooping**: Reading `/users/other_uid` or listing `/users/other_uid/wishHearts` as `"attacker_uid"`.
12. **Out-of-Bounds / Self-Promotion Attack**: Writing `{ role: "admin" }` to `/admins/attacker_uid` or writing `x: 9999` / `emote: "hack"` to `/maps/whoville-plaza/presence/s1`.
