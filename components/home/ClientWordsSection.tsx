'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '@/lib/siteConfig';
import {
  EDITORIAL_EASE,
  ImageWipe,
  RevealHeading,
  SafeImage,
  SectionKicker,
  StaggerItem,
} from '@/components/MotionPrimitives';

export function ClientWordsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const current = SAMPLE_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
  };

  return (
    <section className="w-full py-20 sm:py-28 lg:py-32 bg-white">
      <div className="studio-container">
        {/* Header row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 sm:mb-14">
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            <SectionKicker label="Client words" />
            <RevealHeading
              lines={['What our clients love', 'about working with us']}
              className="type-section text-[#151515]"
            />
          </div>

          <StaggerItem
            index={1}
            className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right gap-2 lg:pb-1"
          >
            <p className="type-body text-[#6b6b6b] max-w-[38ch]">
              Reflections on site coordination, craft precision, and how spaces feel once everyday life moves in.
            </p>
            <p className="text-[12px] text-[#6b6b6b] tracking-[0.02em]">
              Sample quotes shown as placeholder text.
            </p>
          </StaggerItem>
        </div>

        {/* Split room image + quote card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-[4px] overflow-hidden min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] bg-[#f8f8f7]">
            <ImageWipe className="w-full h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  className="w-full h-full"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0.35, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0.35 }}
                  transition={{ duration: prefersReduced ? 0 : 0.45, ease: EDITORIAL_EASE }}
                >
                  <SafeImage
                    src={current.image}
                    alt={`${current.projectType} interior`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </ImageWipe>
          </div>

          <div className="lg:col-span-7 relative bg-[#f8f8f7] rounded-[4px] p-7 sm:p-10 lg:p-14 flex flex-col justify-between gap-10 min-h-[320px] lg:min-h-[430px] overflow-hidden">
            {/* Subtle quote icon mark */}
            <Quote
              aria-hidden="true"
              className="pointer-events-none absolute right-6 bottom-24 sm:right-10 sm:bottom-24 w-24 h-24 sm:w-28 sm:h-28 text-[#151515]/[0.05] fill-[#151515]/[0.05]"
              strokeWidth={1}
            />

            <div className="relative z-10 min-h-[140px] sm:min-h-[160px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={current.id}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: prefersReduced ? 0 : 0.4, ease: EDITORIAL_EASE }}
                  className="font-display font-light text-[#151515] text-[clamp(1.75rem,3vw,2.85rem)] leading-[1.12] tracking-[-0.01em] max-w-[30ch]"
                >
                  “{current.quote}”
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-6 pt-4 border-t border-black/[0.08]">
              <div>
                <p className="font-sans text-[16px] font-semibold text-[#151515]">
                  {current.author}
                </p>
                <p className="text-[14px] text-[#6b6b6b] mt-0.5">
                  {current.role} <span aria-hidden="true">·</span> {current.projectType}{' '}
                  <span aria-hidden="true">·</span> Sample quote
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-[13px] text-[#6b6b6b] tabular-nums mr-1">
                  0{activeIndex + 1} / 0{SAMPLE_TESTIMONIALS.length}
                </span>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous client quote"
                  className="w-11 h-11 rounded-full bg-white text-[#151515] hover:bg-[#151515] hover:text-white inline-flex items-center justify-center transition-colors duration-200"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next client quote"
                  className="w-11 h-11 rounded-full bg-[#151515] text-white hover:bg-[#2a2a2a] inline-flex items-center justify-center transition-colors duration-200"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
