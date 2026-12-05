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

export const COLLABORATION_TYPES = [
  'Joint Webinar',
  'Workshop',
  'Event Partnership',
  'Speaker Session',
] as const;

export type CollaborationType = (typeof COLLABORATION_TYPES)[number];

// Synchronized verbatim with firebase-blueprint.json & firestore.rules
export const COLLABORATION_CONSTRAINTS = {
  organizationNameMin: 2,
  organizationNameMax: 120,
  contactPersonMin: 2,
  contactPersonMax: 100,
  emailMin: 5,
  emailMax: 150,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  messageMin: 10,
  messageMax: 1500,
} as const;

export interface CollaborationInquiryInput {
  organizationName: string;
  contactPerson: string;
  email: string;
  collaborationType: CollaborationType | '';
  message: string;
}

export interface StoredCollaborationInquiry {
  id: string;
  organizationName: string;
  contactPerson: string;
  email: string;
  collaborationType: CollaborationType;
  message: string;
  createdAt: Date | null;
}

export function validateCollaborationInput(input: CollaborationInquiryInput): string | null {
  const organizationName = input.organizationName.trim();
  const contactPerson = input.contactPerson.trim();
  const email = input.email.trim().toLowerCase();
  const message = input.message.trim();

  if (
    organizationName.length < COLLABORATION_CONSTRAINTS.organizationNameMin ||
    organizationName.length > COLLABORATION_CONSTRAINTS.organizationNameMax
  ) {
    return 'Organization name must be between 2 and 120 characters.';
  }

  if (
    contactPerson.length < COLLABORATION_CONSTRAINTS.contactPersonMin ||
    contactPerson.length > COLLABORATION_CONSTRAINTS.contactPersonMax
  ) {
    return 'Contact person name must be between 2 and 100 characters.';
  }

  if (
    email.length < COLLABORATION_CONSTRAINTS.emailMin ||
    email.length > COLLABORATION_CONSTRAINTS.emailMax ||
    !COLLABORATION_CONSTRAINTS.emailPattern.test(email)
  ) {
    return 'Please enter a valid email address.';
  }

  if (!input.collaborationType || !COLLABORATION_TYPES.includes(input.collaborationType)) {
    return 'Please select a collaboration type.';
  }

  if (
    message.length < COLLABORATION_CONSTRAINTS.messageMin ||
    message.length > COLLABORATION_CONSTRAINTS.messageMax
  ) {
    return 'Message must be between 10 and 1500 characters.';
  }

  return null;
}

export async function submitCollaborationInquiry(
  input: CollaborationInquiryInput,
): Promise<string> {
  const docRef = doc(collection(db, 'collaborationInquiries'));

  try {
    await setDoc(docRef, {
      organizationName: input.organizationName
        .trim()
        .slice(0, COLLABORATION_CONSTRAINTS.organizationNameMax),
      contactPerson: input.contactPerson
        .trim()
        .slice(0, COLLABORATION_CONSTRAINTS.contactPersonMax),
      email: input.email.trim().toLowerCase().slice(0, COLLABORATION_CONSTRAINTS.emailMax),
      collaborationType: input.collaborationType,
      message: input.message.trim().slice(0, COLLABORATION_CONSTRAINTS.messageMax),
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `collaborationInquiries/${docRef.id}`);
  }
}

export function subscribeToCollaborationInquiries(
  onData: (rows: StoredCollaborationInquiry[]) => void,
  onError: (err: Error) => void,
): Unsubscribe {
  const inquiriesQuery = query(
    collection(db, 'collaborationInquiries'),
    orderBy('createdAt', 'desc'),
  );

  return onSnapshot(
    inquiriesQuery,
    (snapshot) => {
      const rows: StoredCollaborationInquiry[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const createdAtRaw = data.createdAt;
        const createdAt =
          createdAtRaw instanceof Timestamp ? createdAtRaw.toDate() : null;

        return {
          id: docSnap.id,
          organizationName: String(data.organizationName ?? ''),
          contactPerson: String(data.contactPerson ?? ''),
          email: String(data.email ?? ''),
          collaborationType: String(data.collaborationType ?? '') as CollaborationType,
          message: String(data.message ?? ''),
          createdAt,
        };
      });
      onData(rows);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'collaborationInquiries');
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
