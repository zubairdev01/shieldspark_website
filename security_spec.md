# ShieldSpark Firestore Security Specification

## 1. Data Invariants
1. Every registration in `/registrations/{registrationId}` must correspond atomically to a deduplication lock in `/registrationLocks/{registrationId}`.
2. Participant PII (`fullName`, `email`, `phone`, `university`, `semester`) in `/registrations` is readable only by a verified admin (`email_verified == true`).
3. `/registrationLocks` contains zero PII and disallows `list` queries so emails or registration counts cannot be scraped.
4. `ethicalConductAgreed` must strictly be `true` on every registration.
5. `createdAt` must strictly equal `request.time` (server timestamp).
6. Registrations are immutable (`allow update: if false`) to prevent silent alteration or duplicate lock bypass.
7. Collaboration inquiries in `/collaborationInquiries` validate strict enum types (`Joint Webinar`, `Workshop`, `Event Partnership`, `Speaker Session`), bounds, and server timestamps, and restrict reads strictly to verified admins.

## 2. The "Dirty Dozen" Adversarial Payloads
1. Unauthenticated `get` on `/registrations/{id}` -> `PERMISSION_DENIED`.
2. Unauthenticated `list` on `/registrations` -> `PERMISSION_DENIED`.
3. Signed-in non-admin user `list` on `/registrations` -> `PERMISSION_DENIED`.
4. Spoofed admin email with `email_verified: false` reading `/registrations` -> `PERMISSION_DENIED`.
5. Unauthenticated `list` on `/registrationLocks` -> `PERMISSION_DENIED`.
6. Creating `/registrations/{id}` with an extra ghost field (`isAdmin: true`) -> `PERMISSION_DENIED`.
7. Creating `/registrations/{id}` with `ethicalConductAgreed: false` -> `PERMISSION_DENIED`.
8. Creating `/registrations/{id}` with client-forged `createdAt` timestamp -> `PERMISSION_DENIED`.
9. Creating `/registrations/{id}` without an atomic `/registrationLocks/{id}` write -> `PERMISSION_DENIED`.
10. Overwriting an existing `/registrations/{id}` (duplicate email for same event) -> `PERMISSION_DENIED`.
11. Poisoning `{registrationId}` with a 200-character invalid ID containing `$` or `/` -> `PERMISSION_DENIED`.
12. Creating `/registrations/{id}` with oversized `fullName` (> 100 chars) or invalid `email` -> `PERMISSION_DENIED`.
