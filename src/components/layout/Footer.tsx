import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, TAGLINE } from '../../config/navigation';
import { COMMUNITY_SOCIAL_LINKS } from '../../config/social';
import { Container, ShieldSparkLogo } from '../ui';

const SOCIAL_LINKS = [
  {
    name: COMMUNITY_SOCIAL_LINKS.linkedin.label,
    href: COMMUNITY_SOCIAL_LINKS.linkedin.href,
    icon: Linkedin,
  },
  {
    name: COMMUNITY_SOCIAL_LINKS.instagram.label,
    href: COMMUNITY_SOCIAL_LINKS.instagram.href,
    icon: Instagram,
  },
  {
    name: COMMUNITY_SOCIAL_LINKS.whatsapp.label,
    href: COMMUNITY_SOCIAL_LINKS.whatsapp.href,
    icon: MessageCircle,
  },
  {
    name: COMMUNITY_SOCIAL_LINKS.email.label,
    href: COMMUNITY_SOCIAL_LINKS.email.href,
    icon: Mail,
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-black">
      <Container className="py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand & Mission */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link
              to="/"
              className="inline-flex items-center self-start rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
              aria-label="ShieldSpark Home"
            >
              <ShieldSparkLogo size="md" variant="full" />
            </Link>
            <p className="text-sm font-medium text-[#FF8A4C] tracking-wide">
              {TAGLINE}
            </p>
            <p className="text-sm leading-relaxed text-zinc-400 max-w-sm">
              A student-led cybersecurity community in Pakistan dedicated to hands-on security
              learning, practical engineering, and collaborative defense.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Quick Links
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-zinc-400 hover:text-[#FF8A4C] transition-colors duration-150 inline-flex items-center py-1 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Connect
            </h2>
            <p className="text-sm text-zinc-400">
              Follow community updates, workshops, and CTF announcements.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                const isExternal = social.href.startsWith('http');
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={social.name}
                    title={social.name}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0D0D10] border border-white/12 text-zinc-300 hover:text-[#FF8A4C] hover:border-[#F26522]/55 hover:-translate-y-0.5 transition-[transform,color,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} ShieldSpark Pakistan. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/privacy"
              className="text-zinc-300 hover:text-[#FF8A4C] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-sm"
            >
              Privacy Notice
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/admin"
              className="text-zinc-300 hover:text-[#FF8A4C] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-sm"
            >
              Admin Portal
            </Link>
            <span aria-hidden="true">·</span>
            <p className="text-zinc-300">{TAGLINE}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
};
