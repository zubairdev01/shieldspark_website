import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  Loader2,
  Mic,
  ShieldCheck,
  Terminal,
  Users,
  Video,
} from 'lucide-react';
import {
  COLLABORATION_CONSTRAINTS,
  COLLABORATION_TYPES,
  type CollaborationType,
  submitCollaborationInquiry,
  validateCollaborationInput,
} from '../lib/collaborations';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Container,
  ScrollReveal,
  SectionHeading,
} from '../components/ui';

const WHY_COLLABORATE = [
  {
    number: '01. Campus Reach',
    title: 'Connect with motivated students',
    icon: Users,
    description:
      'Engage university computing and engineering students across Pakistan who are actively building skills in defensive and offensive security.',
  },
  {
    number: '02. Practical Format',
    title: 'Focus on hands-on learning',
    icon: Terminal,
    description:
      'Our sessions emphasize live demonstrations, real technical walkthroughs, and collaborative exercises rather than surface-level talks.',
  },
  {
    number: '03. Ethical Standards',
    title: 'Strengthen Pakistan’s talent pipeline',
    icon: ShieldCheck,
    description:
      'Partnering with ShieldSpark supports responsible security literacy, peer mentorship, and early career readiness for emerging practitioners.',
  },
];

const COLLABORATION_OPPORTUNITIES: Array<{
  type: CollaborationType;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}> = [
  {
    type: 'Joint Webinar',
    title: 'Joint Webinars',
    icon: Video,
    description:
      'Co-host live online technical briefings, career guidance panels, or threat-landscape discussions for student audiences nationwide.',
  },
  {
    type: 'Workshop',
    title: 'Workshops',
    icon: Terminal,
    description:
      'Deliver practical hands-on training covering web security, Linux hardening, cloud defense, or secure software engineering.',
  },
  {
    type: 'Event Partnership',
    title: 'Event Partnerships',
    icon: Handshake,
    description:
      'Collaborate with us on student CTF competitions, university security days, hackathons, and community outreach initiatives.',
  },
  {
    type: 'Speaker Session',
    title: 'Speaker Sessions',
    icon: Mic,
    description:
      'Share industry lessons, security research, or specialized technical journeys directly with Pakistani student builders and learners.',
  },
];

export const CollaborationsPage: React.FC = () => {
  const [organizationName, setOrganizationName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [collaborationType, setCollaborationType] = useState<CollaborationType | ''>('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrg, setSubmittedOrg] = useState<string | null>(null);

  const handleSelectOpportunity = (type: CollaborationType) => {
    setCollaborationType(type);
    setSubmittedOrg(null);
    const formEl = document.getElementById('collaboration-inquiry');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const payload = {
      organizationName,
      contactPerson,
      email,
      collaborationType,
      message,
    };

    const validationError = validateCollaborationInput(payload);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await submitCollaborationInquiry(payload);
      setSubmittedOrg(organizationName.trim());
      setOrganizationName('');
      setContactPerson('');
      setEmail('');
      setCollaborationType('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error && !err.message.startsWith('{')
          ? err.message
          : 'Unable to submit your inquiry right now. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* 1. Why Collaborate with ShieldSpark */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              as="h1"
              eyebrow="Collaborations"
              title="Why collaborate with ShieldSpark"
              description="We partner with university societies, technical communities, mentors, and organizations to bring practical cybersecurity education to students across Pakistan."
            />
            <Button href="#collaboration-inquiry" variant="primary" size="md" className="self-start lg:self-auto">
              Submit Inquiry
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_COLLABORATE.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <ScrollReveal key={reason.number} delay={index * 0.07}>
                  <Card interactive padding="md" className="h-full flex flex-col">
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] mb-2">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono font-medium text-[#F26522]">
                        {reason.number}
                      </span>
                      <CardTitle className="mt-0.5">{reason.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <CardDescription>{reason.description}</CardDescription>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 2. Collaboration Opportunities */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-10">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Collaboration Opportunities"
              title="Ways we work together"
              description="Choose a collaboration format below to pre-fill the inquiry form and connect with our organizing team."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COLLABORATION_OPPORTUNITIES.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.type} delay={index * 0.07}>
                  <Card interactive padding="md" className="h-full flex flex-col justify-between">
                    <div>
                      <CardHeader>
                        <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] mb-2">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <CardTitle>{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription>{item.description}</CardDescription>
                      </CardContent>
                    </div>

                    <CardFooter>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSelectOpportunity(item.type)}
                        className="-ml-2 text-[#FF8A4C]"
                      >
                        Inquire
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Button>
                    </CardFooter>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. Previous Collaborations (Empty State) */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-10">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Track Record"
              title="Previous Collaborations"
              description="Completed partner workshops, joint events, and campus initiatives."
            />
          </ScrollReveal>

          <ScrollReveal>
            <Card padding="lg" className="py-14 flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522]">
                <Handshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-base sm:text-lg text-zinc-300 max-w-lg leading-relaxed">
                No previous collaborations yet. Our joint events, workshops, and community
                partnerships will be showcased here once they are completed.
              </p>
            </Card>
          </ScrollReveal>
        </Container>
      </section>

      {/* 4. Collaboration Inquiry Form */}
      <section id="collaboration-inquiry" className="py-16 sm:py-20 scroll-mt-20">
        <Container>
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 flex flex-col gap-4">
                <SectionHeading
                  eyebrow="Partner With Us"
                  title="Collaboration Inquiry"
                  description="Tell us about your university society, organization, or speaker proposal. Submissions are saved directly for our core team to review."
                />
                <p className="text-sm leading-relaxed text-zinc-400 max-w-md">
                  Whether you are planning a joint campus workshop, hosting an introductory CTF, or
                  volunteering as a technical speaker, share your details and our Events &amp;
                  Operations team will follow up via email.
                </p>
              </div>

              <div className="lg:col-span-7">
                <Card padding="lg">
                  {submittedOrg ? (
                    <div className="py-6 flex flex-col gap-5">
                      <div className="flex items-start gap-3 text-emerald-300">
                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="flex flex-col gap-1.5">
                          <h3 className="font-display font-semibold text-lg text-white">
                            Collaboration inquiry received
                          </h3>
                          <p className="text-sm text-zinc-300 leading-relaxed">
                            Thank you for reaching out on behalf of{' '}
                            <span className="text-white font-medium">{submittedOrg}</span>. Your
                            inquiry has been saved and our team will respond shortly.
                          </p>
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setSubmittedOrg(null)}
                        >
                          Submit Another Inquiry
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="collab-org-name"
                            className="text-xs font-medium text-zinc-300"
                          >
                            Organization Name
                          </label>
                          <input
                            id="collab-org-name"
                            type="text"
                            value={organizationName}
                            onChange={(e) => setOrganizationName(e.target.value)}
                            placeholder="e.g. NUST Cyber Security Club"
                            maxLength={COLLABORATION_CONSTRAINTS.organizationNameMax}
                            required
                            className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="collab-contact-person"
                            className="text-xs font-medium text-zinc-300"
                          >
                            Contact Person
                          </label>
                          <input
                            id="collab-contact-person"
                            type="text"
                            value={contactPerson}
                            onChange={(e) => setContactPerson(e.target.value)}
                            placeholder="e.g. Saad Ahmed"
                            maxLength={COLLABORATION_CONSTRAINTS.contactPersonMax}
                            required
                            className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="collab-email"
                            className="text-xs font-medium text-zinc-300"
                          >
                            Email Address
                          </label>
                          <input
                            id="collab-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="contact@organization.org"
                            maxLength={COLLABORATION_CONSTRAINTS.emailMax}
                            required
                            className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                          />
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label
                            htmlFor="collab-type"
                            className="text-xs font-medium text-zinc-300"
                          >
                            Collaboration Type
                          </label>
                          <select
                            id="collab-type"
                            value={collaborationType}
                            onChange={(e) =>
                              setCollaborationType(e.target.value as CollaborationType | '')
                            }
                            required
                            className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                          >
                            <option value="" disabled className="bg-[#0D0D10] text-zinc-400">
                              Select collaboration type
                            </option>
                            {COLLABORATION_TYPES.map((type) => (
                              <option
                                key={type}
                                value={type}
                                className="bg-[#0D0D10] text-zinc-100"
                              >
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="collab-message"
                          className="text-xs font-medium text-zinc-300"
                        >
                          Message
                        </label>
                        <textarea
                          id="collab-message"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share your proposed topic, target timeline, or event idea..."
                          maxLength={COLLABORATION_CONSTRAINTS.messageMax}
                          required
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#070709] border border-white/15 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522] resize-y min-h-[112px]"
                        />
                      </div>

                      {error && (
                        <p role="alert" className="text-xs sm:text-sm text-rose-300">
                          {error}
                        </p>
                      )}

                      <div className="pt-2 flex items-center justify-end">
                        <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              Send Collaboration Inquiry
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
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
};
