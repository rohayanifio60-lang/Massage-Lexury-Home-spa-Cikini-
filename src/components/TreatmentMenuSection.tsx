import { Check, Plus } from 'lucide-react';
import {
  DurationMinutes,
  SPA_ADDONS,
  SPA_TREATMENTS,
  SpaTreatment,
  TREATMENT_CATEGORIES,
  TreatmentCategory,
} from '../data/spaData';
import { resolveValidDuration } from '../utils/spaBooking';
import { SpaImage } from './SpaImage';

interface TreatmentMenuSectionProps {
  activeCategory: TreatmentCategory;
  onCategoryChange: (cat: TreatmentCategory) => void;
  previewDuration: DurationMinutes;
  onPreviewDurationChange: (dur: DurationMinutes) => void;
  selectedTreatmentId: string;
  selectedAddonIds: string[];
  onSelectTreatment: (treatment: SpaTreatment, duration: DurationMinutes) => void;
  onToggleAddon: (addonId: string) => void;
}

const DURATION_OPTIONS: DurationMinutes[] = [60, 90, 120];

export function TreatmentMenuSection({
  activeCategory,
  onCategoryChange,
  previewDuration,
  onPreviewDurationChange,
  selectedTreatmentId,
  selectedAddonIds,
  onSelectTreatment,
  onToggleAddon,
}: TreatmentMenuSectionProps) {
  const filteredTreatments =
    activeCategory === 'Semua'
      ? SPA_TREATMENTS
      : SPA_TREATMENTS.filter((item) => item.category === activeCategory);

  return (
    <section id="layanan" className="py-16 sm:py-20 bg-[#F6FAFD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#0369A1] mb-2">
              Katalog Perawatan Eksklusif Home Service
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A47] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Pilihan Terapi Pijat &amp; Perawatan Tubuh
            </h2>
            <p className="mt-2.5 text-base text-[#3E5C76] max-w-2xl">
              Seluruh sesi dilaksanakan langsung di rumah, apartemen, atau hotel Anda dengan
              perlengkapan linen higienis dan minyak esensial pilihan. Tidak menyediakan toko
              maupun kunjungan di tempat.
            </p>
          </div>

          {/* Interactive Duration Switcher */}
          <div className="shrink-0">
            <span className="block text-xs font-medium text-[#4A6B88] mb-1.5">
              Filter Durasi Pilihan:
            </span>
            <div
              role="group"
              aria-label="Pilih durasi sesi terapi"
              className="inline-flex items-center gap-1 p-1 bg-[#E4F1FA] border border-[#C6DFF1] rounded-lg"
            >
              {DURATION_OPTIONS.map((dur) => (
                <button
                  key={dur}
                  type="button"
                  onClick={() => onPreviewDurationChange(dur)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    previewDuration === dur
                      ? 'bg-[#0369A1] text-white'
                      : 'text-[#1E4468] hover:bg-white/70'
                  }`}
                >
                  {dur} Menit
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Segmented Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori layanan spa"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-8"
        >
          {TREATMENT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0E2A47] text-white border-[#0E2A47]'
                    : 'bg-white text-[#2E5070] border-[#C9E0F2] hover:bg-[#EAF4FC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Treatment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTreatments.map((item, idx) => {
            const isSelected = item.id === selectedTreatmentId;
            const resolvedDuration = resolveValidDuration(item, previewDuration);
            const isOddLastCard =
              filteredTreatments.length % 2 === 1 && idx === filteredTreatments.length - 1;

            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white overflow-hidden transition-colors duration-150 ${
                  isSelected ? 'border-[#0369A1] ring-1 ring-[#0369A1]' : 'border-[#CDE2F2]'
                } ${isOddLastCard ? 'md:col-span-2' : ''}`}
              >
                <div className={isOddLastCard ? 'grid grid-cols-1 md:grid-cols-12 flex-1' : ''}>
                  {item.image ? (
                    <div
                      className={`overflow-hidden bg-[#E5F2FC] border-[#DCEBF7] ${
                        isOddLastCard
                          ? 'md:col-span-5 aspect-[16/9] md:aspect-auto md:h-full border-b md:border-b-0 md:border-r'
                          : 'aspect-[16/9] w-full border-b'
                      }`}
                    >
                      <SpaImage
                        src={item.image}
                        alt={item.imageAlt || item.name}
                        fallbackLabel={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className={`overflow-hidden bg-gradient-to-br from-[#E2F0FB] via-[#EEF6FD] to-[#D4E9F8] border-[#DCEBF7] relative flex flex-col justify-between p-6 ${
                        isOddLastCard
                          ? 'md:col-span-5 aspect-[16/9] md:aspect-auto md:h-full border-b md:border-b-0 md:border-r'
                          : 'aspect-[16/9] w-full border-b'
                      }`}
                    >
                      <svg
                        viewBox="0 0 400 225"
                        className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M0 170 Q 110 120 210 165 T 400 140 L 400 225 L 0 225 Z"
                          fill="#CBE3F6"
                        />
                        <path
                          d="M0 195 Q 140 155 260 190 T 400 175 L 400 225 L 0 225 Z"
                          fill="#B8D8F2"
                        />
                        <circle cx="330" cy="56" r="46" fill="#FFFFFF" opacity="0.45" />
                      </svg>
                      <div className="relative flex items-center justify-between text-xs font-medium text-[#0369A1]">
                        <span>{item.category}</span>
                        <span className="font-display text-lg font-semibold text-[#0E2A47] tabular-nums">
                          {item.code}
                        </span>
                      </div>
                      <div className="relative">
                        <div className="text-xs text-[#3E5C76] mb-1">Aroma Khas</div>
                        <div className="font-display text-2xl font-semibold text-[#0E2A47]">
                          {item.aromaNote}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className={`p-6 ${isOddLastCard ? 'md:col-span-7 flex flex-col justify-center' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A6B88] mb-2">
                      <span className="font-semibold text-[#0369A1] tabular-nums">{item.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {item.availableDurations.map((d) => `${d} Menit`).join(' / ')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.audience}</span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#0E2A47] leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#0369A1]">{item.subtitle}</p>
                    <p className="mt-3 text-sm text-[#3E5C76] leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-[#284764]">
                      {item.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#F1F8FD] border-t border-[#DCEBF7] flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#4A6B88]">Pilihan Durasi Tersedia</div>
                    <div className="text-base font-semibold text-[#0E2A47] tabular-nums">
                      {item.availableDurations.map((d) => `${d} Menit`).join(' · ')}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTreatment(item, resolvedDuration)}
                    className={`px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#0E2A47] text-white hover:bg-[#173B61]'
                        : 'bg-[#0369A1] text-white hover:bg-[#075985]'
                    }`}
                  >
                    {isSelected ? 'Terpilih untuk Reservasi' : 'Pilih Terapi'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complementary Add-On Treatments matching photo */}
        <div className="mt-10 pt-10 border-t border-[#D4E6F4]">
          <div className="mb-5">
            <p className="text-xs font-semibold text-[#0369A1] mb-1">Perawatan Tambahan</p>
            <h3 className="font-display text-2xl font-semibold text-[#0E2A47]">
              Pelengkap Sesi Face Acupressure &amp; Body Scrub
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SPA_ADDONS.map((addon) => {
              const active = selectedAddonIds.includes(addon.id);
              return (
                <div
                  key={addon.id}
                  className={`rounded-2xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                    active ? 'bg-[#EAF4FC] border-[#0369A1]' : 'bg-white border-[#CDE2F2]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-medium text-[#0369A1] tabular-nums">
                      Durasi {addon.durationLabel}
                    </div>
                    <h4 className="font-display text-xl font-semibold text-[#0E2A47] mt-0.5">
                      {addon.name}
                    </h4>
                    <p className="mt-1 text-sm text-[#3E5C76]">{addon.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleAddon(addon.id)}
                    className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#0E2A47] text-white border-[#0E2A47]'
                        : 'bg-[#EFF7FD] text-[#0E2A47] border-[#BDD7EC] hover:bg-[#DFEEF9]'
                    }`}
                  >
                    {active ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Ditambahkan</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 text-[#0369A1]" aria-hidden="true" />
                        <span>Tambah ke Sesi</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
