'use client';

import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getAdjacentProjects, getProjectBySlug } from '@/lib/projects';
import {
  ImageWipe,
  RevealHeading,
  SafeImage,
  SectionKicker,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { PillButton } from '@/components/PillButton';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="w-full py-28 studio-container text-center flex flex-col items-center gap-6">
        <h1 className="type-section text-[#151515]">Project not found</h1>
        <p className="type-body text-[#6b6b6b] max-w-[40ch]">
          The project you are looking for may have moved. Browse all six portfolio spaces instead.
        </p>
        <PillButton label="Back to projects" to="/projects" />
      </div>
    );
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <article className="w-full bg-white pt-8 sm:pt-12 pb-24 sm:pb-32">
      <div className="studio-container">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#6b6b6b] hover:text-[#151515] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>All projects</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-8 sm:mb-12">
          <div className="lg:col-span-8 flex flex-col items-start gap-4">
            <SectionKicker label={`${project.room} · ${project.location}`} />
            <RevealHeading
              as="h1"
              immediate
              lines={[project.title]}
              className="type-hero text-[#151515]"
            />
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="type-body text-[#6b6b6b]">{project.summary}</p>
          </div>
        </div>

        {/* Project specs strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 py-6 border-y border-black/[0.08] mb-10 sm:mb-14">
          {[
            { label: 'Room', value: project.room },
            { label: 'Style', value: project.style },
            { label: 'Budget', value: project.budgetNote },
            { label: 'Area', value: project.areaSqFt },
            { label: 'Completed', value: project.year },
          ].map((spec) => (
            <div key={spec.label}>
              <p className="text-[12px] uppercase tracking-[0.06em] text-[#6b6b6b]">
                {spec.label}
              </p>
              <p className="mt-1 text-[16px] font-medium text-[#151515] tabular-nums">
                {spec.value}
              </p>
            </div>
          ))}
        </div>

        {/* Large hero photo */}
        <ImageWipe immediate className="w-full aspect-[16/10] sm:aspect-[16/8.6] rounded-[8px] mb-14 sm:mb-20 bg-[#f8f8f7]">
          <SafeImage
            src={project.image}
            alt={project.title}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </ImageWipe>

        {/* Story & Materials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 sm:pb-24 border-b border-black/[0.08]">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <SectionKicker label="Project overview" />
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[0.98] text-[#151515]">
              How the space came together
            </h2>
            {project.story.map((para) => (
              <p key={para} className="type-body text-[#6b6b6b] max-w-[60ch]">
                {para}
              </p>
            ))}

            <div className="pt-4">
              <h3 className="font-sans text-[14px] uppercase tracking-[0.06em] font-medium text-[#151515] mb-3">
                Key highlights
              </h3>
              <ul className="flex flex-col gap-2.5 text-[16px] text-[#6b6b6b]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2.5 block w-2 h-[1px] bg-[#151515] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <StaggerItem
            index={1}
            className="lg:col-span-5 bg-[#f8f8f7] rounded-[6px] p-7 sm:p-10 h-fit flex flex-col gap-7"
          >
            <div>
              <h3 className="font-sans text-[13px] uppercase tracking-[0.06em] font-medium text-[#6b6b6b] mb-3">
                Material palette
              </h3>
              <ul className="flex flex-col divide-y divide-black/[0.08]">
                {project.materials.map((mat) => (
                  <li key={mat} className="py-3 text-[16px] text-[#151515]">
                    {mat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-col items-start gap-4">
              <p className="text-[15px] text-[#6b6b6b]">
                Planning a similar {project.room.toLowerCase()} in your home or studio?
              </p>
              <PillButton label="Book a visit" to="/contact" variant="dark" />
            </div>
          </StaggerItem>
        </div>

        {/* Supporting gallery images */}
        {project.gallery.length > 1 && (
          <div className="py-16 sm:py-24 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {project.gallery.slice(1).map((img, i) => (
              <ImageWipe
                key={img}
                delay={i * 0.1}
                className="w-full aspect-[4/3] rounded-[6px] bg-[#f8f8f7]"
              >
                <SafeImage
                  src={img}
                  alt={`${project.title} detail view ${i + 2}`}
                  className="w-full h-full object-cover"
                />
              </ImageWipe>
            ))}
          </div>
        )}

        {/* Prev / Next navigation */}
        <nav
          aria-label="Adjacent projects"
          className="pt-10 border-t border-black/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          <Link
            to={`/projects/${prev.slug}`}
            className="group flex flex-col gap-1.5 items-start"
          >
            <span className="inline-flex items-center gap-2 text-[13px] text-[#6b6b6b]">
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" strokeWidth={1.75} />
              Previous project
            </span>
            <span className="font-display text-[2.2rem] font-light leading-none text-[#151515] group-hover:underline decoration-1 underline-offset-4">
              {prev.title}
            </span>
          </Link>

          <Link
            to={`/projects/${next.slug}`}
            className="group flex flex-col gap-1.5 items-start sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-2 text-[13px] text-[#6b6b6b]">
              Next project
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
            </span>
            <span className="font-display text-[2.2rem] font-light leading-none text-[#151515] group-hover:underline decoration-1 underline-offset-4">
              {next.title}
            </span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
