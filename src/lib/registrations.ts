import {
  Timestamp,
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from './firebase';

// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules
export const REGISTRATION_CONSTRAINTS = {
  eventIdMin: 2,
  eventIdMax: 64,
  eventIdPattern: /^[a-zA-Z0-9_-]+$/,
  eventTitleMin: 2,
  eventTitleMax: 140,
  fullNameMin: 2,
  fullNameMax: 100,
  emailMin: 5,
  emailMax: 150,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phoneMin: 7,
  phoneMax: 25,
  phonePattern: /^[0-9+()\s-]{7,25}$/,
  universityMin: 2,
  universityMax: 120,
  semesterMin: 1,
  semesterMax: 40,
} as const;

export const SEMESTER_OPTIONS = [
  '1st Semester',
  '2nd Semester',
  '3rd Semester',
  '4th Semester',
  '5th Semester',
  '6th Semester',
  '7th Semester',
  '8th Semester',
  'Graduate / MS',
  'Other',
] as const;

export interface RegistrationFormInput {
  eventId: string;
  eventTitle: string;
  fullName: string;
  email: string;
  phone: string;
  university: string;
  semester: string;
  ethicalConductAgreed: boolean;
}

export interface StoredRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  fullName: string;
  email: string;
  phone: string;
  university: string;
  semester: string;
  ethicalConductAgreed: boolean;
  createdAt: Date | null;
}

export type RegistrationSubmissionResult =
  | { status: 'success'; registrationId: string }
  | { status: 'duplicate'; message: string };

export function validateRegistrationInput(input: RegistrationFormInput): string | null {
  const fullName = input.fullName.trim();
  const email = input.email.trim().toLowerCase();
  const phone = input.phone.trim();
  const university = input.university.trim();
  const semester = input.semester.trim();

  if (
    fullName.length < REGISTRATION_CONSTRAINTS.fullNameMin ||
    fullName.length > REGISTRATION_CONSTRAINTS.fullNameMax
  ) {
    return 'Full name must be between 2 and 100 characters.';
  }

  if (
    email.length < REGISTRATION_CONSTRAINTS.emailMin ||
    email.length > REGISTRATION_CONSTRAINTS.emailMax ||
    !REGISTRATION_CONSTRAINTS.emailPattern.test(email)
  ) {
    return 'Please enter a valid email address.';
  }

  if (
    phone.length < REGISTRATION_CONSTRAINTS.phoneMin ||
    phone.length > REGISTRATION_CONSTRAINTS.phoneMax ||
    !REGISTRATION_CONSTRAINTS.phonePattern.test(phone)
  ) {
    return 'Please enter a valid phone number (digits, spaces, +, -, or parentheses).';
  }

  if (
    university.length < REGISTRATION_CONSTRAINTS.universityMin ||
    university.length > REGISTRATION_CONSTRAINTS.universityMax
  ) {
    return 'Please enter your university or institution name (2–120 characters).';
  }

  if (
    semester.length < REGISTRATION_CONSTRAINTS.semesterMin ||
    semester.length > REGISTRATION_CONSTRAINTS.semesterMax
  ) {
    return 'Please select your current semester.';
  }

  if (!input.ethicalConductAgreed) {
    return 'You must agree to the ShieldSpark Ethical Conduct Policy before registering.';
  }

  if (
    !REGISTRATION_CONSTRAINTS.eventIdPattern.test(input.eventId) ||
    input.eventId.length < REGISTRATION_CONSTRAINTS.eventIdMin ||
    input.eventId.length > REGISTRATION_CONSTRAINTS.eventIdMax
  ) {
    return 'Invalid event identifier.';
  }

  return null;
}

async function computeRegistrationDocId(
  eventId: string,
  normalizedEmail: string,
): Promise<string> {
  const raw = `${eventId}:${normalizedEmail}`;
  const encoded = new TextEncoder().encode(raw);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 40);
  return `${eventId}__${hex}`;
}

export async function registerForEvent(
  input: RegistrationFormInput,
): Promise<RegistrationSubmissionResult> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const docId = await computeRegistrationDocId(input.eventId, normalizedEmail);
  const lockRef = doc(db, 'registrationLocks', docId);
  const registrationRef = doc(db, 'registrations', docId);

  try {
    const existingLock = await getDoc(lockRef);
    if (existingLock.exists()) {
      return {
        status: 'duplicate',
        message: 'This email address has already been used to register for this event.',
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `registrationLocks/${docId}`);
  }

  const batch = writeBatch(db);
  batch.set(registrationRef, {
    eventId: input.eventId,
    eventTitle: input.eventTitle.trim().slice(0, REGISTRATION_CONSTRAINTS.eventTitleMax),
    fullName: input.fullName.trim().slice(0, REGISTRATION_CONSTRAINTS.fullNameMax),
    email: normalizedEmail,
    phone: input.phone.trim().slice(0, REGISTRATION_CONSTRAINTS.phoneMax),
    university: input.university.trim().slice(0, REGISTRATION_CONSTRAINTS.universityMax),
    semester: input.semester.trim().slice(0, REGISTRATION_CONSTRAINTS.semesterMax),
    ethicalConductAgreed: true,
    createdAt: serverTimestamp(),
  });
  batch.set(lockRef, {
    eventId: input.eventId,
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return { status: 'success', registrationId: docId };
  } catch (error) {
    // Check whether a concurrent duplicate registration won the race
    try {
      const lockCheck = await getDoc(lockRef);
      if (lockCheck.exists()) {
        return {
          status: 'duplicate',
          message: 'This email address has already been used to register for this event.',
        };
      }
    } catch {
      // Fall through to structured error handler
    }
    handleFirestoreError(error, OperationType.WRITE, `registrations/${docId}`);
  }
}

export function subscribeToRegistrations(
  onData: (rows: StoredRegistration[]) => void,
  onError: (err: Error) => void,
): Unsubscribe {
  const registrationsQuery = query(
    collection(db, 'registrations'),
    orderBy('createdAt', 'desc'),
  );

  return onSnapshot(
    registrationsQuery,
    (snapshot) => {
      const rows: StoredRegistration[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const createdAtRaw = data.createdAt;
        const createdAt =
          createdAtRaw instanceof Timestamp ? createdAtRaw.toDate() : null;

        return {
          id: docSnap.id,
          eventId: String(data.eventId ?? ''),
          eventTitle: String(data.eventTitle ?? ''),
          fullName: String(data.fullName ?? ''),
          email: String(data.email ?? ''),
          phone: String(data.phone ?? ''),
          university: String(data.university ?? ''),
          semester: String(data.semester ?? ''),
          ethicalConductAgreed: Boolean(data.ethicalConductAgreed),
          createdAt,
        };
      });
      onData(rows);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'registrations');
      } catch (wrappedError) {
        onError(
          wrappedError instanceof Error
            ? wrappedError
            : new Error(String(wrappedError)),
        );
      }
    },
  );
}
