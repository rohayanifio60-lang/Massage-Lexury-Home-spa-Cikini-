import { useState } from 'react';
import { Check, Clock, Copy, Download, Info, MapPin, Phone } from 'lucide-react';
import { SPA_INFO } from '../data/spaData';
import { generateStandaloneSpaHtml } from '../utils/spaBooking';

export function LocationFooter() {
  const [addressCopied, setAddressCopied] = useState(false);
  const [htmlDownloaded, setHtmlDownloaded] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SPA_INFO.address);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2500);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const handleDownloadHtml = () => {
    const htmlContent = generateStandaloneSpaHtml();
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'massage-lexury-home-spa.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setHtmlDownloaded(true);
    setTimeout(() => setHtmlDownloaded(false), 3000);
  };

  return (
    <>
      <section id="lokasi" className="py-16 sm:py-20 bg-[#F6FAFD]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Operational Hub & Home Service Only Policy */}
            <div className="lg:col-span-6 bg-white border border-[#CDE2F2] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#0369A1] mb-2">
                  Pusat Operasional Home Service · Jakarta Pusat
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#0E2A47] mb-6">
                  Khusus Layanan Panggilan ke Lokasi Anda
                </h2>

                <div className="space-y-5 text-sm text-[#355573]">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-[#0369A1] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#0E2A47] mb-1">
                        Kebijakan Layanan Home Service
                      </div>
                      <p className="leading-relaxed">
                        {SPA_INFO.brandName} beroperasi secara eksklusif sebagai layanan panggilan
                        ke rumah, apartemen, dan hotel. Kami tidak menyediakan toko maupun layanan
                        kunjungan langsung di tempat.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#0369A1] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#0E2A47] mb-1">
                        Alamat Basis Operasional Terapis
                      </div>
                      <p className="leading-relaxed">{SPA_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#0369A1] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#0E2A47] mb-1">
                        WhatsApp &amp; Reservasi Cepat
                      </div>
                      <a
                        href={`https://wa.me/${SPA_INFO.whatsappDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold text-[#0369A1] hover:underline tabular-nums"
                      >
                        {SPA_INFO.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#0369A1] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#0E2A47] mb-1">
                        Jam Operasional &amp; Area Jangkauan
                      </div>
                      <p className="tabular-nums">{SPA_INFO.operatingHours}</p>
                      <p className="mt-0.5 text-xs text-[#4A6B88]">{SPA_INFO.coverageArea}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E3EFF8] flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${SPA_INFO.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Hubungi WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0E2A47] bg-[#EFF7FD] hover:bg-[#DFEEF9] border border-[#BDD7EC] rounded-lg transition-colors cursor-pointer"
                >
                  {addressCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#0369A1]" aria-hidden="true" />
                      <span>Alamat Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#0369A1]" aria-hidden="true" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Clean Coverage Schematic for Cikini Menteng Home Service Dispatch */}
            <div className="lg:col-span-6 bg-[#E5F2FC] border border-[#C5DDF0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-[#0369A1] mb-1">
                  Area Jangkauan Home Service · Jakarta Pusat
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#0E2A47]">
                  Basis Cikini Raya No.105 · Keberangkatan Terapis
                </h3>
                <p className="mt-1 text-xs text-[#4A6B88]">
                  Terapis diberangkatkan langsung dari kawasan Cikini – Menteng menuju rumah,
                  apartemen, maupun hotel Anda di seluruh Jakarta Pusat.
                </p>
              </div>

              <div className="my-6 rounded-xl bg-white border border-[#C7DFF1] p-4">
                <svg
                  viewBox="0 0 560 240"
                  role="img"
                  aria-label="Peta jangkauan keberangkatan terapis Home Service dari Jl. Cikini Raya No.105, Menteng"
                  className="w-full h-auto"
                >
                  <rect width="560" height="240" rx="10" fill="#F3F9FE" />
                  {/* Grid roads */}
                  <path d="M 40 60 H 520" stroke="#D2E6F6" strokeWidth="10" strokeLinecap="round" />
                  <path d="M 30 165 H 530" stroke="#CBE2F4" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 150 20 V 220" stroke="#D2E6F6" strokeWidth="10" strokeLinecap="round" />
                  {/* Main Cikini Raya avenue */}
                  <path d="M 290 15 V 225" stroke="#93C5FD" strokeWidth="18" strokeLinecap="round" />
                  <path d="M 290 15 V 225" stroke="#E0F2FE" strokeWidth="2" strokeDasharray="8 6" />
                  <path d="M 425 20 V 220" stroke="#D2E6F6" strokeWidth="10" strokeLinecap="round" />

                  {/* Neighborhood labels */}
                  <text x="64" y="48" fill="#4A6B88" fontSize="11" fontWeight="600">
                    Area Menteng &amp; Cut Mutia
                  </text>
                  <text x="58" y="150" fill="#4A6B88" fontSize="11" fontWeight="600">
                    Area Raden Saleh
                  </text>
                  <text x="312" y="34" fill="#0369A1" fontSize="12" fontWeight="700">
                    Koridor Cikini Raya
                  </text>

                  {/* Landmarks */}
                  <rect x="348" y="122" width="142" height="32" rx="6" fill="#E6F2FA" stroke="#B6D6EE" />
                  <text x="419" y="142" textAnchor="middle" fill="#1E4976" fontSize="11" fontWeight="600">
                    Area Gondangdia
                  </text>

                  <rect x="64" y="182" width="128" height="32" rx="6" fill="#E6F2FA" stroke="#B6D6EE" />
                  <text x="128" y="202" textAnchor="middle" fill="#1E4976" fontSize="11" fontWeight="600">
                    Area Thamrin Pusat
                  </text>

                  {/* Dispatch Hub Pin */}
                  <circle cx="290" cy="122" r="20" fill="#BAE6FD" opacity="0.7" />
                  <circle cx="290" cy="122" r="9" fill="#0369A1" stroke="#FFFFFF" strokeWidth="3" />
                  <rect x="174" y="68" width="232" height="30" rx="6" fill="#0E2A47" />
                  <text x="290" y="87" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                    Basis Home Service No.105 (Non-Toko)
                  </text>
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#C7DFF1]">
                <div className="text-xs text-[#3E5C76]">
                  Butuh versi file HTML mandiri untuk arsip atau katalog offline?
                </div>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0E2A47] bg-white hover:bg-[#F0F7FC] border border-[#B2D2EA] rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#0369A1]" aria-hidden="true" />
                  <span>
                    {htmlDownloaded ? 'File HTML Terunduh' : 'Unduh Versi HTML (.html)'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#0E2A47] text-[#D7ECFB] border-t border-[#1D4369]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-2xl font-semibold text-white">
              {SPA_INFO.brandName}
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#A9CCE8] max-w-xl">
              Khusus Layanan Home Service (Tidak Menyediakan Toko) · {SPA_INFO.address} · WhatsApp{' '}
              {SPA_INFO.whatsappDisplay}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#layanan" className="hover:text-white transition-colors">
              Layanan
            </a>
            <a href="#galeri" className="hover:text-white transition-colors">
              Galeri
            </a>
            <a href="#terapis" className="hover:text-white transition-colors">
              Terapis
            </a>
            <a href="#reservasi" className="hover:text-white transition-colors">
              Reservasi
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
