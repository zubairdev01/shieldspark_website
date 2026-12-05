import React from 'react';
import {
  ArrowRight,
  Flag,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Terminal,
  Video,
  Wrench,
} from 'lucide-react';
import { SITE_CONFIG, TAGLINE } from '../config/siteContent';
import { JOIN_COMMUNITY_CHANNELS } from '../config/social';
import { FEATURED_UPCOMING_EVENTS } from '../data/events';
import {
  AnimatedCounter,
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
  ShieldSparkLogo,
} from '../components/ui';

const WHAT_WE_DO = [
  {
    title: 'Webinars',
    icon: Video,
    description:
      'Live technical talks and career briefings with practitioners covering threat defense, cloud security, and foundational concepts.',
  },
  {
    title: 'Workshops',
    icon: Terminal,
    description:
      'Guided hands-on sessions where students practice packet analysis, web testing, Linux hardening, and secure coding.',
  },
  {
    title: 'CTFs',
    icon: Flag,
    description:
      'Capture The Flag competitions designed for university learners to test problem-solving across cryptography, forensics, and web.',
  },
  {
    title: 'Practical Activities',
    icon: Wrench,
    description:
      'Collaborative lab challenges, blue-team defense drills, and student-led security tool building.',
  },
];

const ACHIEVEMENTS: Array<{ label: string; target: number | null; detail: string }> = [
  {
    label: 'Student Members',
    target: null,
    detail: 'Growing across campuses in Pakistan',
  },
  {
    label: 'Sessions & Workshops',
    target: null,
    detail: 'Hands-on training tracks launching soon',
  },
  {
    label: 'CTF Challenges Solved',
    target: null,
    detail: 'Practice arenas in preparation',
  },
  {
    label: 'University Chapters',
    target: null,
    detail: 'Campus outreach underway',
  },
];

const COMMUNITY_CHANNELS = JOIN_COMMUNITY_CHANNELS.map((channel) => {
  const iconMap = {
    linkedin: Linkedin,
    instagram: Instagram,
    whatsapp: MessageCircle,
    email: Mail,
  };
  return {
    ...channel,
    name: channel.label,
    icon: iconMap[channel.id],
    variant: channel.id === 'linkedin' ? ('primary' as const) : ('secondary' as const),
  };
});

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative py-16 sm:py-24 lg:py-28 border-b border-white/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-8 flex flex-col items-start gap-5">
              <span className="text-sm font-medium tracking-wide text-[#F26522]">
                Cybersecurity Student Community · Pakistan
              </span>

              <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.75rem)] leading-[1.06] font-bold tracking-tight text-white text-balance">
                ShieldSpark
              </h1>

              <p className="font-display text-lg sm:text-xl font-medium tracking-wide text-[#FF8A4C]">
                {TAGLINE}
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-2xl">
                A student-driven cybersecurity community in Pakistan helping learners build
                practical defense skills, collaborate on technical projects, and prepare for
                real-world security challenges.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button href="#join-community" variant="primary" size="lg">
                  Join Community
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button to="/events" variant="secondary" size="lg">
                  View Events
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <Card padding="lg" className="w-full max-w-sm flex flex-col items-center text-center gap-5">
                <div className="w-full py-5 px-6 rounded-2xl bg-black border border-[#F26522]/25 flex items-center justify-center shadow-[0_0_28px_-10px_rgba(242,101,34,0.35)]">
                  <ShieldSparkLogo size="hero" variant="full" />
                </div>
                <span className="text-xs font-mono text-[#FF8A4C]">
                  {TAGLINE}
                </span>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Connecting curious minds across Pakistani universities through structured practice
                  and peer mentorship.
                </p>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Who We Are */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container>
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <SectionHeading
                  eyebrow="Who We Are"
                  title="A student-led security network across Pakistan"
                  description="ShieldSpark was founded to bridge the gap between university classrooms and hands-on cybersecurity practice."
                />
                <p className="text-base leading-relaxed text-zinc-300/90 max-w-2xl">
                  Across Pakistan, thousands of computing and engineering students want to break
                  into cybersecurity but lack structured peer environments. ShieldSpark brings
                  students together to learn defensive fundamentals, practice ethical offensive
                  concepts, and build meaningful security habits as a team.
                </p>
              </div>

              <div className="lg:col-span-5">
                <Card padding="lg" className="flex flex-col gap-5">
                  <CardHeader>
                    <CardTitle>Our Community Focus</CardTitle>
                    <CardDescription>
                      Guided by four core principles in every session we run.
                    </CardDescription>
                  </CardHeader>
                  <ul className="flex flex-col gap-3.5 text-sm text-zinc-300">
                    <li className="flex items-baseline justify-between gap-4 pb-3 border-b border-white/10">
                      <span className="font-display font-semibold text-[#FF8A4C]">01. Learn</span>
                      <span className="text-zinc-400 text-right">Core security foundations</span>
                    </li>
                    <li className="flex items-baseline justify-between gap-4 pb-3 border-b border-white/10">
                      <span className="font-display font-semibold text-[#FF8A4C]">02. Build</span>
                      <span className="text-zinc-400 text-right">Tools & practical labs</span>
                    </li>
                    <li className="flex items-baseline justify-between gap-4 pb-3 border-b border-white/10">
                      <span className="font-display font-semibold text-[#FF8A4C]">03. Secure</span>
                      <span className="text-zinc-400 text-right">Defensive readiness</span>
                    </li>
                    <li className="flex items-baseline justify-between gap-4">
                      <span className="font-display font-semibold text-[#FF8A4C]">04. Innovate</span>
                      <span className="text-zinc-400 text-right">Student-led research</span>
                    </li>
                  </ul>
                </Card>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* 3. What We Do */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-10">
          <ScrollReveal>
            <SectionHeading
              eyebrow="What We Do"
              title="Practical formats built for student growth"
              description="Every ShieldSpark program focuses on active participation rather than passive slides."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHAT_WE_DO.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={index * 0.07}>
                  <Card interactive padding="md" className="h-full flex flex-col">
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#F26522]/30 flex items-center justify-center text-[#F26522] mb-2">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <CardDescription>{item.description}</CardDescription>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. Upcoming Events (3 featured cards from shared events data) */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-10">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Upcoming Events"
                title="Featured community sessions"
                description="Explore our upcoming webinars, hands-on workshops, and student CTF events."
              />
              <Button to="/events" variant="secondary" size="sm" className="self-start sm:self-auto">
                View Events
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_UPCOMING_EVENTS.map((event, index) => (
              <ScrollReveal key={event.id} delay={index * 0.08}>
                <Card interactive padding="md" className="h-full flex flex-col justify-between">
                  <div>
                    <CardHeader>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#F26522] font-medium">
                        <span>{event.category}</span>
                        <span aria-hidden="true" className="text-zinc-500">·</span>
                        <span className="text-zinc-300">{event.date}</span>
                        <span aria-hidden="true" className="text-zinc-500">·</span>
                        <span className="text-zinc-300">{event.location}</span>
                      </div>
                      <CardTitle className="mt-1.5">{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{event.summary}</CardDescription>
                    </CardContent>
                  </div>

                  <CardFooter>
                    <Button to="/events" variant="ghost" size="sm" className="-ml-2 text-[#FF8A4C]">
                      Event details
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </CardFooter>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Our Achievements (Animated counters, shown as "Coming soon" until real numbers exist) */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <Container className="flex flex-col gap-10">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Our Achievements"
              title="Milestones in the making"
              description="Verified community metrics will appear here as ShieldSpark rolls out its inaugural cohort and events."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACHIEVEMENTS.map((metric, index) => (
              <ScrollReveal key={metric.label} delay={index * 0.07}>
                <Card padding="md" className="h-full flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-zinc-300">
                      {metric.label}
                    </span>
                    <div className="font-display text-2xl sm:text-3xl font-bold text-[#F26522]">
                      <AnimatedCounter target={metric.target} placeholderLabel="Coming soon" />
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {metric.detail}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Join Our Community & 7. Contact Info */}
      <section id="join-community" className="py-16 sm:py-20 scroll-mt-20">
        <Container>
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Join Our Community */}
              <Card padding="lg" className="lg:col-span-7 flex flex-col justify-between gap-8">
                <div className="flex flex-col gap-4">
                  <SectionHeading
                    eyebrow="Join Our Community"
                    title="Connect with ShieldSpark"
                    description="Follow our official channels to stay updated on upcoming workshops, CTF announcements, and student discussions."
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  {COMMUNITY_CHANNELS.map((channel) => {
                    const Icon = channel.icon;
                    const isExternal = channel.href.startsWith('http');
                    return (
                      <Button
                        key={channel.name}
                        href={channel.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        variant={channel.variant}
                        size="md"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                        {channel.name}
                      </Button>
                    );
                  })}
                </div>
              </Card>

              {/* Contact Info */}
              <Card padding="lg" className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <SectionHeading
                    eyebrow="Contact Info"
                    title="Reach out directly"
                    as="h3"
                  />
                  <ul className="flex flex-col gap-3.5 text-sm text-zinc-300 pt-1">
                    <li className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#F26522] shrink-0" aria-hidden="true" />
                      <a
                        href={`mailto:${SITE_CONFIG.officialEmail}`}
                        className="hover:text-[#FF8A4C] transition-colors duration-150"
                      >
                        {SITE_CONFIG.officialEmail}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#F26522] shrink-0" aria-hidden="true" />
                      <span>{SITE_CONFIG.regionLabel}</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-[#F26522] shrink-0" aria-hidden="true" />
                      <span>{SITE_CONFIG.domain}</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <Button to="/contact" variant="secondary" size="sm">
                    Contact Us Page
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
};
