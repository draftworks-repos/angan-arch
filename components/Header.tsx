'use client';

import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/siteConfig';
import { buildTelUrl, buildWhatsAppUrl } from '@/lib/contact';
import { BrandMark } from './BrandMark';
import { PillButton } from './PillButton';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-black/[0.04]">
        <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 h-[68px] sm:h-[74px] flex items-center justify-between gap-4">
          {/* Left: Menu button */}
          <div className="flex items-center flex-1 justify-start">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-menu"
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-2.5 h-11 px-2 -ml-2 text-[#151515] font-sans text-[14px] font-medium hover:text-[#6b6b6b] transition-colors whitespace-nowrap shrink-0"
            >
              <Menu className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>

          {/* Center: Logo */}
          <Link
            to="/"
            aria-label={`${SITE_CONFIG.brand} Home`}
            className="flex items-center justify-center shrink-0"
          >
            <BrandMark compact />
          </Link>

          {/* Right: Call & Book a visit */}
          <div className="flex items-center flex-1 justify-end gap-2 sm:gap-4">
            <a
              href={buildTelUrl()}
              aria-label={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
              className="inline-flex items-center gap-2 h-11 px-2 text-[#151515] font-sans text-[14px] font-medium hover:text-[#6b6b6b] transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">Call</span>
            </a>
            <PillButton
              label="Book a visit"
              to="/contact"
              size="sm"
              className="hidden sm:inline-flex"
            />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-50 bg-[#151515] text-white flex flex-col justify-between px-[4vw] py-5 sm:py-7 overflow-y-auto"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: prefersReduced ? 0.15 : 0.45, ease: EDITORIAL_EASE }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2.5 h-11 px-2 -ml-2 text-white font-sans text-[14px] font-medium hover:text-white/70 transition-colors whitespace-nowrap shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                <span>Close</span>
              </button>

              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="text-white"
              >
                <span className="font-display text-[1.4rem] font-semibold tracking-[0.04em] uppercase whitespace-nowrap">
                  {SITE_CONFIG.brandMarkUpper}
                </span>
              </Link>

              <a
                href={buildTelUrl()}
                className="inline-flex items-center gap-2 h-11 text-[14px] font-sans text-white/85 hover:text-white whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span className="hidden sm:inline">{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>

            <nav className="my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end max-w-[1760px] mx-auto w-full">
              <ul className="lg:col-span-7 flex flex-col gap-1 sm:gap-2">
                {NAV_LINKS.map((link, index) => {
                  const isActive =
                    link.to === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(link.to);
                  return (
                    <li key={link.to} className="overflow-hidden">
                      <motion.div
                        initial={prefersReduced ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: prefersReduced ? 0 : 0.55,
                          delay: prefersReduced ? 0 : 0.08 + index * 0.06,
                          ease: EDITORIAL_EASE,
                        }}
                      >
                        <Link
                          to={link.to}
                          onClick={() => setMenuOpen(false)}
                          className="group inline-flex items-baseline gap-4 py-1 text-white/90 hover:text-white transition-colors"
                        >
                          <span className="font-sans text-[13px] text-white/45 tabular-nums w-6">
                            0{index + 1}
                          </span>
                          <span
                            className={`font-display font-light leading-[0.95] text-[clamp(3rem,6.4vw,6.2rem)] transition-transform duration-300 group-hover:translate-x-2 ${
                              isActive ? 'text-white underline underline-offset-8 decoration-1' : 'text-white/80'
                            }`}
                          >
                            {link.label}
                          </span>
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>

              <div className="lg:col-span-5 flex flex-col gap-6 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-12">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.06em] text-white/50 mb-2">
                    Studio
                  </p>
                  <p className="text-[16px] text-white/90 leading-relaxed">
                    {SITE_CONFIG.contact.addressLine1}
                    <br />
                    {SITE_CONFIG.contact.addressLine2}
                  </p>
                  <p className="text-[14px] text-white/60 mt-2">
                    {SITE_CONFIG.contact.hours}
                  </p>
                </div>

                <div className="flex flex-col gap-2 text-[16px]">
                  <a
                    href={buildTelUrl()}
                    className="inline-flex items-center gap-1.5 text-white hover:text-white/75 transition-colors w-fit"
                  >
                    <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="inline-flex items-center gap-1.5 text-white hover:text-white/75 transition-colors w-fit"
                  >
                    <span>{SITE_CONFIG.contact.email}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors w-fit mt-1"
                  >
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                  </a>
                </div>

                <div className="pt-2">
                  <PillButton
                    label="Book a visit"
                    to="/contact"
                    variant="light"
                  />
                </div>
              </div>
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-[13px] text-white/55">
              <span>{SITE_CONFIG.tagline}</span>
              <div className="flex items-center gap-5">
                {SITE_CONFIG.social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
