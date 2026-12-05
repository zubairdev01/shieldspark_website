import {
  Timestamp,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  type Unsubscribe,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from './firebase';

// Synchronized verbatim with firebase-blueprint.json & firestore.rules
export const CONTACT_CONSTRAINTS = {
  nameMin: 2,
  nameMax: 100,
  emailMin: 5,
  emailMax: 150,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  subjectMin: 3,
  subjectMax: 140,
  messageMin: 10,
  messageMax: 1500,
} as const;

export interface ContactMessageInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface StoredContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: Date | null;
}

export function validateContactInput(input: ContactMessageInput): string | null {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < CONTACT_CONSTRAINTS.nameMin || name.length > CONTACT_CONSTRAINTS.nameMax) {
    return 'Full name must be between 2 and 100 characters.';
  }

  if (
    email.length < CONTACT_CONSTRAINTS.emailMin ||
    email.length > CONTACT_CONSTRAINTS.emailMax ||
    !CONTACT_CONSTRAINTS.emailPattern.test(email)
  ) {
    return 'Please enter a valid email address.';
  }

  if (
    subject.length < CONTACT_CONSTRAINTS.subjectMin ||
    subject.length > CONTACT_CONSTRAINTS.subjectMax
  ) {
    return 'Subject must be between 3 and 140 characters.';
  }

  if (
    message.length < CONTACT_CONSTRAINTS.messageMin ||
    message.length > CONTACT_CONSTRAINTS.messageMax
  ) {
    return 'Message must be between 10 and 1500 characters.';
  }

  return null;
}

export async function submitContactMessage(input: ContactMessageInput): Promise<string> {
  const docRef = doc(collection(db, 'contactMessages'));

  try {
    await setDoc(docRef, {
      name: input.name.trim().slice(0, CONTACT_CONSTRAINTS.nameMax),
      email: input.email.trim().toLowerCase().slice(0, CONTACT_CONSTRAINTS.emailMax),
      subject: input.subject.trim().slice(0, CONTACT_CONSTRAINTS.subjectMax),
      message: input.message.trim().slice(0, CONTACT_CONSTRAINTS.messageMax),
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `contactMessages/${docRef.id}`);
  }
}

export function subscribeToContactMessages(
  onData: (rows: StoredContactMessage[]) => void,
  onError: (err: Error) => void,
): Unsubscribe {
  const messagesQuery = query(
    collection(db, 'contactMessages'),
    orderBy('createdAt', 'desc'),
  );

  return onSnapshot(
    messagesQuery,
    (snapshot) => {
      const rows: StoredContactMessage[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const createdAtRaw = data.createdAt;
        const createdAt =
          createdAtRaw instanceof Timestamp ? createdAtRaw.toDate() : null;

        return {
          id: docSnap.id,
          name: String(data.name ?? ''),
          email: String(data.email ?? ''),
          subject: String(data.subject ?? ''),
          message: String(data.message ?? ''),
          createdAt,
        };
      });
      onData(rows);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'contactMessages');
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
