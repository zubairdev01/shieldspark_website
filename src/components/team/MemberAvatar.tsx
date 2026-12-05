import React, { useState } from 'react';
import { User } from 'lucide-react';

export interface MemberAvatarProps {
  photoUrl: string | null;
  name: string;
  initials: string;
}

export const MemberAvatar: React.FC<MemberAvatarProps> = ({ photoUrl, name, initials }) => {
  const [imageError, setImageError] = useState(false);

  if (photoUrl && !imageError) {
    return (
      <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#F26522]/30 bg-[#0A0A0C] shrink-0">
        <img
          src={photoUrl}
          alt={`${name} — ShieldSpark team member`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`${name} placeholder avatar`}
      className="relative w-20 h-20 rounded-xl border border-[#F26522]/30 bg-gradient-to-br from-[#1C120D] via-[#0E0D10] to-black flex flex-col items-center justify-center shrink-0 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(242,101,34,0.22),transparent_65%)]"
      />
      <User className="relative w-6 h-6 text-[#FF8A4C] mb-0.5" aria-hidden="true" />
      <span className="relative font-display text-xs font-semibold tracking-wider text-zinc-100">
        {initials}
      </span>
    </div>
  );
};
