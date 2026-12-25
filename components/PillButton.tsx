'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type PillButtonVariant = 'dark' | 'light' | 'glass' | 'ghost';

interface PillButtonProps {
  label: string;
  to?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: PillButtonVariant;
  size?: 'sm' | 'md';
  showArrow?: boolean;
  type?: 'button' | 'submit' | 'reset';
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

const variantClasses: Record<PillButtonVariant, string> = {
  dark: 'bg-[#151515] text-white hover:bg-[#2a2a2a]',
  light: 'bg-white text-[#151515] hover:bg-[#f0f0ee]',
  glass: 'bg-black/45 text-white border border-white/60 backdrop-blur-md hover:bg-black/65',
  ghost: 'bg-[#f8f8f7] text-[#151515] hover:bg-[#ededeb]',
};

export function PillButton({
  label,
  to,
  href,
  onClick,
  variant = 'dark',
  size = 'md',
  showArrow = true,
  type = 'button',
  external = false,
  className,
  ariaLabel,
  disabled = false,
}: PillButtonProps) {
  const baseClass = cn(
    'group inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151515] disabled:opacity-50 disabled:cursor-not-allowed',
    size === 'sm' ? 'h-10 px-4 text-[13px]' : 'h-11 sm:h-12 px-5 sm:px-6 text-[14px]',
    variantClasses[variant],
    className
  );

  const inner = (
    <>
      <span className="pill-btn-text">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
      {showArrow && (
        <ArrowRight
          className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClass} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={baseClass}
        aria-label={ariaLabel}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={baseClass}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      {inner}
    </button>
  );
}
