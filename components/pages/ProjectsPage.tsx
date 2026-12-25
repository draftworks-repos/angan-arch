'use client';

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SlidersHorizontal, X } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  countActiveFilters,
  DEFAULT_FILTERS,
  filterProjects,
  PROJECTS,
  ROOM_OPTIONS,
  STYLE_OPTIONS,
  type ProjectFilters,
} from '@/lib/projects';
import {
  CursorViewCard,
  EDITORIAL_EASE,
  ImageWipe,
  RevealHeading,
  SafeImage,
  SectionKicker,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { PillButton } from '@/components/PillButton';
import { cn } from '@/lib/utils';

function FilterChipGroup<T extends string>({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: T[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-[12px] uppercase tracking-[0.06em] font-medium text-[#6b6b6b]">
        {title}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={active}
              className={cn(
                'h-9 px-4 rounded-full text-[13px] font-medium transition-colors duration-200 whitespace-nowrap',
                active
                  ? 'bg-[#151515] text-white'
                  : 'bg-[#f8f8f7] text-[#151515] hover:bg-[#eaeae7]'
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectsPage() {
  const [filters, setFilters] = useState<ProjectFilters>(DEFAULT_FILTERS);
  const [draftFilters, setDraftFilters] = useState<ProjectFilters>(DEFAULT_FILTERS);
  const [sheetOpen, setSheetOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const filtered = useMemo(() => filterProjects(PROJECTS, filters), [filters]);
  const draftFiltered = useMemo(
    () => filterProjects(PROJECTS, draftFilters),
    [draftFilters]
  );
  const activeCount = countActiveFilters(filters);

  useEffect(() => {
    if (!sheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [sheetOpen]);

  const openMobileSheet = () => {
    setDraftFilters(filters);
    setSheetOpen(true);
  };

  const applyMobileFilters = () => {
    setFilters(draftFilters);
    setSheetOpen(false);
  };

  const clearAll = () => {
    setFilters(DEFAULT_FILTERS);
    setDraftFilters(DEFAULT_FILTERS);
  };

  return (
    <div className="w-full bg-white pt-10 sm:pt-14 pb-24 sm:pb-32">
      <div className="studio-container">
        {/* Page header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 sm:pb-14 border-b border-black/[0.08]">
          <div className="lg:col-span-8 flex flex-col items-start gap-4">
            <SectionKicker label="Selected projects" />
            <RevealHeading
              as="h1"
              immediate
              lines={['Spaces designed', 'for everyday calm']}
              className="type-hero text-[#151515]"
            />
          </div>
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end lg:text-right gap-2 lg:pb-2">
            <p className="type-body text-[#6b6b6b] max-w-[36ch]">
              Browse completed homes, kitchens, bedrooms, and studios filtered by room, design style, and estimated budget.
            </p>
            <p className="text-[13px] text-[#6b6b6b] tabular-nums">
              Showing {filtered.length} of {PROJECTS.length} projects
            </p>
          </div>
        </div>

        {/* Desktop inline filters */}
        <div className="hidden md:flex flex-wrap items-start justify-between gap-x-10 gap-y-6 py-8 border-b border-black/[0.08]">
          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <FilterChipGroup
              title="Room"
              options={ROOM_OPTIONS}
              value={filters.room}
              onChange={(room) => setFilters((prev) => ({ ...prev, room }))}
            />
            <FilterChipGroup
              title="Style"
              options={STYLE_OPTIONS}
              value={filters.style}
              onChange={(style) => setFilters((prev) => ({ ...prev, style }))}
            />
            <FilterChipGroup
              title="Budget"
              options={BUDGET_OPTIONS}
              value={filters.budget}
              onChange={(budget) => setFilters((prev) => ({ ...prev, budget }))}
            />
          </div>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 text-[13px] font-medium text-[#151515] underline underline-offset-4 hover:text-[#6b6b6b] transition-colors whitespace-nowrap"
            >
              Clear filters ({activeCount})
            </button>
          )}
        </div>

        {/* Mobile single Filters (n) trigger */}
        <div className="flex md:hidden items-center justify-between gap-4 py-5 border-b border-black/[0.08]">
          <button
            type="button"
            onClick={openMobileSheet}
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            className="inline-flex items-center gap-2.5 h-11 px-5 rounded-full bg-[#151515] text-white text-[14px] font-medium whitespace-nowrap"
          >
            <SlidersHorizontal className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Filters ({activeCount})</span>
          </button>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="text-[13px] font-medium text-[#6b6b6b] underline underline-offset-4 hover:text-[#151515]"
            >
              Clear
            </button>
          )}
        </div>

        {/* Projects grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center flex flex-col items-center gap-5">
            <h2 className="font-display text-[2.6rem] font-light text-[#151515]">
              No projects match those filters
            </h2>
            <p className="type-body text-[#6b6b6b] max-w-[40ch]">
              Try broadening the room, style, or budget selection to view more completed interiors.
            </p>
            <PillButton label="Clear filters" onClick={clearAll} showArrow={false} />
          </div>
        ) : (
          <div className="pt-10 sm:pt-14 grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-14 sm:gap-y-20">
            {filtered.map((project, idx) => (
              <StaggerItem key={project.slug} index={idx % 2}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="group flex flex-col gap-4"
                >
                  <ImageWipe delay={(idx % 2) * 0.08} className="w-full rounded-[4px]">
                    <CursorViewCard
                      label="View"
                      className={cn(
                        'w-full bg-[#f8f8f7] rounded-[4px]',
                        idx % 3 === 0 ? 'aspect-[4/3.1]' : 'aspect-[4/3.6]'
                      )}
                    >
                      <SafeImage
                        src={project.image}
                        alt={`${project.title} — ${project.room} in ${project.location}`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </CursorViewCard>
                  </ImageWipe>

                  <div className="flex items-baseline justify-between gap-4 pt-1">
                    <h2 className="font-display font-light text-[clamp(2rem,3vw,2.9rem)] leading-none text-[#151515] group-hover:underline decoration-1 underline-offset-4">
                      {project.title}
                    </h2>
                    <span className="text-[13px] text-[#6b6b6b] whitespace-nowrap shrink-0 tabular-nums">
                      {project.location} · {project.year}
                    </span>
                  </div>

                  <p className="text-[14px] text-[#6b6b6b]">
                    {project.room} <span aria-hidden="true">·</span> {project.style}{' '}
                    <span aria-hidden="true">·</span> {project.budget}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </div>
        )}
      </div>

      {/* Mobile filter bottom sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-end">
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-black/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheetOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filter projects"
              className="relative z-10 bg-white rounded-t-[24px] max-h-[85vh] flex flex-col overflow-hidden"
              initial={prefersReduced ? { opacity: 0 } : { y: '100%' }}
              animate={prefersReduced ? { opacity: 1 } : { y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { y: '100%' }}
              transition={{ duration: prefersReduced ? 0.15 : 0.35, ease: EDITORIAL_EASE }}
            >
              <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-black/[0.08]">
                <h2 className="font-display text-[2rem] font-light leading-none text-[#151515]">
                  Filters
                </h2>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close filters"
                  className="w-10 h-10 rounded-full bg-[#f8f8f7] text-[#151515] inline-flex items-center justify-center"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <div className="px-5 py-6 overflow-y-auto flex flex-col gap-7">
                <FilterChipGroup
                  title="Room"
                  options={ROOM_OPTIONS}
                  value={draftFilters.room}
                  onChange={(room) => setDraftFilters((prev) => ({ ...prev, room }))}
                />
                <FilterChipGroup
                  title="Style"
                  options={STYLE_OPTIONS}
                  value={draftFilters.style}
                  onChange={(style) => setDraftFilters((prev) => ({ ...prev, style }))}
                />
                <FilterChipGroup
                  title="Budget"
                  options={BUDGET_OPTIONS}
                  value={draftFilters.budget}
                  onChange={(budget) => setDraftFilters((prev) => ({ ...prev, budget }))}
                />
              </div>

              <div className="px-5 py-4 border-t border-black/[0.08] bg-white flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDraftFilters(DEFAULT_FILTERS)}
                  className="h-12 px-5 rounded-full bg-[#f8f8f7] text-[#151515] text-[14px] font-medium whitespace-nowrap"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={applyMobileFilters}
                  className="flex-1 h-12 px-6 rounded-full bg-[#151515] text-white text-[14px] font-medium whitespace-nowrap"
                >
                  Show results ({draftFiltered.length})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
