import React from 'react';

export interface ShieldSparkLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  variant?: 'full' | 'icon' | 'responsive';
  showWordmark?: boolean;
  className?: string;
}

const FULL_HEIGHT_CLASSES: Record<NonNullable<ShieldSparkLogoProps['size']>, string> = {
  sm: 'h-11 sm:h-12 w-auto',
  md: 'h-16 sm:h-20 w-auto',
  lg: 'h-24 sm:h-28 w-auto',
  hero: 'h-32 sm:h-40 w-auto',
};

const ICON_SIZE_CLASSES: Record<NonNullable<ShieldSparkLogoProps['size']>, string> = {
  sm: 'h-9 w-9',
  md: 'h-12 w-12',
  lg: 'h-20 w-20',
  hero: 'h-24 w-24',
};

export const ShieldSparkLogo: React.FC<ShieldSparkLogoProps> = ({
  size = 'md',
  variant,
  showWordmark = true,
  className = '',
}) => {
  const resolvedVariant = variant ?? (showWordmark ? 'full' : 'icon');

  if (resolvedVariant === 'responsive') {
    return (
      <span className={`inline-flex items-center shrink-0 ${className}`}>
        <img
          src="/assets/shieldspark-icon.png"
          alt="ShieldSpark"
          decoding="async"
          className="sm:hidden h-9 w-9 object-contain select-none mix-blend-lighten"
        />
        <img
          src="/assets/shieldspark-logo.png"
          alt="ShieldSpark"
          decoding="async"
          className="hidden sm:block h-11 md:h-12 w-auto object-contain select-none mix-blend-lighten"
        />
      </span>
    );
  }

  if (resolvedVariant === 'icon') {
    return (
      <span className={`inline-flex items-center shrink-0 ${className}`}>
        <img
          src="/assets/shieldspark-icon.png"
          alt="ShieldSpark emblem"
          decoding="async"
          className={`${ICON_SIZE_CLASSES[size]} object-contain select-none mix-blend-lighten`}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src="/assets/shieldspark-logo.png"
        alt="ShieldSpark"
        decoding="async"
        className={`${FULL_HEIGHT_CLASSES[size]} object-contain select-none mix-blend-lighten`}
      />
    </span>
  );
};
