# Security Specification — Duolingo Uzbek

## 1. Data Invariants
- Collection `/users/{userId}` stores strictly private learner profiles and learning progress.
- Every document ID `{userId}` MUST match `request.auth.uid`, pass `isValidId(userId)`, and be readable/writable exclusively by its verified owner.
- No `allow list` rule is permitted on `/users` (prevents scraping/enumeration).
- `ownerId` and `createdAt` are immutable after document creation.
- `createdAt` must equal `request.time` on create; `updatedAt` must equal `request.time` on create and update.
- All arrays (`completedNodeIds`, `claimedChestIds`, `claimedQuestIds`) are bounded in size and type-checked on index 0 when non-empty.
- No PII fields (`email`, `phone`, `address`) are stored inside `/users/{userId}` documents.

## 2. Dirty Dozen Attack Payloads (must return PERMISSION_DENIED)
1. **Unauthenticated read/write**: Reading or writing `/users/abc` with `auth == null`.
2. **Cross-user read**: Authenticated user `alice` reading `/users/bob`.
3. **Cross-user create/update**: Authenticated user `alice` creating `/users/bob` with `ownerId: "bob"`.
4. **Identity spoofing**: `alice` creating `/users/alice` with `ownerId: "bob"`.
5. **Unverified email write**: Creating/updating with `token.email_verified == false`.
6. **Shadow / ghost field injection**: Adding `isAdmin: true` or `role: "admin"` on create or update.
7. **Immutable field mutation**: Updating `ownerId` or `createdAt` after creation.
8. **Fake timestamp attack**: Passing a client timestamp instead of `request.time` for `createdAt` / `updatedAt`.
9. **ID poisoning**: Writing to `/users/bad$id!@#` or an ID longer than 128 characters.
10. **Value poisoning / oversized string**: Setting `profileName` to a 500-character string or non-string.
11. **Unbounded array / invalid element**: Passing `completedNodeIds` with > 200 elements or integer element `[123]`.
12. **Out-of-bounds game stats / invalid enum**: Setting `hearts: 99`, `gems: -5`, or `uiLanguage: "fr"`.
