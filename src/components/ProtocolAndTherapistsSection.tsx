import { HOME_SPA_PROTOCOL, THERAPISTS } from '../data/spaData';
import { TherapistGenderPreference } from '../utils/spaBooking';

interface ProtocolAndTherapistsSectionProps {
  selectedGender: TherapistGenderPreference;
  onSelectTherapistGender: (gender: TherapistGenderPreference) => void;
}

export function ProtocolAndTherapistsSection({
  selectedGender,
  onSelectTherapistGender,
}: ProtocolAndTherapistsSectionProps) {
  return (
    <section id="terapis" className="py-16 sm:py-20 bg-[#F6FAFD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 4-Step Editorial Protocol */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#0369A1] mb-2">Standar Layanan &amp; Higienitas</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A47] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Empat Tahap Protokol Home Spa Tanpa Repot
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOME_SPA_PROTOCOL.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#CDE2F2] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-display text-3xl font-semibold text-[#0369A1] tabular-nums mb-3">
                    {item.step}.
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0E2A47] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#3E5C76] leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certified Therapist Roster */}
        <div className="pt-12 border-t border-[#D4E6F4]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-[#0369A1] mb-2">
                Tim Praktisi Berlisensi Resmi
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A47] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Terapis Berpengalaman &amp; Terlatih
              </h2>
            </div>
            <p className="text-sm text-[#3E5C76] max-w-md">
              Semua terapis telah melewati verifikasi latar belakang, pelatihan teknik anatomi otot,
              dan evaluasi kebersihan berkala.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {THERAPISTS.map((therapist) => {
              const isPreferred = selectedGender === therapist.gender;
              return (
                <article
                  key={therapist.id}
                  className="bg-white border border-[#CDE2F2] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4A6B88] mb-3">
                      <span>Terapis {therapist.gender}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {therapist.experienceYears} Tahun Pengalaman
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#0E2A47]">
                      {therapist.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#0369A1]">{therapist.specialty}</p>
                    <p className="mt-3 text-xs text-[#3E5C76]">{therapist.certification}</p>
                    <p className="mt-1 text-xs font-medium text-[#284764]">
                      {therapist.availability}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTherapistGender(therapist.gender)}
                    className={`mt-6 w-full py-2.5 px-4 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                      isPreferred
                        ? 'bg-[#0E2A47] text-white border-[#0E2A47]'
                        : 'bg-[#EFF7FD] text-[#0E2A47] border-[#BDD7EC] hover:bg-[#DFEEF9]'
                    }`}
                  >
                    {isPreferred
                      ? `Preferensi Terapis ${therapist.gender} Aktif`
                      : `Pilih Terapis ${therapist.gender}`}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
