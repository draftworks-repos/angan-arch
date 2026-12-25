'use client';

import { Diamond } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  className?: string;
  compact?: boolean;
}

export function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-[#151515] whitespace-nowrap shrink-0 select-none',
        className
      )}
    >
      <Diamond
        className={cn(
          'shrink-0 fill-[#151515] text-[#151515]',
          compact ? 'w-3.5 h-3.5' : 'w-4 h-4'
        )}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <span
        className={cn(
          'font-display font-semibold tracking-[0.04em] uppercase leading-none',
          compact ? 'text-[1.15rem]' : 'text-[1.35rem] sm:text-[1.5rem]'
        )}
      >
        {SITE_CONFIG.brandMarkUpper}
      </span>
    </span>
  );
}
