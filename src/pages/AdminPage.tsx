import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  ArrowLeft,
  Download,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { UPCOMING_EVENTS } from '../data/events';
import {
  subscribeToCollaborationInquiries,
  type StoredCollaborationInquiry,
} from '../lib/collaborations';
import {
  subscribeToContactMessages,
  type StoredContactMessage,
} from '../lib/contact';
import { auth, googleProvider } from '../lib/firebase';
import { subscribeToRegistrations, type StoredRegistration } from '../lib/registrations';
import { Button, Card, Container, SectionHeading } from '../components/ui';

type AdminGateSource = 'env' | 'claimed' | 'unconfigured';
type AdminTab = 'registrations' | 'collaborations' | 'contacts';

function escapeCsvField(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  const escaped = safe.replace(/"/g, '""');
  return `"${escaped}"`;
}

function triggerCsvDownload(filename: string, lines: string[]): void {
  const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function downloadRegistrationsCsv(rows: StoredRegistration[]): void {
  const headers = [
    'Full Name',
    'Email',
    'Phone',
    'University',
    'Semester',
    'Event',
    'Event ID',
    'Ethical Conduct Agreed',
    'Submitted At',
  ];

  const lines = [
    headers.map(escapeCsvField).join(','),
    ...rows.map((row) =>
      [
        row.fullName,
        row.email,
        row.phone,
        row.university,
        row.semester,
        row.eventTitle,
        row.eventId,
        row.ethicalConductAgreed ? 'Yes' : 'No',
        row.createdAt ? row.createdAt.toISOString() : '',
      ]
        .map(escapeCsvField)
        .join(','),
    ),
  ];

  const today = new Date().toISOString().slice(0, 10);
  triggerCsvDownload(`shieldspark-registrations-${today}.csv`, lines);
}

function downloadCollaborationsCsv(rows: StoredCollaborationInquiry[]): void {
  const headers = [
    'Organization Name',
    'Contact Person',
    'Email',
    'Collaboration Type',
    'Message',
    'Submitted At',
  ];

  const lines = [
    headers.map(escapeCsvField).join(','),
    ...rows.map((row) =>
      [
        row.organizationName,
        row.contactPerson,
        row.email,
        row.collaborationType,
        row.message,
        row.createdAt ? row.createdAt.toISOString() : '',
      ]
        .map(escapeCsvField)
        .join(','),
    ),
  ];

  const today = new Date().toISOString().slice(0, 10);
  triggerCsvDownload(`shieldspark-collaborations-${today}.csv`, lines);
}

function downloadContactMessagesCsv(rows: StoredContactMessage[]): void {
  const headers = ['Name', 'Email', 'Subject', 'Message', 'Submitted At'];

  const lines = [
    headers.map(escapeCsvField).join(','),
    ...rows.map((row) =>
      [
        row.name,
        row.email,
        row.subject,
        row.message,
        row.createdAt ? row.createdAt.toISOString() : '',
      ]
        .map(escapeCsvField)
        .join(','),
    ),
  ];

  const today = new Date().toISOString().slice(0, 10);
  triggerCsvDownload(`shieldspark-contact-messages-${today}.csv`, lines);
}

export const AdminPage: React.FC = () => {
  const [gateLoading, setGateLoading] = useState(true);
  const [gateSource, setGateSource] = useState<AdminGateSource>('unconfigured');
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [gateError, setGateError] = useState<string | null>(null);
  const [gateSubmitting, setGateSubmitting] = useState(false);

  const [firebaseUser, setFirebaseUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('registrations');
  const [registrations, setRegistrations] = useState<StoredRegistration[]>([]);
  const [inquiries, setInquiries] = useState<StoredCollaborationInquiry[]>([]);
  const [contactMessages, setContactMessages] = useState<StoredContactMessage[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [selectedEventId, setSelectedEventId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/admin/status')
      .then((res) => res.json())
      .then((data: { configured?: boolean; source?: AdminGateSource }) => {
        if (!active) return;
        setGateSource(data.source ?? 'unconfigured');
      })
      .catch(() => {
        if (!active) return;
        setGateError('Unable to check admin configuration status.');
      })
      .finally(() => {
        if (active) setGateLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!adminToken || !authReady || !firebaseUser) {
      setRegistrations([]);
      setInquiries([]);
      setContactMessages([]);
      setDataLoading(false);
      return;
    }

    setDataLoading(true);
    setDataError(null);

    const handlePermissionError = (err: Error) => {
      setDataLoading(false);
      if (err.message.includes('Missing or insufficient permissions')) {
        setDataError(
          'This Google account does not have ShieldSpark admin permissions to read submissions.',
        );
      } else {
        setDataError('Failed to load records from Firestore.');
      }
    };

    const unsubRegistrations = subscribeToRegistrations((rows) => {
      setRegistrations(rows);
      setDataLoading(false);
    }, handlePermissionError);

    const unsubInquiries = subscribeToCollaborationInquiries((rows) => {
      setInquiries(rows);
      setDataLoading(false);
    }, handlePermissionError);

    const unsubContacts = subscribeToContactMessages((rows) => {
      setContactMessages(rows);
      setDataLoading(false);
    }, handlePermissionError);

    return () => {
      unsubRegistrations();
      unsubInquiries();
      unsubContacts();
    };
  }, [adminToken, authReady, firebaseUser]);

  const handleSetupPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (gateSubmitting) return;

    const trimmed = passcodeInput.trim();
    if (trimmed.length < 8) {
      setGateError('Choose an admin passcode of at least 8 characters.');
      return;
    }
    if (trimmed !== confirmPasscodeInput.trim()) {
      setGateError('Passcodes do not match.');
      return;
    }

    setGateError(null);
    setGateSubmitting(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: trimmed }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setGateError(data.error ?? 'Failed to set admin passcode.');
        return;
      }
      setAdminToken(data.token);
      setGateSource('claimed');
      setPasscodeInput('');
      setConfirmPasscodeInput('');
    } catch {
      setGateError('Network error while configuring admin passcode.');
    } finally {
      setGateSubmitting(false);
    }
  };

  const handlePasscodeLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (gateSubmitting) return;

    const trimmed = passcodeInput.trim();
    if (!trimmed) {
      setGateError('Enter the admin passcode.');
      return;
    }

    setGateError(null);
    setGateSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: trimmed }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setGateError(data.error ?? 'Invalid admin passcode.');
        return;
      }
      setAdminToken(data.token);
      setPasscodeInput('');
    } catch {
      setGateError('Network error while verifying passcode.');
    } finally {
      setGateSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to complete Google Sign-In.',
      );
    }
  };

  const handleLockAndSignOut = async () => {
    setAdminToken(null);
    setRegistrations([]);
    setInquiries([]);
    setContactMessages([]);
    setDataError(null);
    if (firebaseUser) {
      await signOut(auth);
    }
  };

  const eventOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const evt of UPCOMING_EVENTS) {
      map.set(evt.id, evt.title);
    }
    for (const reg of registrations) {
      if (reg.eventId && !map.has(reg.eventId)) {
        map.set(reg.eventId, reg.eventTitle || reg.eventId);
      }
    }
    return Array.from(map.entries()).map(([id, title]) => ({ id, title }));
  }, [registrations]);

  const filteredRegistrations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((row) => {
      if (selectedEventId !== 'all' && row.eventId !== selectedEventId) {
        return false;
      }
      if (!q) return true;
      return (
        row.fullName.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.university.toLowerCase().includes(q) ||
        row.eventTitle.toLowerCase().includes(q)
      );
    });
  }, [registrations, selectedEventId, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return inquiries;
    return inquiries.filter(
      (row) =>
        row.organizationName.toLowerCase().includes(q) ||
        row.contactPerson.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.collaborationType.toLowerCase().includes(q),
    );
  }, [inquiries, searchQuery]);

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return contactMessages;
    return contactMessages.filter(
      (row) =>
        row.name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.subject.toLowerCase().includes(q) ||
        row.message.toLowerCase().includes(q),
    );
  }, [contactMessages, searchQuery]);

  return (
    <section className="flex-1 py-14 sm:py-20">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            as="h1"
            eyebrow="ShieldSpark · Admin Portal"
            title="Submissions & Registrations"
            description="Protected view for ShieldSpark organizers to inspect event registrations and collaboration inquiries and export records as CSV."
          />
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <Button to="/events" variant="secondary" size="sm">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Events
            </Button>
            {adminToken && (
              <Button variant="ghost" size="sm" onClick={handleLockAndSignOut}>
                <LogOut className="w-4 h-4" aria-hidden="true" />
                Lock View
              </Button>
            )}
          </div>
        </div>

        {/* Gate 1: Server-Verified Admin Passcode */}
        {gateLoading ? (
          <Card padding="lg" className="max-w-md flex items-center gap-3 text-zinc-300">
            <Loader2 className="w-5 h-5 animate-spin text-[#F26522]" aria-hidden="true" />
            <span className="text-sm">Checking admin security status...</span>
          </Card>
        ) : !adminToken ? (
          <Card padding="lg" className="max-w-md flex flex-col gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] shrink-0">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-lg font-semibold text-white">
                  {gateSource === 'unconfigured'
                    ? 'Set First-Run Admin Passcode'
                    : 'Enter Admin Passcode'}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {gateSource === 'unconfigured'
                    ? 'No ADMIN_PASSCODE environment secret is set yet. Claim a first-run passcode (minimum 8 characters) to protect the admin view.'
                    : 'Enter the ShieldSpark admin passcode to unlock the submissions dashboard.'}
                </p>
              </div>
            </div>

            {gateSource === 'unconfigured' ? (
              <form onSubmit={handleSetupPasscode} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="admin-new-passcode" className="text-xs font-medium text-zinc-300">
                    New Admin Passcode
                  </label>
                  <input
                    id="admin-new-passcode"
                    type="password"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="Minimum 8 characters"
                    minLength={8}
                    maxLength={128}
                    required
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admin-confirm-passcode"
                    className="text-xs font-medium text-zinc-300"
                  >
                    Confirm Passcode
                  </label>
                  <input
                    id="admin-confirm-passcode"
                    type="password"
                    value={confirmPasscodeInput}
                    onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                    placeholder="Re-enter passcode"
                    minLength={8}
                    maxLength={128}
                    required
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                  />
                </div>
                {gateError && (
                  <p role="alert" className="text-xs text-rose-300">
                    {gateError}
                  </p>
                )}
                <Button type="submit" variant="primary" size="md" disabled={gateSubmitting}>
                  {gateSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Saving...
                    </>
                  ) : (
                    'Set Passcode & Unlock'
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handlePasscodeLogin} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="admin-passcode" className="text-xs font-medium text-zinc-300">
                    Admin Passcode
                  </label>
                  <input
                    id="admin-passcode"
                    type="password"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder="Enter passcode"
                    maxLength={128}
                    required
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                  />
                </div>
                {gateError && (
                  <p role="alert" className="text-xs text-rose-300">
                    {gateError}
                  </p>
                )}
                <Button type="submit" variant="primary" size="md" disabled={gateSubmitting}>
                  {gateSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4" aria-hidden="true" />
                      Unlock Admin View
                    </>
                  )}
                </Button>
              </form>
            )}
          </Card>
        ) : !firebaseUser ? (
          /* Gate 2: Firebase Admin Google Sign-In for Firestore PII Access */
          <Card padding="lg" className="max-w-lg flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-lg font-semibold text-white">
                  Verify Firebase Admin Account
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Passcode verified. Sign in with your authorized ShieldSpark admin Google account
                  to read submissions securely from Firestore.
                </p>
              </div>
            </div>

            {authError && (
              <p role="alert" className="text-xs text-rose-300">
                {authError}
              </p>
            )}

            <div className="flex items-center gap-3">
              <Button variant="primary" size="md" onClick={handleGoogleSignIn}>
                Sign in with Google
              </Button>
            </div>
          </Card>
        ) : (
          /* Unlocked Admin Dashboard */
          <div className="flex flex-col gap-6">
            {/* Tab Switcher */}
            <div
              role="group"
              aria-label="Admin submission views"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0D0D10] border border-white/10 self-start"
            >
              <button
                type="button"
                aria-pressed={activeTab === 'registrations'}
                onClick={() => setActiveTab('registrations')}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === 'registrations'
                    ? 'bg-gradient-to-r from-[#E55615] via-[#F26522] to-[#FF8547] text-black font-semibold'
                    : 'text-zinc-300 hover:text-[#FF8A4C] hover:bg-[#F26522]/10'
                }`}
              >
                Event Registrations{' '}
                <span className="font-mono tabular-nums">({registrations.length})</span>
              </button>
              <button
                type="button"
                aria-pressed={activeTab === 'collaborations'}
                onClick={() => setActiveTab('collaborations')}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === 'collaborations'
                    ? 'bg-gradient-to-r from-[#E55615] via-[#F26522] to-[#FF8547] text-black font-semibold'
                    : 'text-zinc-300 hover:text-[#FF8A4C] hover:bg-[#F26522]/10'
                }`}
              >
                Collaboration Inquiries{' '}
                <span className="font-mono tabular-nums">({inquiries.length})</span>
              </button>
              <button
                type="button"
                aria-pressed={activeTab === 'contacts'}
                onClick={() => setActiveTab('contacts')}
                className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === 'contacts'
                    ? 'bg-gradient-to-r from-[#E55615] via-[#F26522] to-[#FF8547] text-black font-semibold'
                    : 'text-zinc-300 hover:text-[#FF8A4C] hover:bg-[#F26522]/10'
                }`}
              >
                Contact Messages{' '}
                <span className="font-mono tabular-nums">({contactMessages.length})</span>
              </button>
            </div>

            <Card padding="md" className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
                <div className="relative flex-1 max-w-sm">
                  <Search
                    className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      activeTab === 'registrations'
                        ? 'Search name, email, or university...'
                        : activeTab === 'collaborations'
                          ? 'Search organization, contact, or email...'
                          : 'Search name, email, or subject...'
                    }
                    aria-label="Search submissions"
                    className="w-full min-h-[40px] pl-10 pr-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522]"
                  />
                </div>

                {activeTab === 'registrations' && (
                  <select
                    value={selectedEventId}
                    onChange={(e) => setSelectedEventId(e.target.value)}
                    aria-label="Filter by event"
                    className="min-h-[40px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 focus:outline-none focus:border-[#F26522]"
                  >
                    <option value="all">All Events</option>
                    {eventOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.title}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4">
                <span className="text-xs sm:text-sm font-mono tabular-nums text-zinc-300">
                  {activeTab === 'registrations'
                    ? `${filteredRegistrations.length} registration${filteredRegistrations.length === 1 ? '' : 's'}`
                    : activeTab === 'collaborations'
                      ? `${filteredInquiries.length} inquir${filteredInquiries.length === 1 ? 'y' : 'ies'}`
                      : `${filteredContacts.length} message${filteredContacts.length === 1 ? '' : 's'}`}
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={
                    activeTab === 'registrations'
                      ? filteredRegistrations.length === 0
                      : activeTab === 'collaborations'
                        ? filteredInquiries.length === 0
                        : filteredContacts.length === 0
                  }
                  onClick={() => {
                    if (activeTab === 'registrations') {
                      downloadRegistrationsCsv(filteredRegistrations);
                    } else if (activeTab === 'collaborations') {
                      downloadCollaborationsCsv(filteredInquiries);
                    } else {
                      downloadContactMessagesCsv(filteredContacts);
                    }
                  }}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Export CSV
                </Button>
              </div>
            </Card>

            {dataError ? (
              <Card padding="lg" className="flex flex-col gap-4">
                <p role="alert" className="text-sm text-rose-300">
                  {dataError}
                </p>
                <div className="flex items-center gap-3">
                  <Button variant="secondary" size="sm" onClick={handleGoogleSignIn}>
                    Switch Google Account
                  </Button>
                </div>
              </Card>
            ) : dataLoading ? (
              <Card padding="lg" className="flex items-center gap-3 text-zinc-300">
                <Loader2 className="w-5 h-5 animate-spin text-[#F26522]" aria-hidden="true" />
                <span className="text-sm">Loading submissions from Firestore...</span>
              </Card>
            ) : activeTab === 'registrations' ? (
              filteredRegistrations.length === 0 ? (
                <Card padding="lg" className="text-center py-12">
                  <p className="text-sm sm:text-base text-zinc-300">
                    No matching event registrations found yet.
                  </p>
                </Card>
              ) : (
                <Card padding="none" className="overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-white/10 bg-[#070709] text-xs font-medium text-zinc-400">
                          <th className="py-3.5 px-4 whitespace-nowrap">Full Name</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">Email</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">Phone</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">University</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">Semester</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">Event</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">Submitted</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-zinc-200">
                        {filteredRegistrations.map((row) => (
                          <tr key={row.id} className="hover:bg-[#F26522]/6 transition-colors">
                            <td className="py-3.5 px-4 font-medium text-white whitespace-nowrap">
                              {row.fullName}
                            </td>
                            <td className="py-3.5 px-4 text-[#FF8A4C] font-mono text-xs whitespace-nowrap">
                              {row.email}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                              {row.phone}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">{row.university}</td>
                            <td className="py-3.5 px-4 whitespace-nowrap text-zinc-300">
                              {row.semester}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">{row.eventTitle}</td>
                            <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-zinc-400 whitespace-nowrap">
                              {row.createdAt
                                ? row.createdAt.toLocaleString('en-PK', {
                                    dateStyle: 'medium',
                                    timeStyle: 'short',
                                  })
                                : 'Pending'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )
            ) : activeTab === 'collaborations' ? (
              filteredInquiries.length === 0 ? (
                <Card padding="lg" className="text-center py-12">
                  <p className="text-sm sm:text-base text-zinc-300">
                    No matching collaboration inquiries found yet.
                  </p>
                </Card>
              ) : (
                <Card padding="none" className="overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-white/10 bg-[#070709] text-xs font-medium text-zinc-400">
                          <th className="py-3.5 px-4 whitespace-nowrap">Organization</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">Contact Person</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">Email</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">Type</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">Message</th>
                          <th className="py-3.5 px-4 whitespace-nowrap">Submitted</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-zinc-200">
                        {filteredInquiries.map((row) => (
                          <tr key={row.id} className="hover:bg-[#F26522]/6 transition-colors">
                            <td className="py-3.5 px-4 font-medium text-white whitespace-nowrap">
                              {row.organizationName}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">{row.contactPerson}</td>
                            <td className="py-3.5 px-4 text-[#FF8A4C] font-mono text-xs whitespace-nowrap">
                              {row.email}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap text-orange-200">
                              {row.collaborationType}
                            </td>
                            <td className="py-3.5 px-4 max-w-xs truncate text-zinc-300" title={row.message}>
                              {row.message}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-zinc-400 whitespace-nowrap">
                              {row.createdAt
                                ? row.createdAt.toLocaleString('en-PK', {
                                    dateStyle: 'medium',
                                    timeStyle: 'short',
                                  })
                                : 'Pending'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )
            ) : filteredContacts.length === 0 ? (
              <Card padding="lg" className="text-center py-12">
                <p className="text-sm sm:text-base text-zinc-300">
                  No matching contact messages found yet.
                </p>
              </Card>
            ) : (
              <Card padding="none" className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-white/10 bg-[#070709] text-xs font-medium text-zinc-400">
                        <th className="py-3.5 px-4 whitespace-nowrap">Name</th>
                        <th className="py-3.5 px-4 whitespace-nowrap">Email</th>
                        <th className="py-3.5 px-4 whitespace-nowrap">Subject</th>
                        <th className="py-3.5 px-4 whitespace-nowrap">Message</th>
                        <th className="py-3.5 px-4 whitespace-nowrap">Submitted</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-zinc-200">
                      {filteredContacts.map((row) => (
                        <tr key={row.id} className="hover:bg-[#F26522]/6 transition-colors">
                          <td className="py-3.5 px-4 font-medium text-white whitespace-nowrap">
                            {row.name}
                          </td>
                          <td className="py-3.5 px-4 text-[#FF8A4C] font-mono text-xs whitespace-nowrap">
                            {row.email}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">{row.subject}</td>
                          <td className="py-3.5 px-4 max-w-xs truncate text-zinc-300" title={row.message}>
                            {row.message}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-zinc-400 whitespace-nowrap">
                            {row.createdAt
                              ? row.createdAt.toLocaleString('en-PK', {
                                  dateStyle: 'medium',
                                  timeStyle: 'short',
                                })
                              : 'Pending'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </div>
        )}
      </Container>
    </section>
  );
};
