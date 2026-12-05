import React from 'react';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
  className = '',
}) => {
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  const titleSizeClasses =
    as === 'h1'
      ? 'text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.08] font-bold'
      : as === 'h2'
        ? 'text-2xl sm:text-3xl leading-[1.18] font-bold'
        : 'text-xl sm:text-2xl leading-[1.22] font-semibold';

  const HeadingTag = as;

  return (
    <div className={`flex flex-col gap-3 max-w-3xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className="text-sm font-medium tracking-wide text-[#F26522]">
          {eyebrow}
        </span>
      )}
      <HeadingTag
        className={`font-display tracking-tight text-white text-balance ${titleSizeClasses}`}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="text-base leading-relaxed text-zinc-300/90 max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
};
