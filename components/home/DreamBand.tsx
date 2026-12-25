'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { ASSETS, SITE_CONFIG } from '@/lib/siteConfig';
import { buildTelUrl } from '@/lib/contact';
import { EDITORIAL_EASE, RevealHeading, SafeImage, StaggerItem } from '@/components/MotionPrimitives';
import { PillButton } from '@/components/PillButton';
import { cn } from '@/lib/utils';

export function DreamBand() {
  const [mode, setMode] = useState<'day' | 'night'>('day');
  const [dayFallbackUsed, setDayFallbackUsed] = useState(false);
  const [nightFallbackUsed, setNightFallbackUsed] = useState(false);
  const prefersReduced = useReducedMotion();

  const isNight = mode === 'night';

  return (
    <section
      aria-label="Day and night lighting preview"
      className="relative w-full h-[82vh] sm:h-[90vh] min-h-[540px] max-h-[960px] overflow-hidden bg-[#151515]"
    >
      {/* Day layer */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        animate={{ opacity: isNight ? 0 : 1, scale: isNight ? 1.03 : 1 }}
        transition={{ duration: prefersReduced ? 0 : 0.85, ease: EDITORIAL_EASE }}
      >
        <SafeImage
          src={ASSETS.dream_day}
          fallbackSrc={ASSETS.service_home}
          alt="Interior living space bathed in bright morning daylight"
          onResolvedFallback={setDayFallbackUsed}
          className={cn(
            'w-full h-full object-cover object-center',
            dayFallbackUsed && 'brightness-[1.04] contrast-[0.98]'
          )}
        />
      </motion.div>

      {/* Night layer */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        initial={false}
        animate={{ opacity: isNight ? 1 : 0, scale: isNight ? 1 : 1.03 }}
        transition={{ duration: prefersReduced ? 0 : 0.85, ease: EDITORIAL_EASE }}
      >
        <SafeImage
          src={ASSETS.dream_night}
          fallbackSrc={ASSETS.service_lighting}
          alt="Interior living space illuminated with warm evening architectural lighting"
          onResolvedFallback={setNightFallbackUsed}
          className={cn(
            'w-full h-full object-cover object-center',
            nightFallbackUsed && 'brightness-[0.68] contrast-[1.12] saturate-[1.08]'
          )}
        />
      </motion.div>

      {/* Measured contrast scrim */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        animate={{
          background: isNight
            ? 'linear-gradient(to top, rgba(10,10,12,0.84) 0%, rgba(10,10,12,0.34) 48%, rgba(10,10,12,0.22) 100%)'
            : 'linear-gradient(to top, rgba(18,16,14,0.78) 0%, rgba(18,16,14,0.24) 48%, rgba(18,16,14,0.12) 100%)',
        }}
        transition={{ duration: prefersReduced ? 0 : 0.7 }}
      />

      {/* Top Day / Night toggle switch */}
      <div className="relative z-10 studio-container pt-6 sm:pt-10 flex items-center justify-end">
        <div
          role="group"
          aria-label="Lighting scene switcher"
          className="inline-flex items-center p-1 rounded-full bg-black/45 backdrop-blur-md border border-white/25"
        >
          <button
            type="button"
            onClick={() => setMode('day')}
            aria-pressed={!isNight}
            className={cn(
              'inline-flex items-center gap-2 h-9 px-4 rounded-full text-[13px] font-medium transition-colors duration-200 whitespace-nowrap',
              !isNight
                ? 'bg-white text-[#151515]'
                : 'text-white/80 hover:text-white'
            )}
          >
            <Sun className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
            <span>Day</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('night')}
            aria-pressed={isNight}
            className={cn(
              'inline-flex items-center gap-2 h-9 px-4 rounded-full text-[13px] font-medium transition-colors duration-200 whitespace-nowrap',
              isNight
                ? 'bg-white text-[#151515]'
                : 'text-white/80 hover:text-white'
            )}
          >
            <Moon className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
            <span>Night</span>
          </button>
        </div>
      </div>

      {/* Bottom editorial copy & CTAs */}
      <div className="absolute inset-x-0 bottom-0 z-10 studio-container pb-10 sm:pb-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <RevealHeading
              lines={['Unlock your dream', 'home today']}
              className="type-hero text-white font-light"
            />
          </div>

          <StaggerItem
            index={1}
            className="lg:col-span-5 flex flex-col items-start gap-5 lg:pb-2"
          >
            <p className="type-body text-white/90 max-w-[38ch] leading-[1.55]">
              {isNight
                ? 'Layered warm sconces, dim-to-warm coves, and tactile drapery turn every room into a quiet evening retreat.'
                : 'Switch between Day and Night above to see how our spatial layouts and lighting scenes transition from morning sun to dusk.'}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <PillButton
                label="Get in touch"
                to="/contact"
                variant="light"
              />
              <PillButton
                label={`Call us: ${SITE_CONFIG.contact.phoneDisplay}`}
                href={buildTelUrl()}
                variant="glass"
                showArrow={false}
              />
            </div>
          </StaggerItem>
        </div>
      </div>
    </section>
  );
}
