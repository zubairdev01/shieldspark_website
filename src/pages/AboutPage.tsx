import React from 'react';
import {
  Compass,
  Eye,
  Instagram,
  Linkedin,
  Lock,
  Mail,
  MessageCircle,
  Scale,
  Shield,
  Target,
  Terminal,
  Users,
  Zap,
} from 'lucide-react';
import { TAGLINE } from '../config/navigation';
import { JOIN_COMMUNITY_CHANNELS } from '../config/social';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  ScrollReveal,
  SectionHeading,
  ShieldSparkLogo,
} from '../components/ui';

const CORE_VALUES = [
  {
    title: 'Ethical Responsibility',
    icon: Scale,
    description:
      'Every technical skill we practice is grounded in legality, responsible disclosure, and respect for digital systems and privacy.',
  },
  {
    title: 'Collaborative Growth',
    icon: Users,
    description:
      'Students advance faster together. We share notes, walkthroughs, and mentorship openly across universities and skill levels.',
  },
  {
    title: 'Curious Inquiry',
    icon: Compass,
    description:
      'Security requires understanding how systems work beneath the surface, questioning assumptions, and learning continuously.',
  },
  {
    title: 'Practical Rigor',
    icon: Terminal,
    description:
      'Theory becomes lasting capability when tested in labs, capture-the-flag challenges, and real engineering exercises.',
  },
];

const LOGO_PILLARS = [
  {
    title: 'Shield — Defense',
    subtitle: 'Protection & Resilience',
    icon: Shield,
    description:
      'The outer shield represents defensive architecture, proactive hardening, and the commitment to safeguard networks, applications, and student communities against threats.',
  },
  {
    title: 'Lightning Bolt — Speed and Offensive Attack',
    subtitle: 'Agility & Ethical Testing',
    icon: Zap,
    description:
      'The lightning bolt inside the shield signifies decisive speed in incident response and the ethical offensive mindset—testing systems rigorously to find vulnerabilities before adversaries do.',
  },
  {
    title: 'CIA — Confidentiality, Integrity, Availability',
    subtitle: 'Foundational Security Triad',
    icon: Lock,
    description:
      'Every defensive strategy and offensive assessment taught in ShieldSpark serves the CIA triad: keeping sensitive data confidential, preserving system integrity, and ensuring reliable availability.',
  },
];

const OBJECTIVES = [
  {
    number: '01. Bridge Theory and Practice',
    title: 'Hands-on student readiness',
    description:
      'Supplement academic computer science coursework with guided labs, live demos, and defensive engineering exercises.',
  },
  {
    number: '02. Connect Campuses Nationwide',
    title: 'Cross-university collaboration',
    description:
      'Unite cybersecurity learners across Pakistani universities into a single peer network for shared learning and CTF teams.',
  },
  {
    number: '03. Champion Ethical Security',
    title: 'Responsible technical culture',
    description:
      'Instill strong professional ethics, responsible vulnerability handling, and defensive stewardship early in every student journey.',
  },
  {
    number: '04. Prepare Emerging Talent',
    title: 'Pathways to security careers',
    description:
      'Help students build verifiable technical portfolios, communication skills, and readiness for industry roles and security research.',
  },
];

const COMMUNITY_BUTTONS = JOIN_COMMUNITY_CHANNELS.map((channel) => {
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

export const AboutPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* 1. Page Intro & Our Story */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <SectionHeading
              as="h1"
              eyebrow="About Us"
              title="Built by students, for Pakistan's cybersecurity learners"
              description="ShieldSpark is a student-led community dedicated to making practical cybersecurity education accessible, collaborative, and grounded in real-world engineering."
            />
            <p className="text-sm font-mono text-[#FF8A4C]">{TAGLINE}</p>
          </div>

          <ScrollReveal>
            <Card padding="lg" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="text-sm font-medium text-[#F26522]">Our Story</span>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  From shared curiosity to a national student network
                </h2>
              </div>
              <div className="lg:col-span-8 flex flex-col gap-4 text-base leading-relaxed text-zinc-300">
                <p>
                  Across universities in Pakistan, motivated students often discover cybersecurity
                  on their own—navigating fragmented tutorials, isolated study groups, and limited
                  access to structured practical training. ShieldSpark emerged to turn that solo
                  effort into a connected community experience.
                </p>
                <p>
                  By bringing together undergraduates, aspiring defenders, and student organizers
                  under one shared banner, ShieldSpark creates spaces where learners can ask
                  questions openly, practice inside safe lab environments, compete in Capture The
                  Flag events, and grow alongside peers nationwide.
                </p>
              </div>
            </Card>
          </ScrollReveal>
        </Container>
      </section>

      {/* 2. Vision & Mission */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container>
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card padding="lg" className="flex flex-col gap-4">
                <CardHeader>
                  <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] mb-2">
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-[#F26522]">Direction</span>
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </CardHeader>
                <CardContent className="mt-1">
                  <CardDescription className="text-base text-zinc-300 leading-relaxed">
                    To help shape a resilient digital ecosystem in Pakistan driven by ethical,
                    capable, and community-minded cybersecurity professionals who began their
                    journey as curious students.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card padding="lg" className="flex flex-col gap-4">
                <CardHeader>
                  <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] mb-2">
                    <Target className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-[#F26522]">Purpose</span>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="mt-1">
                  <CardDescription className="text-base text-zinc-300 leading-relaxed">
                    To provide Pakistani students with accessible, hands-on cybersecurity learning
                    through webinars, technical workshops, CTF competitions, and collaborative
                    activities that build lasting defensive and engineering competence.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* 3. Core Values */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-10">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Core Values"
              title="Principles that guide our community"
              description="How we learn, collaborate, and represent student cybersecurity culture across Pakistan."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((value, index) => {
              const Icon = value.icon;
              return (
                <ScrollReveal key={value.title} delay={index * 0.06}>
                  <Card interactive padding="md" className="h-full flex flex-col">
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] mb-2">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <CardTitle>{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <CardDescription>{value.description}</CardDescription>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. Meaning of the ShieldSpark Name & 5. Logo Explanation */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-14">
          {/* Meaning of the Name */}
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <SectionHeading
                  eyebrow="Identity"
                  title="Meaning of the ShieldSpark name"
                  description="Our name captures the balance between steady protection and the energy of discovery."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <Card padding="md">
                    <CardHeader>
                      <CardTitle className="text-[#FF8A4C]">Shield</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>
                        Represents protection, resilience, and the responsibility to defend people,
                        data, and infrastructure with discipline.
                      </CardDescription>
                    </CardContent>
                  </Card>
                  <Card padding="md">
                    <CardHeader>
                      <CardTitle className="text-[#FF8A4C]">Spark</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>
                        Represents the initial curiosity that draws a student into security—and the
                        shared momentum that turns learners into builders.
                      </CardDescription>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-start lg:justify-end">
                <Card padding="lg" className="w-full max-w-sm flex flex-col items-center text-center gap-4">
                  <div className="w-full py-5 px-6 rounded-2xl bg-black border border-[#F26522]/25 flex items-center justify-center shadow-[0_0_24px_-10px_rgba(242,101,34,0.3)]">
                    <ShieldSparkLogo size="lg" variant="full" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-display text-lg font-semibold text-white">
                      Official Brand Emblem
                    </span>
                    <span className="text-xs text-zinc-400">
                      Defense · Speed &amp; Offense · CIA Triad
                    </span>
                  </div>
                </Card>
              </div>
            </div>
          </ScrollReveal>

          {/* Logo Explanation (Three Icon Cards) */}
          <div className="flex flex-col gap-8">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Logo Symbolism"
                title="What our emblem stands for"
                description="Every visual element in the ShieldSpark mark reflects a core pillar of cybersecurity practice."
              />
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LOGO_PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <ScrollReveal key={pillar.title} delay={index * 0.08}>
                    <Card interactive padding="lg" className="h-full flex flex-col">
                      <CardHeader>
                        <div className="w-11 h-11 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] mb-3">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-medium text-[#F26522]">
                          {pillar.subtitle}
                        </span>
                        <CardTitle className="mt-1">{pillar.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1">
                        <CardDescription>{pillar.description}</CardDescription>
                      </CardContent>
                    </Card>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Our Objectives */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-10">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Objectives"
              title="Focused goals for our student chapters"
              description="Clear, measurable outcomes guiding our workshops, events, and peer programs."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OBJECTIVES.map((objective, index) => (
              <ScrollReveal key={objective.number} delay={index * 0.06}>
                <Card padding="md" className="h-full flex flex-col">
                  <CardHeader>
                    <span className="text-xs font-mono font-medium text-[#F26522]">
                      {objective.number}
                    </span>
                    <CardTitle className="mt-1">{objective.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{objective.description}</CardDescription>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Become part of ShieldSpark */}
      <section className="py-16 sm:py-20">
        <Container>
          <ScrollReveal>
            <Card padding="lg" className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <SectionHeading
                  eyebrow="Get Involved"
                  title="Become part of ShieldSpark"
                  description="Whether you are taking your first steps in cybersecurity or leading a university tech society in Pakistan, join our channels to connect with peers and upcoming sessions."
                />
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                {COMMUNITY_BUTTONS.map((channel) => {
                  const Icon = channel.icon;
                  const isExternal = channel.href.startsWith('http');
                  return (
                    <Button
                      key={channel.id}
                      href={channel.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      variant={channel.variant}
                      size="md"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      {channel.label}
                    </Button>
                  );
                })}
              </div>
            </Card>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
};
