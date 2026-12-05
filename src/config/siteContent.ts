/**
 * ============================================================================
 * SHIELDSPARK CENTRAL SITE CONTENT CONFIGURATION
 * ============================================================================
 * Edit this single file to update community branding, official email,
 * social links, navigation items, team members, events, and FAQs.
 */

export interface NavItem {
  label: string;
  to: string;
}

export interface SocialLinkConfig {
  id: 'linkedin' | 'instagram' | 'whatsapp' | 'email';
  label: string;
  href: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photoUrl: string | null;
  initials: string;
  responsibilities: string;
  skills: string[];
  linkedinUrl: string;
}

export type EventCategory = 'Webinar' | 'Workshop' | 'CTF';
export type EventStatus = 'upcoming' | 'past';

export interface EventSpeaker {
  name: string;
  role: string;
}

export interface CommunityEvent {
  id: string;
  status: EventStatus;
  title: string;
  category: EventCategory;
  summary: string;
  description: string;
  date: string;
  dateTime: string;
  location: string;
  platform: string;
  speaker?: EventSpeaker;
  /** ISO-8601 timestamp with timezone offset; registration closes automatically afterward. */
  registrationDeadline: string;
  registrationDeadlineLabel: string;
  bannerSubtitle: string;
  bannerTheme: 'blue' | 'cyan' | 'indigo';
  bannerImageUrl?: string;
  featured: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/* ----------------------------------------------------------------------------
 * 1. BRANDING & OFFICIAL CONTACT DETAILS
 * --------------------------------------------------------------------------*/
export const SITE_CONFIG = {
  name: 'ShieldSpark',
  tagline: 'Learn | Build | Secure | Innovate',
  regionLabel: 'Pakistan · Nationwide Student Network',
  // Official ShieldSpark email for student queries, community links, updates, and event confirmations
  officialEmail: 'shieldspark.cia@gmail.com',
  domain: 'shieldspark.pk',
  defaultTitle: 'ShieldSpark — Pakistan Cybersecurity Student Community',
  defaultDescription:
    'Join ShieldSpark, a student-led cybersecurity community in Pakistan. Learn practical security, attend workshops and CTFs, and build resilient defense skills.',
  ogImagePath: '/src/assets/images/og_shieldspark_1796396553657.jpg',
} as const;

export const TAGLINE = SITE_CONFIG.tagline;

/* ----------------------------------------------------------------------------
 * 2. TOP NAVIGATION ROUTES
 * --------------------------------------------------------------------------*/
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Team', to: '/team' },
  { label: 'Events', to: '/events' },
  { label: 'Collaborations', to: '/collaborations' },
  { label: 'Contact Us', to: '/contact' },
];

/* ----------------------------------------------------------------------------
 * 3. SOCIAL & COMMUNITY CHANNELS
 * --------------------------------------------------------------------------*/
export const COMMUNITY_SOCIAL_LINKS = {
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/shieldspark/',
  },
  instagram: {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/shield.spark',
  },
  whatsapp: {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://chat.whatsapp.com/JSIP93hcSiFCmsAlnTGxa5',
  },
  email: {
    id: 'email',
    label: 'Email',
    href: `mailto:${SITE_CONFIG.officialEmail}`,
  },
} as const satisfies Record<string, SocialLinkConfig>;

export const JOIN_COMMUNITY_CHANNELS = [
  COMMUNITY_SOCIAL_LINKS.linkedin,
  COMMUNITY_SOCIAL_LINKS.instagram,
  COMMUNITY_SOCIAL_LINKS.whatsapp,
  COMMUNITY_SOCIAL_LINKS.email,
];

/* ----------------------------------------------------------------------------
 * 4. LEADERSHIP TEAM MEMBERS
 * Replace photoUrl and linkedinUrl values with individual member profile links.
 * --------------------------------------------------------------------------*/
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'lal-hussain',
    name: 'Lal Hussain',
    role: 'Founder & President',
    photoUrl: null,
    initials: 'LH',
    responsibilities:
      'Sets ShieldSpark’s strategic direction, builds university chapter partnerships across Pakistan, and leads community governance and long-term growth.',
    skills: ['Cyber Leadership', 'Community Strategy', 'Security Architecture', 'Public Speaking'],
    linkedinUrl: 'https://www.linkedin.com/company/shieldspark/',
  },
  {
    id: 'muhammad-zubair',
    name: 'Muhammad Zubair',
    role: 'Head of Web & IT Operations',
    photoUrl: null,
    initials: 'MZ',
    responsibilities:
      'Oversees the ShieldSpark web platform, registration systems, and technical IT operations ensuring reliable digital infrastructure for community activities.',
    skills: ['Web Security', 'Full-Stack Engineering', 'Cloud Operations', 'System Hardening'],
    linkedinUrl: 'https://www.linkedin.com/company/shieldspark/',
  },
  {
    id: 'muhammad-shahid',
    name: 'Muhammad Shahid',
    role: 'Head of Media & Brand Strategy',
    photoUrl: null,
    initials: 'MS',
    responsibilities:
      'Leads ShieldSpark’s visual identity, social media storytelling across LinkedIn and Instagram, and campaign design for workshops and student initiatives.',
    skills: ['Brand Strategy', 'Visual Design', 'Digital Outreach', 'Technical Storytelling'],
    linkedinUrl: 'https://www.linkedin.com/company/shieldspark/',
  },
  {
    id: 'abdullah-malik',
    name: 'Abdullah Malik',
    role: 'Head of Events & Outreach',
    photoUrl: null,
    initials: 'AM',
    responsibilities:
      'Coordinates webinars, hands-on workshops, speaker sessions, and inter-university outreach to connect cybersecurity students nationwide.',
    skills: ['Event Operations', 'Campus Outreach', 'Speaker Coordination', 'Community Engagement'],
    linkedinUrl: 'https://www.linkedin.com/company/shieldspark/',
  },
  {
    id: 'tamheed-tariq',
    name: 'Tamheed Tariq',
    role: 'Head of Labs & CTFs',
    photoUrl: null,
    initials: 'TT',
    responsibilities:
      'Designs practical cybersecurity lab exercises, curates Capture The Flag challenges, and mentors student teams in hands-on offensive and defensive tracks.',
    skills: ['CTF Design', 'Penetration Testing', 'Blue Team Labs', 'Linux & Networking'],
    linkedinUrl: 'https://www.linkedin.com/company/shieldspark/',
  },
];

/* ----------------------------------------------------------------------------
 * 5. EVENTS CATALOG (3 Sample Upcoming Events & Empty Past Events)
 * Add past events with status: 'past' after events conclude.
 * --------------------------------------------------------------------------*/
export const EVENTS_DATA: CommunityEvent[] = [
  {
    id: 'web-security-fundamentals',
    status: 'upcoming',
    title: 'Web Security & OWASP Foundations',
    category: 'Workshop',
    summary:
      'Hands-on walkthrough of common web vulnerabilities, request inspection, and defensive coding practices for student builders.',
    description:
      'A guided practical workshop covering HTTP request analysis, broken access control, injection patterns, and how student developers can secure modern web applications from day one.',
    date: 'Dec 18, 2026',
    dateTime: 'December 18, 2026 · 7:00 PM PKT',
    location: 'Online · Pakistan',
    platform: 'Google Meet & Guided Lab Environment',
    speaker: {
      name: 'Muhammad Zubair',
      role: 'Head of Web & IT Operations, ShieldSpark',
    },
    registrationDeadline: '2026-12-16T23:59:00+05:00',
    registrationDeadlineLabel: 'December 16, 2026 · 11:59 PM PKT',
    bannerSubtitle: 'Application Security Lab',
    bannerTheme: 'cyan',
    featured: true,
  },
  {
    id: 'cyber-career-roadmap-pk',
    status: 'upcoming',
    title: 'Breaking Into Cybersecurity in Pakistan',
    category: 'Webinar',
    summary:
      'Interactive panel on core technical tracks, lab practice routines, and building a verifiable portfolio as an undergraduate.',
    description:
      'An open student briefing exploring defensive operations, penetration testing, cloud security, and practical steps Pakistani university students can take to build real technical depth.',
    date: 'Dec 22, 2026',
    dateTime: 'December 22, 2026 · 8:00 PM PKT',
    location: 'Live Virtual Session',
    platform: 'Zoom Webinar',
    speaker: {
      name: 'Lal Hussain',
      role: 'Founder & President, ShieldSpark',
    },
    registrationDeadline: '2026-12-21T23:59:00+05:00',
    registrationDeadlineLabel: 'December 21, 2026 · 11:59 PM PKT',
    bannerSubtitle: 'Student Career & Track Briefing',
    bannerTheme: 'blue',
    featured: true,
  },
  {
    id: 'shieldspark-intro-ctf',
    status: 'upcoming',
    title: 'ShieldSpark Starter Capture The Flag',
    category: 'CTF',
    summary:
      'Beginner-friendly challenges covering web exploitation, Linux fundamentals, OSINT, and cryptography for university teams.',
    description:
      'An introductory Capture The Flag competition built for Pakistani students. Solve progressive security challenges solo or with campus teammates. Competition takes place on an external CTF platform while registration is handled here.',
    date: 'Dec 27, 2026',
    dateTime: 'December 27, 2026 · 2:00 PM – 8:00 PM PKT',
    location: 'External CTF Platform',
    platform: 'External CTF Platform (Access sent after registration)',
    registrationDeadline: '2026-12-25T23:59:00+05:00',
    registrationDeadlineLabel: 'December 25, 2026 · 11:59 PM PKT',
    bannerSubtitle: 'Jeopardy-Style Student Competition',
    bannerTheme: 'indigo',
    featured: true,
  },
];

export const UPCOMING_EVENTS = EVENTS_DATA.filter((event) => event.status === 'upcoming');
export const PAST_EVENTS = EVENTS_DATA.filter((event) => event.status === 'past');
export const FEATURED_UPCOMING_EVENTS = UPCOMING_EVENTS.filter((event) => event.featured).slice(
  0,
  3,
);

/* ----------------------------------------------------------------------------
 * 6. CONTACT PAGE FAQS
 * --------------------------------------------------------------------------*/
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-can-join',
    question: 'Who can join?',
    answer:
      'University and college students across Pakistan who are interested in cybersecurity, computer science, networking, or software security are welcome to join ShieldSpark—from complete beginners to student society leads.',
  },
  {
    id: 'is-it-free',
    question: 'Is it free?',
    answer:
      'Yes. Joining ShieldSpark and participating in our community webinars, introductory workshops, and student CTF competitions is free for students.',
  },
  {
    id: 'prior-experience',
    question: 'Do I need prior experience?',
    answer:
      'No prior cybersecurity experience is required. Many of our workshops and starter CTF tracks are specifically structured to help beginners build fundamentals step by step alongside peers.',
  },
];
