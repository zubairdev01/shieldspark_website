import React, { useState } from 'react';
import { Flag, Terminal, Video } from 'lucide-react';
import type { CommunityEvent } from '../../data/events';

const THEME_STYLES: Record<
  CommunityEvent['bannerTheme'],
  { gradient: string; glow: string; accent: string }
> = {
  cyan: {
    gradient: 'from-[#1F120C] via-[#0D0D10] to-black',
    glow: 'bg-[#F26522]/25',
    accent: 'text-[#FF8A4C] border-[#F26522]/40 bg-black/85',
  },
  blue: {
    gradient: 'from-[#1A1310] via-[#0E0D10] to-black',
    glow: 'bg-[#FF8547]/22',
    accent: 'text-[#FF9B66] border-[#FF8547]/35 bg-black/85',
  },
  indigo: {
    gradient: 'from-[#22110A] via-[#0D0D10] to-black',
    glow: 'bg-[#F26522]/22',
    accent: 'text-[#FF8A4C] border-[#F26522]/35 bg-black/85',
  },
};

const CATEGORY_ICON = {
  Webinar: Video,
  Workshop: Terminal,
  CTF: Flag,
};

export interface EventBannerProps {
  event: CommunityEvent;
}

export const EventBanner: React.FC<EventBannerProps> = ({ event }) => {
  const [imageError, setImageError] = useState(false);
  const theme = THEME_STYLES[event.bannerTheme];
  const CategoryIcon = CATEGORY_ICON[event.category];

  return (
    <div
      className={`relative h-44 w-full overflow-hidden rounded-t-xl border-b border-white/10 bg-gradient-to-br ${theme.gradient}`}
    >
      {event.bannerImageUrl && !imageError ? (
        <img
          src={event.bannerImageUrl}
          alt={`${event.title} — ${event.category} banner`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          <div aria-hidden="true" className="absolute inset-0 cyber-grid-bg opacity-80" />
          <div
            aria-hidden="true"
            className={`absolute -top-10 -right-10 w-44 h-44 rounded-full blur-3xl ${theme.glow}`}
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-12 -left-10 w-40 h-40 rounded-full bg-[#F26522]/12 blur-3xl"
          />
          <div className="relative h-full w-full p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium tracking-wide whitespace-nowrap shrink-0 ${theme.accent}`}
              >
                <CategoryIcon className="w-3.5 h-3.5" aria-hidden="true" />
                {event.category}
              </span>
              <span className="text-xs font-mono text-zinc-400 truncate">
                {event.date}
              </span>
            </div>

            <div className="flex items-end justify-between gap-4">
              <p className="font-display text-sm font-medium text-zinc-300 truncate">
                {event.bannerSubtitle}
              </p>
              <img
                src="/assets/shieldspark-icon.png"
                alt=""
                aria-hidden="true"
                className="w-8 h-8 object-contain shrink-0 opacity-85 mix-blend-lighten"
              />
            </div>
          </div>
        </>
      )}

      {event.bannerImageUrl && !imageError && (
        <div className="absolute top-4 left-4">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium tracking-wide backdrop-blur-md ${theme.accent}`}
          >
            <CategoryIcon className="w-3.5 h-3.5" aria-hidden="true" />
            {event.category}
          </span>
        </div>
      )}
    </div>
  );
};
