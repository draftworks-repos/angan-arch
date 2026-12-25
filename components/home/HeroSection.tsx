'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ASSETS } from '@/lib/siteConfig';
import { EDITORIAL_EASE, SafeImage } from '@/components/MotionPrimitives';
import { PillButton } from '@/components/PillButton';

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="w-full pt-2 sm:pt-3 pb-4 px-4 sm:px-6">
      <motion.div
        className="relative w-full h-[80vh] sm:h-[88vh] min-h-[540px] max-h-[960px] rounded-[24px] overflow-hidden bg-[#1e1a16]"
        initial={
          prefersReduced
            ? { scale: 1, opacity: 1 }
            : { scale: 0.91, opacity: 0.85, borderRadius: '44px' }
        }
        animate={{ scale: 1, opacity: 1, borderRadius: '24px' }}
        transition={{ duration: prefersReduced ? 0 : 1.05, ease: EDITORIAL_EASE }}
      >
        {/* Background photography */}
        <motion.div
          className="absolute inset-0 w-full h-full"
          initial={prefersReduced ? { scale: 1 } : { scale: 1.09 }}
          animate={{ scale: 1 }}
          transition={{ duration: prefersReduced ? 0 : 1.35, ease: EDITORIAL_EASE }}
        >
          <SafeImage
            src={ASSETS.hero_main}
            alt="Warm sunlit architectural living room designed by Angan & Arch"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Measured gradient scrim for WCAG contrast on bottom text */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/28 to-black/10"
        />

        {/* Bottom anchored editorial grid */}
        <div className="relative z-10 h-full w-full flex flex-col justify-end p-5 sm:p-8 lg:p-12 xl:p-14">
          <div className="w-full max-w-[1760px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            {/* Bottom-left: Giant condensed display headline with inline pill image window */}
            <div className="lg:col-span-8">
              <h1 className="type-hero text-white font-light">
                <span className="flex flex-wrap items-center gap-x-[0.18em] gap-y-1 overflow-hidden pb-[0.04em]">
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.8,
                      delay: prefersReduced ? 0 : 0.25,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    Rooms
                  </motion.span>

                  {/* Stretched pill image window between words */}
                  <motion.span
                    className="inline-block relative align-middle h-[0.64em] w-[1.75em] sm:w-[2.05em] rounded-full overflow-hidden border border-white/60 shadow-sm shrink-0"
                    initial={
                      prefersReduced
                        ? { scaleX: 1, opacity: 1 }
                        : { scaleX: 0.12, opacity: 0 }
                    }
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.95,
                      delay: prefersReduced ? 0 : 0.48,
                      ease: EDITORIAL_EASE,
                    }}
                    style={{ originX: 0 }}
                  >
                    <SafeImage
                      src={ASSETS.hero_pill}
                      alt="Sculptural interior detail"
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </motion.span>

                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.8,
                      delay: prefersReduced ? 0 : 0.34,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    made
                  </motion.span>
                </span>

                <span className="block overflow-hidden pb-[0.04em] mt-0.5 sm:mt-1">
                  <motion.span
                    className="block"
                    initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.82,
                      delay: prefersReduced ? 0 : 0.42,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    for real living
                  </motion.span>
                </span>
              </h1>
            </div>

            {/* Bottom-right: Short text + Pill button */}
            <motion.div
              className="lg:col-span-4 flex flex-col items-start lg:items-start gap-4 sm:gap-5 lg:pb-2"
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.75,
                delay: prefersReduced ? 0 : 0.55,
                ease: EDITORIAL_EASE,
              }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <PillButton
                  label="Explore projects"
                  to="/projects"
                  variant="light"
                />
              </div>
              <p className="type-body text-white/90 max-w-[34ch] leading-[1.5]">
                Thoughtful homes, custom kitchens, and quiet workspaces shaped with honest timber, stone, and natural light.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
