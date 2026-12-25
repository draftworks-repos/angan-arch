'use client';

import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/siteConfig';
import { buildTelUrl, buildWhatsAppUrl } from '@/lib/contact';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="w-full bg-[#f8f8f7] text-[#151515] pt-14 sm:pt-16 pb-8">
      <div className="studio-container">
        {/* Top brand bar */}
        <div className="pb-10 sm:pb-12 border-b border-black/[0.08]">
          <Link to="/" aria-label={`${SITE_CONFIG.brand} Home`} className="inline-block">
            <BrandMark />
          </Link>
        </div>

        {/* Main 3-column editorial footer */}
        <div className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left: Brand & Nav */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <div>
              <h3 className="font-sans text-[16px] font-semibold text-[#151515]">
                {SITE_CONFIG.brand}
              </h3>
              <p className="mt-2 text-[14px] text-[#6b6b6b] max-w-[26ch] leading-relaxed">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-[#151515]">
              {NAV_LINKS.filter((l) => l.to !== '/').map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-[#6b6b6b] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-4 text-[13px] text-[#6b6b6b] pt-1">
              {SITE_CONFIG.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-[#151515] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Center: Giant condensed CTA */}
          <div className="lg:col-span-6 lg:text-center flex flex-col lg:items-center justify-center">
            <Link
              to="/contact"
              className="group inline-block text-left lg:text-center"
            >
              <span className="block type-footer-giant text-[#6b6b6b] group-hover:text-[#151515] transition-colors duration-300">
                Want to start a
              </span>
              <span className="block type-footer-giant text-[#151515] group-hover:underline decoration-1 underline-offset-8">
                new project?
              </span>
            </Link>
          </div>

          {/* Right: Contact details */}
          <div className="lg:col-span-3 flex flex-col gap-3 lg:items-end lg:text-right">
            <h3 className="font-sans text-[15px] font-semibold text-[#151515]">
              Contact Information
            </h3>
            <p className="text-[14px] text-[#6b6b6b] leading-relaxed">
              {SITE_CONFIG.contact.addressLine1}
              <br />
              {SITE_CONFIG.contact.addressLine2}
            </p>
            <div className="flex flex-col gap-1.5 text-[14px] pt-1 lg:items-end">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="text-[#151515] hover:text-[#6b6b6b] transition-colors"
              >
                {SITE_CONFIG.contact.email}
              </a>
              <a
                href={buildTelUrl()}
                className="text-[#151515] hover:text-[#6b6b6b] transition-colors tabular-nums"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#6b6b6b] hover:text-[#151515] transition-colors pt-0.5"
              >
                <span>WhatsApp Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-[#6b6b6b]">
          <span>© 2026 {SITE_CONFIG.brand}. All rights reserved.</span>
          <span>Mumbai · Pune · Bengaluru · Ahmedabad · Goa</span>
        </div>
      </div>
    </footer>
  );
}
