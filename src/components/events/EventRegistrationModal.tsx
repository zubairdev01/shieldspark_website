import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, Loader2, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteContent';
import type { CommunityEvent } from '../../data/events';
import {
  SEMESTER_OPTIONS,
  registerForEvent,
  validateRegistrationInput,
} from '../../lib/registrations';
import { Button } from '../ui';

export interface EventRegistrationModalProps {
  event: CommunityEvent | null;
  onClose: () => void;
  onRegistered: (eventId: string) => void;
}

export const EventRegistrationModal: React.FC<EventRegistrationModalProps> = ({
  event,
  onClose,
  onRegistered,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [university, setUniversity] = useState('');
  const [semester, setSemester] = useState<string>('');
  const [ethicalConductAgreed, setEthicalConductAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fullNameInputRef = React.useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!event) return;
    setFullName('');
    setEmail('');
    setPhone('');
    setUniversity('');
    setSemester('');
    setEthicalConductAgreed(false);
    setError(null);
    setIsSubmitting(false);
    setSubmitted(false);
    const frameId = requestAnimationFrame(() => {
      fullNameInputRef.current?.focus();
    });
    return () => cancelAnimationFrame(frameId);
  }, [event]);

  useEffect(() => {
    if (!event) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, isSubmitting, onClose]);

  if (!event) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const payload = {
      eventId: event.id,
      eventTitle: event.title,
      fullName,
      email,
      phone,
      university,
      semester,
      ethicalConductAgreed,
    };

    const validationError = validateRegistrationInput(payload);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const result = await registerForEvent(payload);
      if (result.status === 'duplicate') {
        setError(result.message);
        setIsSubmitting(false);
        return;
      }

      setSubmitted(true);
      onRegistered(event.id);
    } catch (err) {
      setError(
        err instanceof Error && !err.message.startsWith('{')
          ? err.message
          : 'Unable to save registration right now. Please verify your details and try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-registration-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
      onClick={() => {
        if (!isSubmitting) onClose();
      }}
    >
      <div
        className="w-full max-w-xl my-8 rounded-xl bg-[#0D0D10] border border-[#F26522]/30 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[#F26522]">
              {event.category} Registration
            </span>
            <h2
              id="event-registration-title"
              className="font-display text-xl font-bold text-white"
            >
              {event.title}
            </h2>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            aria-label="Close registration modal"
            className="w-10 h-10 rounded-lg border border-white/15 bg-[#070709] text-zinc-300 hover:text-[#FF8A4C] hover:border-[#F26522]/50 inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 flex flex-col gap-5">
            <div className="flex items-start gap-3 text-emerald-300">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1.5">
                <p className="font-display font-semibold text-base text-white">
                  Registration confirmed
                </p>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Thank you, <span className="text-white font-medium">{fullName.trim()}</span>.
                  Your registration for <span className="text-white font-medium">{event.title}</span>{' '}
                  has been saved. Event confirmation and session details for{' '}
                  <span className="text-white font-medium">{event.platform}</span> will be sent
                  from <span className="text-[#FF8A4C]">{SITE_CONFIG.officialEmail}</span> to{' '}
                  <span className="text-[#FF8A4C]">{email.trim().toLowerCase()}</span>.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="primary" size="md" onClick={onClose}>
                Done
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-5 flex flex-col gap-4">
            {event.category === 'CTF' && (
              <div className="pb-3 border-b border-white/10 flex items-start gap-2.5 text-xs text-zinc-200 leading-relaxed">
                <Info className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  CTF competitions happen on external platforms while registration is handled here.
                  Platform access details will be shared after registration closes.
                </span>
              </div>
            )}

            {/* Auto-filled Event Field */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-event" className="text-xs font-medium text-zinc-300">
                Event
              </label>
              <input
                id="reg-event"
                type="text"
                value={`${event.title} (${event.category})`}
                readOnly
                aria-readonly="true"
                className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/10 text-sm text-[#FF8A4C] font-medium cursor-default focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-full-name" className="text-xs font-medium text-zinc-300">
                  Full Name
                </label>
                <input
                  ref={fullNameInputRef}
                  id="reg-full-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Zainab Fatima"
                  maxLength={100}
                  required
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-email" className="text-xs font-medium text-zinc-300">
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu.pk"
                  maxLength={150}
                  required
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-phone" className="text-xs font-medium text-zinc-300">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 1234567"
                  maxLength={25}
                  required
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-semester" className="text-xs font-medium text-zinc-300">
                  Semester
                </label>
                <select
                  id="reg-semester"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  required
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                >
                  <option value="" disabled className="bg-[#0D0D10] text-zinc-400">
                    Select semester
                  </option>
                  {SEMESTER_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#0D0D10] text-zinc-100">
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-university" className="text-xs font-medium text-zinc-300">
                University / Institution
              </label>
              <input
                id="reg-university"
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                placeholder="e.g. NUST, FAST-NUCES, UET, COMSATS"
                maxLength={120}
                required
                className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
              />
            </div>

            {/* Ethical Conduct Agreement Checkbox */}
            <label
              htmlFor="reg-ethical-conduct"
              className="pt-2 flex items-start gap-3 text-xs sm:text-sm text-zinc-300 leading-relaxed cursor-pointer select-none"
            >
              <input
                id="reg-ethical-conduct"
                type="checkbox"
                checked={ethicalConductAgreed}
                onChange={(e) => setEthicalConductAgreed(e.target.checked)}
                required
                className="mt-1 h-4 w-4 rounded border-white/25 bg-[#070709] accent-[#F26522] text-[#F26522] focus:ring-[#F26522] focus:ring-offset-[#0D0D10] shrink-0 cursor-pointer"
              />
              <span>
                I agree to abide by the ShieldSpark Ethical Conduct Policy and will apply all
                techniques covered in this session strictly for educational, authorized, and
                defensive purposes.
              </span>
            </label>

            {error && (
              <p role="alert" className="text-xs sm:text-sm text-rose-300 pt-1">
                {error}
              </p>
            )}

            <div className="pt-3 flex items-center justify-end gap-3 border-t border-white/10">
              <Button variant="ghost" size="md" onClick={onClose} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Submitting...
                  </>
                ) : (
                  'Confirm Registration'
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
