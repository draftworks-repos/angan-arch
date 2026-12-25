'use client';

import { useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { ASSETS, SITE_CONFIG } from '@/lib/siteConfig';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '@/lib/contact';
import {
  ImageWipe,
  RevealHeading,
  SafeImage,
  SectionKicker,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { PillButton } from '@/components/PillButton';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  phone: '',
  email: '',
  city: '',
  projectType: 'Full Home Interiors',
  budget: '₹15L–₹30L',
  message: '',
};

const SPACE_TYPES = [
  'Full Home Interiors',
  'Modular & Custom Kitchen',
  'Boutique Workspace',
  'Bedroom or Living Room',
  'Lighting & Styling',
];

const BUDGET_BANDS = ['Under ₹15L', '₹15L–₹30L', '₹30L+'];

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedState, setSubmittedState] = useState<{
    channel: 'whatsapp' | 'email';
    url: string;
  } | null>(null);

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    next: ContactFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: next }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleDispatch = (channel: 'whatsapp' | 'email') => {
    const validation = validateContactForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setSubmittedState(null);
      return;
    }

    const url =
      channel === 'whatsapp' ? buildWhatsAppUrl(values) : buildMailtoUrl(values);

    setSubmittedState({ channel, url });

    if (channel === 'email') {
      window.location.href = url;
    } else {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="w-full bg-white pt-10 sm:pt-14 pb-24 sm:pb-32">
      <div className="studio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 sm:pb-14 border-b border-black/[0.08]">
          <div className="lg:col-span-8 flex flex-col items-start gap-4">
            <SectionKicker label="Contact" />
            <RevealHeading
              as="h1"
              immediate
              lines={['Start your', 'new project']}
              className="type-hero text-[#151515]"
            />
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="type-body text-[#6b6b6b]">
              Call, message us directly on WhatsApp, or share a few notes below to prepare your pre-filled inquiry.
            </p>
          </div>
        </div>

        <div className="pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Tall editorial photo + direct contact links */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <ImageWipe immediate className="w-full aspect-[4/4.9] rounded-[8px] bg-[#f8f8f7]">
              <SafeImage
                src={ASSETS.contact_tall}
                alt="Sunlit architectural corner at Angan & Arch"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </ImageWipe>

            <div className="flex flex-col divide-y divide-black/[0.08] border-y border-black/[0.08]">
              <a
                href={buildTelUrl()}
                className="group py-4 flex items-center justify-between gap-4 text-[#151515] hover:text-[#6b6b6b] transition-colors"
              >
                <span className="inline-flex items-center gap-3 text-[15px] font-medium">
                  <Phone className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </span>
                <span className="text-[13px] text-[#6b6b6b]">Call now</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 flex items-center justify-between gap-4 text-[#151515] hover:text-[#6b6b6b] transition-colors"
              >
                <span className="inline-flex items-center gap-3 text-[15px] font-medium">
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>WhatsApp Studio</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#6b6b6b]" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="group py-4 flex items-center justify-between gap-4 text-[#151515] hover:text-[#6b6b6b] transition-colors"
              >
                <span className="inline-flex items-center gap-3 text-[15px] font-medium break-all">
                  <Mail className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#6b6b6b]" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            <div className="text-[14px] text-[#6b6b6b] leading-relaxed">
              <p className="font-medium text-[#151515]">{SITE_CONFIG.brand} Studio</p>
              <p className="mt-1">
                {SITE_CONFIG.contact.addressLine1}, {SITE_CONFIG.contact.addressLine2}
              </p>
              <p className="mt-1">{SITE_CONFIG.contact.hours}</p>
            </div>
          </div>

          {/* Right: No-backend form opening WhatsApp or mailto */}
          <StaggerItem index={1} className="lg:col-span-7 bg-[#f8f8f7] rounded-[8px] p-6 sm:p-10 lg:p-12">
            <h2 className="font-display text-[clamp(2.2rem,3.6vw,3.4rem)] font-light leading-[0.98] text-[#151515]">
              Book a design visit
            </h2>
            <p className="mt-2.5 text-[15px] text-[#6b6b6b] max-w-[52ch]">
              No data is stored on a server. Submitting prepares your details directly in WhatsApp or your default email app.
            </p>

            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                handleDispatch('whatsapp');
              }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-name" className="text-[13px] font-medium text-[#151515]">
                  Full name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={values.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Aarav Sharma"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="h-12 px-4 rounded-[6px] bg-white text-[#151515] placeholder:text-[#6b6b6b]/60 text-[15px] border border-black/[0.1] focus:border-[#151515] focus:outline-none transition-colors"
                />
                {errors.name && (
                  <p id="contact-name-error" className="text-[13px] text-[#9b2c2c]">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-phone" className="text-[13px] font-medium text-[#151515]">
                  Phone / WhatsApp *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={values.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+91 98201 00000"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  className="h-12 px-4 rounded-[6px] bg-white text-[#151515] placeholder:text-[#6b6b6b]/60 text-[15px] border border-black/[0.1] focus:border-[#151515] focus:outline-none transition-colors"
                />
                {errors.phone && (
                  <p id="contact-phone-error" className="text-[13px] text-[#9b2c2c]">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-[13px] font-medium text-[#151515]">
                  Email address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="h-12 px-4 rounded-[6px] bg-white text-[#151515] placeholder:text-[#6b6b6b]/60 text-[15px] border border-black/[0.1] focus:border-[#151515] focus:outline-none transition-colors"
                />
                {errors.email && (
                  <p id="contact-email-error" className="text-[13px] text-[#9b2c2c]">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* City */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-city" className="text-[13px] font-medium text-[#151515]">
                  City
                </label>
                <input
                  id="contact-city"
                  type="text"
                  value={values.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="Mumbai"
                  className="h-12 px-4 rounded-[6px] bg-white text-[#151515] placeholder:text-[#6b6b6b]/60 text-[15px] border border-black/[0.1] focus:border-[#151515] focus:outline-none transition-colors"
                />
              </div>

              {/* Space Type */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-type" className="text-[13px] font-medium text-[#151515]">
                  Project scope
                </label>
                <select
                  id="contact-type"
                  value={values.projectType}
                  onChange={(e) => updateField('projectType', e.target.value)}
                  className="h-12 px-4 rounded-[6px] bg-white text-[#151515] text-[15px] border border-black/[0.1] focus:border-[#151515] focus:outline-none transition-colors"
                >
                  {SPACE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget */}
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-budget" className="text-[13px] font-medium text-[#151515]">
                  Estimated budget
                </label>
                <select
                  id="contact-budget"
                  value={values.budget}
                  onChange={(e) => updateField('budget', e.target.value)}
                  className="h-12 px-4 rounded-[6px] bg-white text-[#151515] text-[15px] border border-black/[0.1] focus:border-[#151515] focus:outline-none transition-colors"
                >
                  {BUDGET_BANDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="sm:col-span-2 flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-[13px] font-medium text-[#151515]">
                  About your space *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Share your carpet area, rooms you want redesigned, and preferred timeline."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="p-4 rounded-[6px] bg-white text-[#151515] placeholder:text-[#6b6b6b]/60 text-[15px] border border-black/[0.1] focus:border-[#151515] focus:outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" className="text-[13px] text-[#9b2c2c]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit actions */}
              <div className="sm:col-span-2 pt-2 flex flex-wrap items-center gap-3">
                <PillButton type="submit" label="Send on WhatsApp" variant="dark" />
                <PillButton
                  type="button"
                  label="Open in email"
                  variant="light"
                  onClick={() => handleDispatch('email')}
                />
              </div>

              {submittedState && (
                <div
                  role="status"
                  aria-live="polite"
                  className="sm:col-span-2 mt-2 p-4 rounded-[6px] bg-white border border-black/[0.08] text-[14px] text-[#151515] flex flex-col gap-1.5"
                >
                  <p className="font-medium">
                    Ready to send via {submittedState.channel === 'whatsapp' ? 'WhatsApp' : 'Email'}.
                  </p>
                  <p className="text-[#6b6b6b]">
                    If the app did not open automatically, use this direct link:{' '}
                    <a
                      href={submittedState.url}
                      target={submittedState.channel === 'whatsapp' ? '_blank' : undefined}
                      rel={submittedState.channel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                      className="text-[#151515] underline underline-offset-4 font-medium"
                    >
                      Open {submittedState.channel === 'whatsapp' ? 'WhatsApp message' : 'email draft'}
                    </a>
                  </p>
                </div>
              )}
            </form>
          </StaggerItem>
        </div>
      </div>
    </div>
  );
}
