# Kontenly Firestore Security Specification

## 1. Data Invariants
- Every `contentItems/{itemId}` document MUST belong to an authenticated, email-verified user (`ownerId == request.auth.uid` on create, immutable on update).
- `itemId` and `uid` document IDs MUST match `^[a-zA-Z0-9_-]+$` and be <= 128 characters.
- `platform` MUST be `"Instagram"` or `"TikTok"`; `status` MUST be `"To Do"`, `"In Progress"`, or `"Published"`.
- Metric counters (`views`, `likes`, `comments`, `shares`) MUST be integers in `[0, 100000000]`.
- `createdAt` and `updatedAt` MUST match `request.time` (server timestamps).
- Regular users can only `get`, `list`, `update`, and `delete` documents where `resource.data.ownerId == request.auth.uid`.
- Verified team admins (`sagamap.15@gmail.com`, `kontenly.team@gmail.com`, or listed in `admins/{uid}`) can monitor (`get`, `list`) and moderate all `contentItems`.

## 2. Dirty Dozen Adversarial Payloads
1. Unauthenticated create on `/contentItems/item_1` -> `PERMISSION_DENIED`
2. Unverified email create (`email_verified: false`) -> `PERMISSION_DENIED`
3. Spoofed `ownerId` (`ownerId: "victim_uid"` while signed in as `"attacker_uid"`) -> `PERMISSION_DENIED`
4. Shadow field injection (`isVerified: true` or `isAdmin: true`) -> `PERMISSION_DENIED`
5. Oversized document ID (`1500` chars) -> `PERMISSION_DENIED`
6. Oversized `title` (`> 120` chars) or `notes` (`> 300` chars) -> `PERMISSION_DENIED`
7. Negative or string metric (`views: -10` or `views: "1000"`) -> `PERMISSION_DENIED`
8. Invalid platform (`platform: "YouTube"`) or status (`status: "Archived"`) -> `PERMISSION_DENIED`
9. Client-forged `createdAt` / `updatedAt` not equal to `request.time` -> `PERMISSION_DENIED`
10. Non-owner reading/updating/deleting another user's `contentItems` document -> `PERMISSION_DENIED`
11. Unbounded `list` query by non-admin without `ownerId == request.auth.uid` filter -> `PERMISSION_DENIED`
12. Non-admin creating or modifying `/admins/{uid}` -> `PERMISSION_DENIED`
