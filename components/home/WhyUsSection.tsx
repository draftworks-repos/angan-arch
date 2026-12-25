'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ASSETS } from '@/lib/siteConfig';
import {
  ImageWipe,
  RevealHeading,
  SafeImage,
  SectionKicker,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { PillButton } from '@/components/PillButton';

export function WhyUsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const largeY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [28, -28]);
  const smallY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [56, -56]);

  return (
    <section
      ref={sectionRef}
      className="w-full py-20 sm:py-28 lg:py-32 bg-white overflow-x-clip"
    >
      <div className="studio-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
        {/* Left: Two overlapping photos moving at slightly different scroll speeds */}
        <div className="lg:col-span-6 relative pb-12 sm:pb-16 lg:pb-14">
          <motion.div
            style={{ y: largeY }}
            className="w-[82%] sm:w-[78%] aspect-[4/4.6] rounded-[4px] overflow-hidden"
          >
            <ImageWipe className="w-full h-full">
              <SafeImage
                src={ASSETS.why_large}
                alt="Curated living space with warm timber and natural seating"
                className="w-full h-full object-cover"
              />
            </ImageWipe>
          </motion.div>

          <motion.div
            style={{ y: smallY }}
            className="absolute right-0 bottom-0 w-[52%] sm:w-[46%] aspect-[4/4.4] bg-white p-2 sm:p-3 rounded-[4px] shadow-[0_18px_45px_rgba(21,21,21,0.12)]"
          >
            <ImageWipe delay={0.14} className="w-full h-full rounded-[2px]">
              <SafeImage
                src={ASSETS.why_small}
                alt="Detailed craftsmanship in cabinetry and lounge seating"
                className="w-full h-full object-cover"
              />
            </ImageWipe>
          </motion.div>
        </div>

        {/* Right: Heading, copy, and button */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6 sm:gap-7">
          <SectionKicker label="Why us" />

          <RevealHeading
            lines={['Every room built to', 'the highest standards']}
            className="type-section text-[#151515]"
          />

          <StaggerItem index={1} className="flex flex-col gap-4 max-w-[48ch]">
            <p className="type-body text-[#6b6b6b]">
              Good interiors begin with how you move through a morning, where shoes and spices rest, and how natural light shifts across plaster walls at dusk. We resolve those quiet details on paper before a single wall is touched.
            </p>
            <p className="type-body text-[#6b6b6b]">
              Working alongside our own network of carpenters, stone finishers, and lighting specialists lets us keep schedules transparent, material samples honest, and finish tolerances tight from start to handover.
            </p>
          </StaggerItem>

          <StaggerItem index={2} className="pt-1">
            <PillButton label="Explore services" to="/services" variant="dark" />
          </StaggerItem>
        </div>
      </div>
    </section>
  );
}
