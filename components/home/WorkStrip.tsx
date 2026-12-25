'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/lib/projects';
import {
  CursorViewCard,
  RevealHeading,
  SafeImage,
  SectionKicker,
  StaggerItem,
} from '@/components/MotionPrimitives';

export function WorkStrip() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);
  const movedRef = useRef(false);
  const prefersReduced = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);

  // Duplicate projects for seamless continuous sliding
  const loopItems = [...PROJECTS, ...PROJECTS];

  useEffect(() => {
    if (prefersReduced) return;
    const el = scrollRef.current;
    if (!el) return;

    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;

      if (!pausedRef.current && !draggingRef.current && el) {
        el.scrollLeft += dt * 0.042;
        const half = el.scrollWidth / 2;
        if (half > 0 && el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    draggingRef.current = true;
    movedRef.current = false;
    setIsDragging(true);
    startXRef.current = e.clientX;
    startScrollRef.current = el.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !scrollRef.current) return;
    const delta = e.clientX - startXRef.current;
    if (Math.abs(delta) > 6) movedRef.current = true;
    scrollRef.current.scrollLeft = startScrollRef.current - delta;
  };

  const endDrag = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section className="w-full py-16 sm:py-24 bg-white overflow-x-clip">
      <div className="studio-container mb-10 sm:mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            <SectionKicker label="Our work" />
            <RevealHeading
              lines={['Thoughtful architecture', 'and timeless interiors']}
              className="type-section text-[#151515]"
            />
          </div>

          <StaggerItem
            index={1}
            className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right gap-4 lg:pb-1"
          >
            <p className="type-body text-[#6b6b6b] max-w-[38ch]">
              Explore homes, kitchens, and quiet workspaces shaped around honest materials and natural daylight.
            </p>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#151515] underline underline-offset-4 hover:text-[#6b6b6b] transition-colors whitespace-nowrap"
            >
              <span>View all projects</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </StaggerItem>
        </div>
      </div>

      {/* Full-width sliding gallery strip with alternating heights */}
      <div
        ref={scrollRef}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
          endDrag();
        }}
        onTouchStart={() => {
          pausedRef.current = true;
        }}
        onTouchEnd={() => {
          pausedRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label="Selected interior design projects gallery"
        className={`w-full overflow-x-auto no-scrollbar flex items-start gap-4 sm:gap-6 px-4 sm:px-6 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {loopItems.map((project, idx) => {
          const isTall = idx % 2 === 0;
          return (
            <Link
              key={`${project.slug}-${idx}`}
              to={`/projects/${project.slug}`}
              onClick={(e) => {
                if (movedRef.current) e.preventDefault();
              }}
              draggable={false}
              className="shrink-0 w-[76vw] sm:w-[44vw] md:w-[34vw] lg:w-[27vw] xl:w-[24vw] max-w-[440px] flex flex-col gap-3.5 group"
            >
              <CursorViewCard
                label="View"
                className={`w-full rounded-[4px] bg-[#f8f8f7] ${
                  isTall
                    ? 'h-[360px] sm:h-[420px] lg:h-[490px]'
                    : 'h-[300px] sm:h-[345px] lg:h-[405px]'
                }`}
              >
                <SafeImage
                  src={project.image}
                  alt={`${project.title} — ${project.room} in ${project.location}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 pointer-events-none"
                />
              </CursorViewCard>

              <div className="flex items-baseline justify-between gap-4 px-0.5">
                <h3 className="font-display text-[1.75rem] font-light leading-none text-[#151515] group-hover:underline decoration-1 underline-offset-4">
                  {project.title}
                </h3>
                <span className="text-[13px] text-[#6b6b6b] whitespace-nowrap shrink-0">
                  {project.location}
                </span>
              </div>
              <p className="-mt-2 text-[13px] text-[#6b6b6b] px-0.5">
                {project.room} <span aria-hidden="true">·</span> {project.style}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
