'use client';

import { PROCESS_STEPS, SERVICES_LIST } from '@/lib/siteConfig';
import {
  ImageWipe,
  RevealHeading,
  SafeImage,
  SectionKicker,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { PillButton } from '@/components/PillButton';

export function ServicesPage() {
  return (
    <div className="w-full bg-white pt-10 sm:pt-14 pb-24 sm:pb-32">
      <div className="studio-container">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-12 sm:pb-16 border-b border-black/[0.08]">
          <div className="lg:col-span-8 flex flex-col items-start gap-4">
            <SectionKicker label="Our services" />
            <RevealHeading
              as="h1"
              immediate
              lines={['Interiors shaped', 'from shell to styling']}
              className="type-hero text-[#151515]"
            />
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="type-body text-[#6b6b6b]">
              Choose a full turnkey commission or focused scope for kitchens, workspaces, and evening lighting design.
            </p>
          </div>
        </div>

        {/* Alternating large service bands */}
        <div className="divide-y divide-black/[0.08]">
          {SERVICES_LIST.map((service, index) => {
            const reverse = index % 2 === 1;
            return (
              <section
                key={service.id}
                className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div className={reverse ? 'lg:col-span-6 lg:order-2' : 'lg:col-span-6'}>
                  <ImageWipe className="w-full aspect-[4/3.1] rounded-[6px] bg-[#f8f8f7]">
                    <SafeImage
                      src={service.image}
                      alt={service.title}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover"
                    />
                  </ImageWipe>
                </div>

                <div
                  className={
                    reverse
                      ? 'lg:col-span-6 lg:order-1 flex flex-col items-start gap-5'
                      : 'lg:col-span-6 flex flex-col items-start gap-5'
                  }
                >
                  <span className="text-[13px] font-medium text-[#6b6b6b] tabular-nums">
                    {service.number} · Typical timeline: {service.timeline}
                  </span>

                  <RevealHeading
                    lines={[service.title]}
                    className="type-section text-[#151515]"
                  />

                  <StaggerItem index={1} className="flex flex-col gap-3 max-w-[50ch]">
                    <p className="type-body text-[#151515] font-medium">
                      {service.summary}
                    </p>
                    <p className="type-body text-[#6b6b6b]">{service.description}</p>
                  </StaggerItem>

                  <StaggerItem index={2} className="w-full max-w-[46ch] pt-1">
                    <ul className="grid grid-cols-1 gap-2.5 text-[15px] text-[#6b6b6b]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 block w-2.5 h-[1px] bg-[#151515] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </StaggerItem>

                  <StaggerItem index={3} className="pt-2">
                    <PillButton label="Discuss this service" to="/contact" />
                  </StaggerItem>
                </div>
              </section>
            );
          })}
        </div>

        {/* Process steps */}
        <section className="pt-16 sm:pt-24 border-t border-black/[0.08]">
          <div className="flex flex-col items-start gap-4 mb-12">
            <SectionKicker label="How we work" />
            <RevealHeading
              lines={['A calm, four-step process']}
              className="type-section text-[#151515]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step, idx) => (
              <StaggerItem key={step.number} index={idx}>
                <div className="h-full bg-[#f8f8f7] rounded-[6px] p-6 sm:p-7 flex flex-col justify-between gap-8">
                  <span className="font-display text-[3.2rem] font-light leading-none text-[#151515] tabular-nums">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-sans text-[17px] font-semibold text-[#151515]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] text-[#6b6b6b] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
