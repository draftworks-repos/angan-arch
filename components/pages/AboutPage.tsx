'use client';

import { ASSETS, SITE_CONFIG, STUDIO_PRINCIPLES } from '@/lib/siteConfig';
import {
  ImageWipe,
  RevealHeading,
  SafeImage,
  SectionKicker,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { PillButton } from '@/components/PillButton';
import { StatsGrid } from '@/components/StatsGrid';

export function AboutPage() {
  return (
    <div className="w-full bg-white pt-10 sm:pt-14 pb-24 sm:pb-32">
      <div className="studio-container">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 sm:pb-14">
          <div className="lg:col-span-8 flex flex-col items-start gap-4">
            <SectionKicker label="About Angan & Arch" />
            <RevealHeading
              as="h1"
              immediate
              lines={['Quiet architecture', 'made for real homes']}
              className="type-hero text-[#151515]"
            />
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="type-body text-[#6b6b6b]">
              Founded in Mumbai, our studio pairs architects, interior designers, and master craftspeople to build rooms meant to be lived in deeply.
            </p>
          </div>
        </div>

        {/* Wide hero photo */}
        <ImageWipe immediate className="w-full aspect-[16/9] sm:aspect-[16/7.6] rounded-[8px] mb-16 sm:mb-24 bg-[#f8f8f7]">
          <SafeImage
            src={ASSETS.about_wide}
            alt="Angan & Arch design studio workspace with material samples"
            loading="eager"
            className="w-full h-full object-cover"
          />
        </ImageWipe>

        {/* Philosophy + 2x2 StatsGrid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-16 sm:pb-24 border-b border-black/[0.08]">
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <SectionKicker label="Our story" />
            <RevealHeading
              lines={['Twelve years of', 'considered craft']}
              className="type-section text-[#151515]"
            />
            <StaggerItem index={1} className="flex flex-col gap-4 max-w-[46ch]">
              <p className="type-body text-[#6b6b6b]">
                “Angan” refers to the courtyard—the calm heart of a home where light, air, and conversation meet. Since 2014, our work has been guided by that single idea: remove excess partitions, honor honest materials, and make every square foot feel generous.
              </p>
              <p className="type-body text-[#6b6b6b]">
                We stay intentionally compact so principal designers remain directly involved in every drawing review, sample board, and site walkthrough across the cities we serve.
              </p>
            </StaggerItem>
            <StaggerItem index={2} className="pt-1">
              <PillButton label="Explore our work" to="/projects" />
            </StaggerItem>
          </div>

          <div className="lg:col-span-7">
            <StatsGrid />
          </div>
        </div>

        {/* Principles */}
        <section className="py-16 sm:py-24 border-b border-black/[0.08]">
          <div className="flex flex-col items-start gap-4 mb-12">
            <SectionKicker label="What guides us" />
            <RevealHeading
              lines={['Three simple principles']}
              className="type-section text-[#151515]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {STUDIO_PRINCIPLES.map((item, idx) => (
              <StaggerItem key={item.number} index={idx}>
                <div className="flex flex-col gap-4 pt-6 border-t border-black/[0.12]">
                  <span className="text-[13px] font-medium text-[#6b6b6b] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="font-display text-[2.4rem] font-light leading-[0.98] text-[#151515]">
                    {item.title}
                  </h3>
                  <p className="type-body text-[#6b6b6b]">{item.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </div>
        </section>

        {/* Cities served */}
        <section className="pt-16 sm:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <SectionKicker label="Where we work" />
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-light leading-[0.98] text-[#151515]">
              Active across eight cities
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-wrap gap-x-8 gap-y-4 items-baseline pt-2">
            {SITE_CONFIG.cities.map((city) => (
              <span
                key={city}
                className="font-display text-[clamp(2rem,3.2vw,3rem)] font-light leading-none text-[#151515]/85"
              >
                {city}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
