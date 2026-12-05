import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteContent';
import { Button, Card, Container, ScrollReveal, SectionHeading } from '../components/ui';

const PRIVACY_SECTIONS = [
  {
    number: '01. Information We Collect',
    title: 'Data provided directly through forms',
    body: 'When you register for a ShieldSpark event, submit a collaboration proposal, or send a message through our Contact Us form, we collect only the details you enter—such as your full name, email address, phone number, university, semester, organization name, and inquiry message.',
  },
  {
    number: '02. How Submitted Data Is Used',
    title: 'Event coordination and community communication',
    body: 'Submitted information is used solely to manage event attendance, send session or external CTF platform access instructions, prevent duplicate registrations per event, and reply to collaboration or general inquiries.',
  },
  {
    number: '03. Storage & Access Controls',
    title: 'Protected Firebase Firestore storage',
    body: 'Form submissions are stored in Firebase Firestore behind strict access rules. Public visitors cannot list or read other participants’ contact details. Duplicate registration checks rely on a one-way cryptographic hash (SHA-256) lock without exposing email addresses. Only verified ShieldSpark administrators can view or export submissions.',
  },
  {
    number: '04. Data Sharing & Retention',
    title: 'No third-party selling or advertising',
    body: 'ShieldSpark does not sell, rent, or trade participant or partner data with third parties or advertisers. Records are retained only as long as needed for community events and student program administration.',
  },
  {
    number: '05. Your Rights & Removal Requests',
    title: 'Updating or deleting your records',
    body: `You may request access to, correction of, or deletion of your submitted information at any time by emailing ${SITE_CONFIG.officialEmail}.`,
  },
];

export const PrivacyNoticePage: React.FC = () => {
  return (
    <section className="flex-1 py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeading
            as="h1"
            eyebrow="Privacy Notice"
            title="How ShieldSpark handles your submitted data"
            description="Transparency around the information collected through our event registrations, collaboration inquiries, and contact forms."
          />
          <Button to="/contact" variant="secondary" size="sm" className="self-start sm:self-auto">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Contact Us
          </Button>
        </div>

        <ScrollReveal>
          <Card padding="lg" className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              ShieldSpark respects student privacy. We collect only the minimum information required
              to organize workshops, webinars, CTFs, and community partnerships across Pakistan.
            </p>
          </Card>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRIVACY_SECTIONS.map((section, index) => (
            <ScrollReveal key={section.number} delay={index * 0.05}>
              <Card padding="lg" className="h-full flex flex-col gap-2.5">
                <span className="text-xs font-mono font-medium text-[#F26522]">
                  {section.number}
                </span>
                <h2 className="font-display text-lg font-semibold text-white">
                  {section.title}
                </h2>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {section.body}
                </p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
