import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

export interface AnimatedCounterProps {
  target: number | null;
  suffix?: string;
  placeholderLabel?: string;
  durationMs?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  placeholderLabel = 'Coming soon',
  durationMs = 1100,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(0);

  useEffect(() => {
    if (target === null || !isInView) return;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    let animationFrameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [target, isInView, durationMs, prefersReducedMotion]);

  if (target === null) {
    return (
      <span
        ref={ref}
        className={`inline-block font-mono tabular-nums tracking-tight transition-opacity duration-500 ${
          isInView ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      >
        {placeholderLabel}
      </span>
    );
  }

  return (
    <span ref={ref} className={`inline-block font-mono tabular-nums ${className}`}>
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
};
