'use client';

import { Compass, Layers, MapPin, Users } from 'lucide-react';
import { STUDIO_STATS, type StatItem } from '@/lib/siteConfig';
import { AnimatedCounter, StaggerItem } from './MotionPrimitives';
import { cn } from '@/lib/utils';

const iconMap: Record<StatItem['icon'], React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  compass: Compass,
  layers: Layers,
  users: Users,
  mapPin: MapPin,
};

export function StatsGrid({ className }: { className?: string }) {
  return (
    <div className={cn('grid grid-cols-2 gap-3 sm:gap-5', className)}>
      {STUDIO_STATS.map((stat, idx) => {
        const Icon = iconMap[stat.icon];
        const isDark = Boolean(stat.dark);
        return (
          <StaggerItem key={stat.label} index={idx} className="h-full">
            <div
              className={cn(
                'relative h-full min-h-[168px] sm:min-h-[210px] rounded-[6px] p-5 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-300',
                isDark
                  ? 'bg-[#151515] text-white'
                  : 'bg-[#f8f8f7] text-[#151515]'
              )}
            >
              <div className="flex items-start justify-end">
                <span
                  className={cn(
                    'inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-[6px]',
                    isDark ? 'bg-white/10 text-white' : 'bg-white text-[#151515]'
                  )}
                  aria-hidden="true"
                >
                  <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={1.6} />
                </span>
              </div>

              <div>
                <p
                  className={cn(
                    'font-display font-light leading-none tracking-[-0.02em] text-[clamp(2.85rem,4.6vw,4.5rem)]',
                    isDark ? 'text-white' : 'text-[#151515]'
                  )}
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p
                  className={cn(
                    'mt-2.5 text-[13px] sm:text-[15px] leading-[1.45] max-w-[20ch]',
                    isDark ? 'text-white/75' : 'text-[#6b6b6b]'
                  )}
                >
                  {stat.label}
                </p>
              </div>
            </div>
          </StaggerItem>
        );
      })}
    </div>
  );
}
