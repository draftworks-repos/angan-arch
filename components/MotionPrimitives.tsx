'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { cn } from '@/lib/utils';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SectionKicker({
  label,
  className,
  light = false,
}: {
  label: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3 text-[12px] tracking-[0.06em] uppercase font-sans font-medium',
        light ? 'text-white/80' : 'text-[#6b6b6b]',
        className
      )}
    >
      <span
        className={cn('block w-6 h-[1px]', light ? 'bg-white/60' : 'bg-[#6b6b6b]/70')}
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}

interface RevealHeadingProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function RevealHeading({
  lines,
  as = 'h2',
  className,
  delay = 0,
  immediate = false,
}: RevealHeadingProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const shouldShow = immediate || inView || prefersReduced;
  const Tag = as;

  return (
    <div ref={ref}>
      <Tag className={className}>
        {lines.map((line, index) => (
          <span key={line + index} className="block overflow-hidden pb-[0.06em]">
            <motion.span
              className="block"
              initial={prefersReduced ? { opacity: 1, y: '0%' } : { y: '105%', opacity: 0.15 }}
              animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0.15 }}
              transition={{
                duration: prefersReduced ? 0 : 0.72,
                delay: prefersReduced ? 0 : delay + index * 0.08,
                ease: EDITORIAL_EASE,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

interface ImageWipeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function ImageWipe({
  children,
  className,
  delay = 0,
  immediate = false,
}: ImageWipeProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const shouldShow = immediate || inView || prefersReduced;

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <motion.div
        className="w-full h-full"
        initial={
          prefersReduced
            ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
            : { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.85 }
        }
        animate={
          shouldShow
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
            : { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.85 }
        }
        transition={{
          duration: prefersReduced ? 0 : 0.82,
          delay: prefersReduced ? 0 : delay,
          ease: EDITORIAL_EASE,
        }}
      >
        <motion.div
          className="w-full h-full"
          initial={prefersReduced ? { scale: 1 } : { scale: 1.06 }}
          animate={shouldShow ? { scale: 1 } : { scale: 1.06 }}
          transition={{
            duration: prefersReduced ? 0 : 0.95,
            delay: prefersReduced ? 0 : delay,
            ease: EDITORIAL_EASE,
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function StaggerItem({
  children,
  className,
  index = 0,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const shouldShow = inView || prefersReduced;

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
        animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
        transition={{
          duration: prefersReduced ? 0 : 0.58,
          delay: prefersReduced ? 0 : index * 0.07,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function AnimatedCounter({
  value,
  suffix = '',
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || prefersReduced) return;

    let raf = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, prefersReduced]);

  const shown = prefersReduced ? value : display;

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {shown}
      {suffix}
    </span>
  );
}

interface SafeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  onResolvedFallback?: (usedFallback: boolean) => void;
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className,
  loading = 'lazy',
  onResolvedFallback,
}: SafeImageProps) {
  const [erroredSrcs, setErroredSrcs] = useState<string[]>([]);

  const primaryFailed = erroredSrcs.includes(src);
  const usingFallback = Boolean(primaryFailed && fallbackSrc && !erroredSrcs.includes(fallbackSrc));
  const currentSrc = usingFallback && fallbackSrc ? fallbackSrc : src;
  const fullyFailed = primaryFailed && !usingFallback;

  if (fullyFailed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex items-end bg-[#e8e6e1] p-5 text-[#151515]/70 text-xs font-sans',
          className
        )}
      >
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        setErroredSrcs((prev) => (prev.includes(currentSrc) ? prev : [...prev, currentSrc]));
        if (currentSrc === src && fallbackSrc) {
          onResolvedFallback?.(true);
        }
      }}
    />
  );
}

interface CursorViewCardProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
}

export function CursorViewCard({
  children,
  className,
  label = 'View',
}: CursorViewCardProps) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <div
      className={cn('group relative overflow-hidden', className)}
      onMouseEnter={(e) => {
        handleMove(e);
        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMove}
    >
      {children}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="hidden md:flex pointer-events-none absolute top-0 left-0 z-20 items-center justify-center w-20 h-20 rounded-full bg-white text-[#151515] font-sans text-[13px] font-medium tracking-[0.02em] shadow-sm"
          style={{
            x: springX,
            y: springY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: hovered ? 1 : 0,
            opacity: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
        >
          {label}
        </motion.div>
      )}
    </div>
  );
}
