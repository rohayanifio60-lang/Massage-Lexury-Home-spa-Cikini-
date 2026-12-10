import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { SPA_IMAGES, SPA_INFO } from '../data/spaData';
import { SpaImage } from './SpaImage';

interface HeroSectionProps {
  onPrimaryAction: () => void;
}

const SERVICE_HIGHLIGHTS = [
  { label: 'Durasi Fleksibel', value: '60 – 120 Menit' },
  { label: 'Jam Operasional', value: '24 Jam / 7 Hari' },
  { label: 'Respons Terapis', value: '35 – 45 Menit' },
  { label: 'Model Layanan', value: '100% Home Service' },
];

export function HeroSection({ onPrimaryAction }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-b from-[#E5F2FC] via-[#EFF7FD] to-[#F6FAFD] border-b border-[#D5E7F5]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-10 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 6 columns: Editorial Typography & Single Dominant CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-medium text-[#0369A1] tracking-wide mb-3">
                {SPA_INFO.shortTagline} · Tidak Menyediakan Toko / Walk-In
              </p>

              <h1
                className="font-display font-semibold text-[#0B2540] leading-[1.06] tracking-tight mb-4"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)', textWrap: 'balance' }}
              >
                Ketenangan Spa Mewah di Kenyamanan Rumah Anda
              </h1>

              <p className="text-base text-[#355573] leading-relaxed max-w-xl mb-6">
                Massage Lexury Home Spa adalah layanan pijat dan spa mewah khusus panggilan ke
                rumah, apartemen, atau hotel (Home Service Only). Terapis bersertifikat kami hadir
                membawa minyak esensial chamomile pilihan, batu basalt hangat, dan linen katun
                steril tanpa Anda perlu keluar rumah.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                >
                  <span>Pesan Jadwal Home Service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={`https://wa.me/${SPA_INFO.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-[#0E2A47] bg-white/85 hover:bg-white border border-[#BDD7EC] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#0369A1]" aria-hidden="true" />
                  <span className="tabular-nums">WhatsApp {SPA_INFO.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            {/* Grounded Operational Hub Address */}
            <div className="mt-6 pt-4 border-t border-[#CEE2F2] flex items-start gap-2.5 text-sm text-[#3E5C76]">
              <MapPin className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Basis Operasional Home Service: {SPA_INFO.address}
              </span>
            </div>
          </div>

          {/* Right 6 columns: Dominant Sanctuary Photograph */}
          <div className="lg:col-span-6">
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#C4DDF0] bg-[#D9ECFA]">
              <SpaImage
                src={SPA_IMAGES.hero}
                alt="Penataan ruang terapi Massage Lexury Home Spa dengan ranjang linen lembut dan teh herbal"
                fallbackLabel="Sanctuary Spa — Khusus Home Service"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A2239]/80 via-[#0A2239]/35 to-transparent p-5 sm:p-6 text-white"
                aria-hidden="true"
              >
                <p className="text-xs font-medium text-[#BAE6FD]">
                  Layanan Panggilan Eksklusif · Linen Katun Segar &amp; Aromaterapi
                </p>
                <p className="font-display text-xl sm:text-2xl font-medium mt-0.5">
                  Khusus Home Service Area Menteng, Cikini &amp; Jakarta Pusat
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Highlight Strip below the split */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-6 border-t border-[#CEE2F2]">
          {SERVICE_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="bg-white/80 border border-[#D4E6F4] rounded-xl px-4 py-4 sm:px-5"
            >
              <div className="text-xs font-medium text-[#4A6B88]">{item.label}</div>
              <div className="mt-1 text-base sm:text-lg font-semibold text-[#0E2A47] tabular-nums">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
