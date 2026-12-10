import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Copy, Home, MessageCircle } from 'lucide-react';
import {
  DurationMinutes,
  SPA_ADDONS,
  SPA_INFO,
  SPA_TREATMENTS,
} from '../data/spaData';
import {
  BookingFormInput,
  BookingValidationErrors,
  TherapistGenderPreference,
  buildBookingCode,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateBookingSummary,
  getTreatmentById,
  resolveValidDuration,
  validateBookingForm,
} from '../utils/spaBooking';

interface BookingSectionProps {
  formState: BookingFormInput;
  onChange: (updater: (prev: BookingFormInput) => BookingFormInput) => void;
}

const TIME_SLOTS = [
  '00:00',
  '01:00',
  '02:00',
  '03:00',
  '04:00',
  '05:00',
  '06:00',
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
  '23:00',
];

export function BookingSection({ formState, onChange }: BookingSectionProps) {
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const summary = calculateBookingSummary(formState);

  const toggleAddon = (addonId: string) => {
    setConfirmedCode(null);
    onChange((prev) => {
      const exists = prev.addonIds.includes(addonId);
      return {
        ...prev,
        addonIds: exists
          ? prev.addonIds.filter((id) => id !== addonId)
          : [...prev.addonIds, addonId],
      };
    });
  };

  const updateField = <K extends keyof BookingFormInput>(key: K, value: BookingFormInput[K]) => {
    setConfirmedCode(null);
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    onChange((prev) => ({ ...prev, [key]: value }));
  };

  const handleTreatmentChange = (treatmentId: string) => {
    setConfirmedCode(null);
    const targetTreatment = getTreatmentById(treatmentId);
    onChange((prev) => ({
      ...prev,
      treatmentId,
      duration: resolveValidDuration(targetTreatment, prev.duration),
    }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateBookingForm(formState);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setConfirmedCode(null);
      return;
    }

    setErrors({});
    const code = buildBookingCode(formState.bookingDate, formState.clientName);
    setConfirmedCode(code);
  };

  const handleCopySummary = async () => {
    if (!confirmedCode) return;
    const text = buildWhatsAppMessage(formState, confirmedCode);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Clipboard fallback ignored cleanly if blocked
    }
  };

  const whatsappUrl = confirmedCode ? buildWhatsAppUrl(formState, confirmedCode) : '#';

  return (
    <section id="reservasi" className="py-16 sm:py-20 bg-[#E9F4FC] border-y border-[#CDE2F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#0369A1] mb-2">
            Penjadwalan Eksklusif Home Service
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A47] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Atur Sesi Home Spa Anda &amp; Konfirmasi via WhatsApp
          </h2>
          <p className="mt-2.5 text-base text-[#3E5C76]">
            Layanan ini khusus panggilan ke rumah, apartemen, atau hotel (tidak menyediakan toko).
            Pilih jenis terapi, durasi, dan jadwal kedatangan lalu kirim ringkasan ke WhatsApp resmi{' '}
            {SPA_INFO.whatsappDisplay}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-[#C7DFF1] rounded-2xl p-6 sm:p-8 space-y-6"
          >
            {/* 1. Treatment & Duration */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-treatment"
                  className="block text-sm font-semibold text-[#0E2A47] mb-1.5"
                >
                  Pilih Layanan Utama
                </label>
                <select
                  id="booking-treatment"
                  value={formState.treatmentId}
                  onChange={(e) => handleTreatmentChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8FBFE] border border-[#C4DCF0] rounded-lg text-[#0E2A47] focus:outline-none focus:border-[#0369A1]"
                >
                  {SPA_TREATMENTS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.code}. {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#0E2A47] mb-1.5">
                  Durasi Sesi
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {summary.treatment.availableDurations.map((dur: DurationMinutes) => (
                    <button
                      key={dur}
                      type="button"
                      onClick={() => updateField('duration', dur)}
                      className={`py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors tabular-nums cursor-pointer ${
                        summary.baseMinutes === dur
                          ? 'bg-[#0369A1] text-white border-[#0369A1]'
                          : 'bg-[#F8FBFE] text-[#1E4468] border-[#C4DCF0] hover:bg-[#EAF4FC]'
                      }`}
                    >
                      {dur}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Home Service Mode Notice & Therapist Preference */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-sm font-semibold text-[#0E2A47] mb-1.5">
                  Metode Layanan
                </span>
                <div className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium bg-[#EFF7FD] border border-[#C4DCF0] rounded-lg text-[#0E2A47]">
                  <Home className="w-4 h-4 text-[#0369A1] shrink-0" aria-hidden="true" />
                  <span>Khusus Home Service (Tanpa Toko)</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-gender"
                  className="block text-sm font-semibold text-[#0E2A47] mb-1.5"
                >
                  Preferensi Terapis
                </label>
                <select
                  id="booking-gender"
                  value={formState.therapistGender}
                  onChange={(e) =>
                    updateField('therapistGender', e.target.value as TherapistGenderPreference)
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8FBFE] border border-[#C4DCF0] rounded-lg text-[#0E2A47] focus:outline-none focus:border-[#0369A1]"
                >
                  <option value="Wanita">Terapis Wanita</option>
                  <option value="Pria">Terapis Pria</option>
                  <option value="Bebas">Sesuai Ketersediaan Terdekat</option>
                </select>
              </div>
            </div>

            {/* 3. Optional Add-ons (Duration only, zero prices) */}
            <div>
              <span className="block text-sm font-semibold text-[#0E2A47] mb-2">
                Perawatan Tambahan (Opsional)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SPA_ADDONS.map((addon) => {
                  const checked = formState.addonIds.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#EAF4FC] border-[#0369A1]'
                          : 'bg-[#F8FBFE] border-[#D3E5F4] hover:border-[#A8CCE8]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="mt-1 h-4 w-4 rounded border-[#8FB7D8] text-[#0369A1] focus:ring-[#0369A1]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-[#0E2A47]">{addon.name}</div>
                        <div className="text-xs text-[#4A6B88] tabular-nums">
                          Durasi {addon.durationLabel}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 4. Client Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E3EFF8]">
              <div>
                <label
                  htmlFor="client-name"
                  className="block text-sm font-semibold text-[#0E2A47] mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  id="client-name"
                  type="text"
                  value={formState.clientName}
                  onChange={(e) => updateField('clientName', e.target.value)}
                  placeholder="Contoh: Clarissa Wijaya"
                  aria-invalid={Boolean(errors.clientName)}
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FBFE] border rounded-lg text-[#0E2A47] focus:outline-none ${
                    errors.clientName
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#C4DCF0] focus:border-[#0369A1]'
                  }`}
                />
                {errors.clientName && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.clientName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="client-phone"
                  className="block text-sm font-semibold text-[#0E2A47] mb-1.5"
                >
                  Nomor WhatsApp Aktif
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  value={formState.clientPhone}
                  onChange={(e) => updateField('clientPhone', e.target.value)}
                  placeholder="Contoh: 0858-8168-5215"
                  aria-invalid={Boolean(errors.clientPhone)}
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FBFE] border rounded-lg text-[#0E2A47] tabular-nums focus:outline-none ${
                    errors.clientPhone
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#C4DCF0] focus:border-[#0369A1]'
                  }`}
                />
                {errors.clientPhone && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.clientPhone}
                  </p>
                )}
              </div>
            </div>

            {/* 5. Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-date"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0E2A47] mb-1.5"
                >
                  <Calendar className="w-4 h-4 text-[#0369A1]" aria-hidden="true" />
                  <span>Tanggal Kedatangan</span>
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={formState.bookingDate}
                  onChange={(e) => updateField('bookingDate', e.target.value)}
                  aria-invalid={Boolean(errors.bookingDate)}
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FBFE] border rounded-lg text-[#0E2A47] tabular-nums focus:outline-none ${
                    errors.bookingDate
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#C4DCF0] focus:border-[#0369A1]'
                  }`}
                />
                {errors.bookingDate && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.bookingDate}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-time"
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0E2A47] mb-1.5"
                >
                  <Clock className="w-4 h-4 text-[#0369A1]" aria-hidden="true" />
                  <span>Jam Kedatangan (WIB)</span>
                </label>
                <select
                  id="booking-time"
                  value={formState.bookingTime}
                  onChange={(e) => updateField('bookingTime', e.target.value)}
                  aria-invalid={Boolean(errors.bookingTime)}
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FBFE] border rounded-lg text-[#0E2A47] tabular-nums focus:outline-none ${
                    errors.bookingTime
                      ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                      : 'border-[#C4DCF0] focus:border-[#0369A1]'
                  }`}
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot} WIB
                    </option>
                  ))}
                </select>
                {errors.bookingTime && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                    {errors.bookingTime}
                  </p>
                )}
              </div>
            </div>

            {/* 6. Home Service Address (Always Required) */}
            <div>
              <label
                htmlFor="booking-address"
                className="block text-sm font-semibold text-[#0E2A47] mb-1.5"
              >
                Alamat Lengkap Home Service (Rumah / Apartemen / Hotel)
              </label>
              <textarea
                id="booking-address"
                rows={3}
                value={formState.address}
                onChange={(e) => updateField('address', e.target.value)}
                placeholder="Contoh: Apartemen Menteng Park Tower Diamond Lt. 12, Jl. Cikini Raya, Jakarta Pusat"
                aria-invalid={Boolean(errors.address)}
                className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FBFE] border rounded-lg text-[#0E2A47] focus:outline-none ${
                  errors.address
                    ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                    : 'border-[#C4DCF0] focus:border-[#0369A1]'
                }`}
              />
              {errors.address && (
                <p role="alert" className="mt-1 text-xs font-medium text-[#B91C1C]">
                  {errors.address}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 text-sm sm:text-base font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors cursor-pointer"
            >
              Buat Ringkasan Reservasi
            </button>
          </form>

          {/* Live Session Summary & Confirmation Panel (Zero Prices) */}
          <aside className="lg:col-span-5 space-y-5">
            <div
              data-testid="booking-summary-card"
              className="bg-white border border-[#C7DFF1] rounded-2xl p-6 sm:p-7"
            >
              <div className="text-xs font-semibold text-[#0369A1] mb-1">
                Ringkasan Sesi Home Service
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#0E2A47]">
                {summary.treatment.name}
              </h3>
              <p className="text-xs text-[#4A6B88] mt-1">
                {summary.treatment.category} · Aroma {summary.treatment.aromaNote}
              </p>

              <dl className="mt-6 space-y-3 text-sm border-t border-[#E4F0FA] pt-5">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#3E5C76]">Durasi Sesi Utama</dt>
                  <dd className="font-semibold text-[#0E2A47] tabular-nums">
                    {summary.baseMinutes} Menit
                  </dd>
                </div>

                {summary.selectedAddons.map((addon) => (
                  <div key={addon.id} className="flex items-center justify-between gap-4">
                    <dt className="text-[#3E5C76]">{addon.name}</dt>
                    <dd className="font-medium text-[#0E2A47] tabular-nums">
                      {addon.durationLabel}
                    </dd>
                  </div>
                ))}

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#D3E5F4]">
                  <dt className="font-semibold text-[#0E2A47]">Total Durasi Perawatan</dt>
                  <dd
                    data-testid="booking-total-duration"
                    className="text-2xl font-bold text-[#0E2A47] tabular-nums"
                  >
                    {summary.totalMinutes} Menit
                  </dd>
                </div>
              </dl>

              <div className="mt-5 pt-4 border-t border-[#E4F0FA] text-xs text-[#4A6B88] space-y-1.5">
                <div>
                  Metode:{' '}
                  <strong className="text-[#0E2A47]">
                    Home Service (Panggilan ke Lokasi Tamu · Tidak Ada Toko)
                  </strong>
                </div>
                <div>
                  Preferensi Terapis:{' '}
                  <strong className="text-[#0E2A47]">{formState.therapistGender}</strong>
                </div>
              </div>
            </div>

            {confirmedCode && (
              <div
                data-testid="booking-confirmation-card"
                role="status"
                className="bg-[#0E2A47] text-white rounded-2xl p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-center gap-2.5 text-[#7DD3FC]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold">Ringkasan Reservasi Siap Dikirim</span>
                </div>

                <div>
                  <div className="text-xs text-[#BAE6FD]">Kode Referensi Pemesanan</div>
                  <div className="text-xl font-bold tracking-wide tabular-nums mt-0.5">
                    {confirmedCode}
                  </div>
                </div>

                <p className="text-sm text-[#D7ECFB] leading-relaxed">
                  Tamu <strong className="text-white">{formState.clientName}</strong> pada{' '}
                  <strong className="text-white tabular-nums">
                    {formState.bookingDate} · {formState.bookingTime} WIB
                  </strong>{' '}
                  dengan total durasi{' '}
                  <strong className="text-white tabular-nums">
                    {summary.totalMinutes} Menit
                  </strong>{' '}
                  (Home Service).
                </p>

                <div className="flex flex-col gap-2.5 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-semibold bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#082038] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Kirim via WhatsApp ({SPA_INFO.whatsappDisplay})</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 text-sm font-medium border border-[#3B648C] hover:bg-[#163B61] text-white rounded-lg transition-colors cursor-pointer"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{copiedMessage ? 'Detail Pesanan Tersalin' : 'Salin Detail Pesanan'}</span>
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
