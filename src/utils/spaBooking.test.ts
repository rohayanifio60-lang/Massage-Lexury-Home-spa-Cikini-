import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBookingCode,
  buildWhatsAppUrl,
  calculateBookingSummary,
  generateStandaloneSpaHtml,
  resolveValidDuration,
  validateBookingForm,
  getTreatmentById,
  type BookingFormInput,
} from './spaBooking';

test('calculateBookingSummary computes total duration across main treatment and add-ons without prices', () => {
  const summary = calculateBookingSummary({
    treatmentId: 'aromatherapy-massage',
    duration: 90,
    addonIds: ['face-acupressure', 'body-scrub'],
  });

  assert.equal(summary.baseMinutes, 90);
  assert.equal(summary.extraMinutes, 60);
  assert.equal(summary.totalMinutes, 150);
  assert.equal(summary.selectedAddons.length, 2);
});

test('resolveValidDuration falls back to popularDuration when treatment only supports 60 or 90 minutes', () => {
  const reflexology = getTreatmentById('foot-reflexology');
  assert.equal(resolveValidDuration(reflexology, 120), 60);
  assert.equal(resolveValidDuration(reflexology, 90), 90);
});

test('validateBookingForm rejects empty name, malformed WhatsApp number, and missing Home Service address', () => {
  const invalid: BookingFormInput = {
    treatmentId: 'body-massage',
    duration: 90,
    addonIds: [],
    therapistGender: 'Wanita',
    clientName: 'A',
    clientPhone: '1234',
    bookingDate: '',
    bookingTime: '',
    address: 'Cikini',
  };

  const errors = validateBookingForm(invalid);
  assert.ok(errors.clientName);
  assert.ok(errors.clientPhone);
  assert.ok(errors.bookingDate);
  assert.ok(errors.bookingTime);
  assert.ok(errors.address);
});

test('validateBookingForm accepts complete Home Service reservation input', () => {
  const valid: BookingFormInput = {
    treatmentId: 'swedish-massage',
    duration: 120,
    addonIds: ['body-scrub'],
    therapistGender: 'Bebas',
    clientName: 'Clarissa Wijaya',
    clientPhone: '0858-8168-5215',
    bookingDate: '2026-12-15',
    bookingTime: '14:00',
    address: 'Apartemen Menteng Park Tower Diamond Lt. 12 Cikini',
  };

  const errors = validateBookingForm(valid);
  assert.deepEqual(errors, {});
});

test('buildWhatsAppUrl points to official 0858-8168-5215 number and includes new treatment names without prices', () => {
  const input: BookingFormInput = {
    treatmentId: 'deep-tissue-massage',
    duration: 120,
    addonIds: ['face-acupressure'],
    therapistGender: 'Wanita',
    clientName: 'Nadia Sari',
    clientPhone: '081299887766',
    bookingDate: '2026-12-18',
    bookingTime: '23:00',
    address: 'Jl. Teuku Umar No.18 Menteng Jakarta Pusat',
  };

  const code = buildBookingCode(input.bookingDate, input.clientName);
  const url = buildWhatsAppUrl(input, code);
  const decoded = decodeURIComponent(url);

  assert.ok(url.startsWith('https://wa.me/6285881685215?text='));
  assert.ok(decoded.includes('Deep Tissue Massage'));
  assert.ok(decoded.includes('Face Acupressure'));
  assert.ok(!decoded.includes('Rp'));
});

test('generateStandaloneSpaHtml outputs all new menu treatments without prices, studio, or light-blue text', () => {
  const html = generateStandaloneSpaHtml();
  assert.ok(html.startsWith('<!doctype html>'));
  assert.ok(html.includes('Body Massage'));
  assert.ok(html.includes('Swedish Massage'));
  assert.ok(html.includes('Aromatherapy Massage'));
  assert.ok(html.includes('Deep Tissue Massage'));
  assert.ok(html.includes('Foot Reflexology'));
  assert.ok(html.includes('Face Acupressure'));
  assert.ok(html.includes('Body Scrub'));
  assert.ok(html.includes('24 Jam / 7 Hari'));
  assert.ok(!html.includes('Rp'));
  assert.ok(!html.toLowerCase().includes('biru muda'));
  assert.ok(!html.toLowerCase().includes('studio'));
});
