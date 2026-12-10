import {
  DurationMinutes,
  SPA_ADDONS,
  SPA_INFO,
  SPA_TREATMENTS,
  SpaTreatment,
} from '../data/spaData';

export type TherapistGenderPreference = 'Wanita' | 'Pria' | 'Bebas';

export interface BookingFormInput {
  treatmentId: string;
  duration: DurationMinutes;
  addonIds: string[];
  therapistGender: TherapistGenderPreference;
  clientName: string;
  clientPhone: string;
  bookingDate: string;
  bookingTime: string;
  address: string;
}

export interface BookingSummary {
  treatment: SpaTreatment;
  baseMinutes: number;
  extraMinutes: number;
  totalMinutes: number;
  selectedAddons: Array<{ id: string; name: string; durationLabel: string }>;
}

export interface BookingValidationErrors {
  clientName?: string;
  clientPhone?: string;
  bookingDate?: string;
  bookingTime?: string;
  address?: string;
}

export function getTreatmentById(treatmentId: string): SpaTreatment {
  return SPA_TREATMENTS.find((item) => item.id === treatmentId) ?? SPA_TREATMENTS[0];
}

export function resolveValidDuration(
  treatment: SpaTreatment,
  requestedDuration: DurationMinutes
): DurationMinutes {
  if (treatment.availableDurations.includes(requestedDuration)) {
    return requestedDuration;
  }
  return treatment.popularDuration;
}

export function parseAddonExtraMinutes(durationLabel: string): number {
  const match = durationLabel.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

export function calculateBookingSummary(
  input: Pick<BookingFormInput, 'treatmentId' | 'duration' | 'addonIds'>
): BookingSummary {
  const treatment = getTreatmentById(input.treatmentId);
  const effectiveDuration = resolveValidDuration(treatment, input.duration);

  const uniqueAddonIds = Array.from(new Set(input.addonIds));
  const selectedAddons = SPA_ADDONS.filter((addon) => uniqueAddonIds.includes(addon.id)).map(
    (addon) => ({
      id: addon.id,
      name: addon.name,
      durationLabel: addon.durationLabel,
    })
  );

  const extraMinutes = selectedAddons.reduce(
    (sum, addon) => sum + parseAddonExtraMinutes(addon.durationLabel),
    0
  );

  return {
    treatment,
    baseMinutes: effectiveDuration,
    extraMinutes,
    totalMinutes: effectiveDuration + extraMinutes,
    selectedAddons,
  };
}

export function normalizeIndonesianPhone(phone: string): string {
  return phone.replace(/[\s\-().+]/g, '');
}

export function validateBookingForm(input: BookingFormInput): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (input.clientName.trim().length < 2) {
    errors.clientName = 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).';
  }

  const normalizedPhone = normalizeIndonesianPhone(input.clientPhone);
  if (!/^(08|628)\d{7,12}$/.test(normalizedPhone)) {
    errors.clientPhone =
      'Nomor WhatsApp tidak valid. Gunakan format Indonesia, misalnya 0858-8168-5215.';
  }

  if (!input.bookingDate.trim()) {
    errors.bookingDate = 'Pilih tanggal kedatangan terapis yang diinginkan.';
  }

  if (!input.bookingTime.trim()) {
    errors.bookingTime = 'Pilih jam kedatangan terapis.';
  }

  if (input.address.trim().length < 8) {
    errors.address =
      'Cantumkan alamat lengkap Home Service (jalan, nomor rumah, apartemen, atau hotel).';
  }

  return errors;
}

export function buildBookingCode(dateStr: string, clientName: string): string {
  const cleanDate = dateStr.replace(/-/g, '').slice(-4) || '0000';
  const initials =
    clientName
      .trim()
      .toUpperCase()
      .replace(/[^A-Z]/g, '')
      .slice(0, 3) || 'SPA';
  return `MLX-${cleanDate}-${initials}`;
}

export function buildWhatsAppMessage(input: BookingFormInput, bookingCode: string): string {
  const summary = calculateBookingSummary(input);

  const addonsText =
    summary.selectedAddons.length > 0
      ? summary.selectedAddons.map((item) => `- ${item.name} (${item.durationLabel})`).join('\n')
      : '- Tidak ada tambahan';

  return [
    `Halo *${SPA_INFO.brandName}*, saya ingin memesan layanan Home Service:`,
    ``,
    `Kode Referensi: *${bookingCode}*`,
    `Nama Tamu: ${input.clientName.trim()}`,
    `No. WhatsApp: ${input.clientPhone.trim()}`,
    `Layanan Utama: *${summary.treatment.name}* (${summary.baseMinutes} Menit)`,
    `Total Durasi Sesi: ${summary.totalMinutes} Menit`,
    `Perawatan Tambahan:`,
    addonsText,
    `Metode Layanan: Home Service (Khusus panggilan ke lokasi tamu)`,
    `Preferensi Terapis: ${input.therapistGender}`,
    `Jadwal Kedatangan: ${input.bookingDate} pukul ${input.bookingTime} WIB`,
    `Alamat Lengkap: ${input.address.trim()}`,
    ``,
    `Mohon konfirmasi ketersediaan jadwal terapis. Terima kasih.`,
  ].join('\n');
}

export function buildWhatsAppUrl(input: BookingFormInput, bookingCode: string): string {
  const message = buildWhatsAppMessage(input, bookingCode);
  return `https://wa.me/${SPA_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function generateStandaloneSpaHtml(): string {
  const treatmentRows = SPA_TREATMENTS.map((item) => {
    const durationText = item.availableDurations.map((d) => `${d} Menit`).join(' · ');
    return `
      <article class="card">
        <div class="meta">${item.code} · ${item.category} · ${item.aromaNote}</div>
        <h3>${item.name}</h3>
        <p class="subtitle">${item.subtitle}</p>
        <p>${item.description}</p>
        <div class="duration-row">
          <span>Pilihan Durasi: <strong>${durationText}</strong></span>
          <span>Layanan: <strong>Khusus Home Service</strong></span>
        </div>
      </article>`;
  }).join('\n');

  const addonItems = SPA_ADDONS.map(
    (addon) => `<li><strong>${addon.name}</strong> (${addon.durationLabel}) — ${addon.description}</li>`
  ).join('\n');

  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${SPA_INFO.brandName} — Katalog Layanan Home Service</title>
  <style>
    :root {
      --bg: #f6fafd;
      --surface: #e6f2fa;
      --card: #ffffff;
      --border: #c5ddf0;
      --ink: #0e2a47;
      --muted: #3e5c76;
      --accent: #0369a1;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.6;
    }
    .container { max-width: 1040px; margin: 0 auto; padding: 48px 24px; }
    header {
      background: linear-gradient(135deg, #e0f0fc 0%, #f5fafe 100%);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 40px;
      margin-bottom: 40px;
    }
    .kicker { font-size: 13px; color: var(--accent); font-weight: 600; margin-bottom: 10px; }
    h1 { font-family: Georgia, serif; font-size: 40px; margin: 0 0 12px; line-height: 1.15; }
    .lead { color: var(--muted); max-width: 68ch; margin: 0 0 24px; }
    .cta {
      display: inline-block;
      background: var(--accent);
      color: #ffffff;
      text-decoration: none;
      padding: 12px 24px;
      border-radius: 8px;
      font-weight: 600;
    }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 20px; }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px;
    }
    .meta { font-size: 12px; color: var(--muted); margin-bottom: 8px; }
    h3 { font-family: Georgia, serif; font-size: 24px; margin: 0 0 8px; }
    .subtitle { font-weight: 600; font-size: 14px; color: var(--accent); margin: 0 0 10px; }
    .duration-row {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid var(--surface);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 12px;
      font-size: 13px;
    }
    .addons {
      margin-top: 28px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px;
    }
    .addons h2 { font-family: Georgia, serif; margin-top: 0; font-size: 24px; }
    .addons ul { margin: 0; padding-left: 20px; color: var(--muted); }
    footer {
      margin-top: 40px;
      padding: 28px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      font-size: 14px;
      color: var(--muted);
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div class="kicker">${SPA_INFO.shortTagline} · ${SPA_INFO.operatingHours}</div>
      <h1>${SPA_INFO.brandName}</h1>
      <p class="lead">
        Layanan pijat dan spa mewah khusus panggilan ke rumah, apartemen, dan hotel (Home Service Only).
        Kami tidak menyediakan toko maupun kunjungan di tempat. Basis operasional: ${SPA_INFO.address}.
      </p>
      <a class="cta" href="https://wa.me/${SPA_INFO.whatsappDigits}">
        Reservasi WhatsApp: ${SPA_INFO.whatsappDisplay}
      </a>
    </header>
    <section class="grid">
      ${treatmentRows}
    </section>
    <section class="addons">
      <h2>Perawatan Tambahan</h2>
      <ul>
        ${addonItems}
      </ul>
    </section>
    <footer>
      <strong>${SPA_INFO.brandName}</strong><br />
      Basis Operasional Home Service: ${SPA_INFO.address}<br />
      WhatsApp Resmi: ${SPA_INFO.whatsappDisplay} · ${SPA_INFO.operatingHours}
    </footer>
  </div>
</body>
</html>`;
}
