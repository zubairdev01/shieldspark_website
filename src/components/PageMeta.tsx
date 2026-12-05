import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteContent';

interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'ShieldSpark — Pakistan Cybersecurity Student Community',
    description:
      'Join ShieldSpark, a student-led cybersecurity community in Pakistan. Learn practical security, attend workshops and CTFs, and build resilient defense skills.',
  },
  '/about': {
    title: 'About Us — ShieldSpark Pakistan Cybersecurity Community',
    description:
      'Discover ShieldSpark’s story, vision, mission, core values, and the meaning behind our shield-and-lightning emblem for Pakistani students.',
  },
  '/team': {
    title: 'Our Team — ShieldSpark Student Leadership Pakistan',
    description:
      'Meet the student leads driving ShieldSpark’s community chapters, media outreach, technical labs, and cybersecurity events across Pakistan.',
  },
  '/events': {
    title: 'Events & CTFs — ShieldSpark Workshops & Webinars',
    description:
      'Register for upcoming ShieldSpark cybersecurity webinars, hands-on workshops, and student Capture The Flag competitions in Pakistan.',
  },
  '/collaborations': {
    title: 'Collaborations — Partner with ShieldSpark Pakistan',
    description:
      'Collaborate with ShieldSpark on joint cybersecurity webinars, hands-on campus workshops, speaker sessions, and student CTF partnerships.',
  },
  '/contact': {
    title: 'Contact Us — ShieldSpark Support, FAQ & Ethics Policy',
    description:
      'Reach ShieldSpark via official email or social channels, review frequently asked questions, and read our Ethical Hacking and Legal Use Policy.',
  },
  '/privacy': {
    title: 'Privacy Notice — ShieldSpark Data Protection Policy',
    description:
      'Learn how ShieldSpark collects, protects, and uses registration and inquiry details submitted across our community website.',
  },
  '/admin': {
    title: 'Admin Portal — ShieldSpark Organizers Dashboard',
    description:
      'Protected organizer portal for reviewing ShieldSpark event registrations, collaboration inquiries, and contact submissions.',
  },
};

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function PageMeta(): null {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? {
      title: 'Page Not Found — ShieldSpark Pakistan',
      description: SITE_CONFIG.defaultDescription,
    };

    const currentUrl = `${window.location.origin}${window.location.pathname}`;
    const absoluteOgImage = `${window.location.origin}${SITE_CONFIG.ogImagePath}`;

    document.title = meta.title;
    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:url', currentUrl);
    upsertMetaTag('property', 'og:image', absoluteOgImage);
    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);
    upsertMetaTag('name', 'twitter:image', absoluteOgImage);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);
  }, [pathname]);

  return null;
}
