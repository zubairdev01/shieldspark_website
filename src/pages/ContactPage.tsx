import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Scale,
} from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../config/siteContent';
import { COMMUNITY_SOCIAL_LINKS, JOIN_COMMUNITY_CHANNELS } from '../config/social';
import {
  CONTACT_CONSTRAINTS,
  submitContactMessage,
  validateContactInput,
} from '../lib/contact';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Container,
  ScrollReveal,
  SectionHeading,
} from '../components/ui';

const SOCIAL_BUTTONS = JOIN_COMMUNITY_CHANNELS.map((channel) => {
  const iconMap = {
    linkedin: Linkedin,
    instagram: Instagram,
    whatsapp: MessageCircle,
    email: Mail,
  };
  return {
    ...channel,
    icon: iconMap[channel.id],
    variant: channel.id === 'linkedin' ? ('primary' as const) : ('secondary' as const),
  };
});

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const [openFaqId, setOpenFaqId] = useState<string | null>('who-can-join');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const payload = { name, email, subject, message };
    const validationError = validateContactInput(payload);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await submitContactMessage(payload);
      setSubmittedName(name.trim());
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error && !err.message.startsWith('{')
          ? err.message
          : 'Unable to send your message right now. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* 1. Direct Channels & Contact Form */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            as="h1"
            eyebrow="Contact Us"
            title="Get in touch with ShieldSpark"
            description="Have a question about joining, campus chapters, or upcoming workshops? Reach out via our official channels or send us a message below."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Official Email & Social Channels */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <Card padding="lg" className="flex flex-col gap-6">
                <CardHeader>
                  <span className="text-xs font-medium text-[#F26522]">Official Channels</span>
                  <CardTitle className="text-xl">Direct contact &amp; community links</CardTitle>
                </CardHeader>

                <CardContent className="mt-0 flex flex-col gap-4">
                  <div className="flex items-start gap-3 text-sm text-zinc-300">
                    <Mail className="w-4 h-4 text-[#F26522] shrink-0 mt-1" aria-hidden="true" />
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-zinc-400">Official Student &amp; Updates Email</span>
                      <a
                        href={COMMUNITY_SOCIAL_LINKS.email.href}
                        className="font-mono text-[#FF8A4C] hover:text-orange-200 transition-colors"
                      >
                        {SITE_CONFIG.officialEmail}
                      </a>
                      <span className="text-xs text-zinc-400 leading-relaxed">
                        Send student queries here. Community links, updates, and event confirmation
                        emails are sent from this address.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-sm text-zinc-300">
                    <MapPin className="w-4 h-4 text-[#F26522] shrink-0 mt-1" aria-hidden="true" />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs text-zinc-400">Region</span>
                      <span>{SITE_CONFIG.regionLabel}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                    <span className="text-xs font-medium text-zinc-400">
                      Connect on social channels
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      {SOCIAL_BUTTONS.map((channel) => {
                        const Icon = channel.icon;
                        const isExternal = channel.href.startsWith('http');
                        return (
                          <Button
                            key={channel.id}
                            href={channel.href}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                            variant={channel.variant}
                            size="sm"
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                            {channel.label}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Validated Contact Form */}
            <div className="lg:col-span-7">
              <Card padding="lg">
                {submittedName ? (
                  <div className="py-6 flex flex-col gap-5">
                    <div className="flex items-start gap-3 text-emerald-300">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="flex flex-col gap-1.5">
                        <h2 className="font-display font-semibold text-lg text-white">
                          Message sent
                        </h2>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                          Thank you, <span className="text-white font-medium">{submittedName}</span>.
                          Your message has been saved and our team will reply to your email address
                          soon.
                        </p>
                      </div>
                    </div>
                    <div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setSubmittedName(null)}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                    <div className="pb-2 border-b border-white/10">
                      <h2 className="font-display text-lg font-semibold text-white">
                        Send a Message
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-name" className="text-xs font-medium text-zinc-300">
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Bilal Ahmed"
                          maxLength={CONTACT_CONSTRAINTS.nameMax}
                          required
                          className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-email" className="text-xs font-medium text-zinc-300">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@university.edu.pk"
                          maxLength={CONTACT_CONSTRAINTS.emailMax}
                          required
                          className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-subject" className="text-xs font-medium text-zinc-300">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Joining ShieldSpark or Campus Chapter Inquiry"
                        maxLength={CONTACT_CONSTRAINTS.subjectMax}
                        required
                        className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-message" className="text-xs font-medium text-zinc-300">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your question or message..."
                        maxLength={CONTACT_CONSTRAINTS.messageMax}
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] resize-y min-h-[112px]"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs sm:text-sm text-rose-300">
                        {error}
                      </p>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-zinc-400">
                        Submitted details are handled according to our{' '}
                        <Link
                          to="/privacy"
                          className="text-[#FF8A4C] hover:text-orange-200 underline underline-offset-2"
                        >
                          Privacy Notice
                        </Link>
                        .
                      </p>
                      <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. FAQ Section */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-10">
          <ScrollReveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Frequently asked questions"
              description="Common questions from students looking to join ShieldSpark workshops, webinars, and CTFs."
            />
          </ScrollReveal>

          <ScrollReveal>
            <Card padding="none" className="divide-y divide-white/10 overflow-hidden">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F26522]/6 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-white">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#F26522] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="px-6 pb-5 text-sm sm:text-base leading-relaxed text-zinc-300 max-w-3xl"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </Card>
          </ScrollReveal>
        </Container>
      </section>

      {/* 3. Ethical Hacking and Legal Use Policy */}
      <section className="py-16 sm:py-20">
        <Container>
          <ScrollReveal>
            <Card padding="lg" className="flex flex-col gap-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] shrink-0">
                  <Scale className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#F26522]">Community Standard</span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Ethical Hacking and Legal Use Policy
                  </h2>
                </div>
              </div>

              <div className="flex flex-col gap-3 text-sm sm:text-base leading-relaxed text-zinc-300 max-w-4xl">
                <p>
                  ShieldSpark is strictly committed to lawful, ethical, and defensive cybersecurity
                  education. All concepts, demonstrations, and tools shared in our webinars,
                  workshops, and Capture The Flag events are provided solely for educational use in
                  authorized lab environments.
                </p>
                <p className="text-zinc-400">
                  Members must never test, scan, or access any system, network, or application
                  without explicit written authorization from the system owner, and must uphold
                  applicable Pakistani cyber laws and responsible disclosure standards at all times.
                </p>
              </div>
            </Card>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
};
