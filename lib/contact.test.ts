import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactForm,
  buildWhatsAppUrl,
  buildMailtoUrl,
  buildTelUrl,
} from './contact';

test('validates required contact fields and email/phone formats', () => {
  const emptyErrors = validateContactForm({
    name: '',
    phone: '',
    email: '',
    city: '',
    projectType: 'Full Home',
    budget: '₹15L–₹30L',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const badFormatErrors = validateContactForm({
    name: 'Rohan',
    phone: '123',
    email: 'not-an-email',
    city: 'Mumbai',
    projectType: 'Full Home',
    budget: '₹15L–₹30L',
    message: 'Short',
  });
  assert.equal(badFormatErrors.name, undefined);
  assert.ok(badFormatErrors.phone);
  assert.ok(badFormatErrors.email);
  assert.ok(badFormatErrors.message);
});

test('passes valid form and constructs WhatsApp, mailto, and tel URLs', () => {
  const values = {
    name: 'Meera Kulkarni',
    phone: '+91 98201 11223',
    email: 'meera@example.com',
    city: 'Mumbai',
    projectType: 'Full Home Interiors',
    budget: '₹30L+',
    message: 'We are renovating a 3BHK apartment in Bandra this autumn.',
  };

  const errors = validateContactForm(values);
  assert.equal(Object.keys(errors).length, 0);

  const waUrl = buildWhatsAppUrl(values);
  assert.ok(waUrl.startsWith('https://wa.me/'));
  assert.ok(waUrl.includes(encodeURIComponent('Meera Kulkarni')));

  const mailUrl = buildMailtoUrl(values);
  assert.ok(mailUrl.startsWith('mailto:'));
  assert.ok(mailUrl.includes(encodeURIComponent('Full Home Interiors')));

  assert.ok(buildTelUrl().startsWith('tel:+'));
});
