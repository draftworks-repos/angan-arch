'use client';

import {
  RevealHeading,
  SectionKicker,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { PillButton } from '@/components/PillButton';
import { StatsGrid } from '@/components/StatsGrid';
import { HeroSection } from '@/components/home/HeroSection';
import { WhyUsSection } from '@/components/home/WhyUsSection';
import { WorkStrip } from '@/components/home/WorkStrip';
import { DreamBand } from '@/components/home/DreamBand';
import { ClientWordsSection } from '@/components/home/ClientWordsSection';

export function HomePage() {
  return (
    <div className="w-full bg-white">
      {/* 2. Inset hero with inline pill window */}
      <HeroSection />

      {/* 3. Who we are: heading, text, button left; 2x2 stat cards right */}
      <section className="w-full py-20 sm:py-28 lg:py-32 bg-white">
        <div className="studio-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <SectionKicker label="Who we are" />
            <RevealHeading
              lines={['We create spaces', 'that matter']}
              className="type-section text-[#151515]"
            />
            <StaggerItem index={1}>
              <p className="type-body text-[#6b6b6b] max-w-[42ch]">
                Angan &amp; Arch is a multidisciplinary interior studio shaping calm, functional homes, kitchens, and workspaces built to age well with daily living.
              </p>
            </StaggerItem>
            <StaggerItem index={2} className="pt-1">
              <PillButton label="More about us" to="/about" variant="dark" />
            </StaggerItem>
          </div>

          <div className="lg:col-span-7">
            <StatsGrid />
          </div>
        </div>
      </section>

      {/* 4. Why us: overlapping parallax photos left; heading and text right */}
      <WhyUsSection />

      {/* 5. Our work: heading left, text right, full-width alternating sliding gallery */}
      <WorkStrip />

      {/* 6. Full-width 90vh Day/Night image band */}
      <DreamBand />

      {/* 7. Client words: quote_room left, sample quote carousel right */}
      <ClientWordsSection />
    </div>
  );
}
