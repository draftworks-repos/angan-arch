import { SITE_CONFIG } from './siteConfig';

export interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  city: string;
  projectType: string;
  budget: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (digits.length < 7 || digits.length > 15) {
    errors.phone = 'Enter a valid phone number (7–15 digits).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Tell us briefly about your space and timeline.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please add a few more details (at least 10 characters).';
  }

  return errors;
}

export function formatInquiryMessage(values: ContactFormValues): string {
  const lines = [
    `Hello ${SITE_CONFIG.brand},`,
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    values.city.trim() ? `City: ${values.city.trim()}` : null,
    values.projectType.trim() ? `Space: ${values.projectType.trim()}` : null,
    values.budget.trim() ? `Estimated budget: ${values.budget.trim()}` : null,
    '',
    'Project note:',
    values.message.trim(),
  ].filter((line): line is string => line !== null);

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  values?: ContactFormValues,
  customMessage?: string
): string {
  const text = values
    ? formatInquiryMessage(values)
    : customMessage ?? `Hello ${SITE_CONFIG.brand}, I would like to book a design visit.`;
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(values: ContactFormValues): string {
  const subject = `${SITE_CONFIG.brand} Inquiry — ${values.projectType.trim() || 'New Project'} (${values.name.trim()})`;
  const body = formatInquiryMessage(values);
  return `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildTelUrl(): string {
  return `tel:${SITE_CONFIG.contact.phoneE164}`;
}
