/**
 * Adversarial rule verification suite specifications for ShieldSpark Firestore rules.
 * Mirrors the 12 "Dirty Dozen" payloads in security_spec.md.
 */
export const DIRTY_DOZEN_CASES = [
  { id: 1, name: 'Unauthenticated get on /registrations/{id}', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Unauthenticated list on /registrations', expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Non-admin authenticated list on /registrations', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'Unverified email admin spoof on /registrations', expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'Unauthenticated list on /registrationLocks', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Ghost field shadow injection on /registrations create', expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Missing ethicalConductAgreed=true on create', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Client-forged createdAt timestamp on create', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Orphaned registration without /registrationLocks batch write', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Duplicate registration overwrite on same doc ID', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Oversized or invalid characters in document ID', expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'Invalid email or oversized fullName payload', expected: 'PERMISSION_DENIED' },
  { id: 13, name: 'Unauthenticated list on /collaborationInquiries', expected: 'PERMISSION_DENIED' },
  { id: 14, name: 'Invalid collaborationType enum on /collaborationInquiries create', expected: 'PERMISSION_DENIED' },
] as const;
