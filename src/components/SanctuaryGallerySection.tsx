import { CLIENT_TESTIMONIALS, SPA_IMAGES } from '../data/spaData';
import { SpaImage } from './SpaImage';

const GALLERY_ITEMS = [
  {
    src: SPA_IMAGES.homeSetup,
    alt: 'Penataan tempat tidur pijat lengkap dengan diffuser dan teh jahe di kamar rumah klien',
    title: 'Setup Home Spa Berstandar Suite Hotel',
    caption: 'Matras ergonomis, linen katun lembut steril, dan diffuser aroma siap dalam 10 menit.',
    spanClass: 'md:col-span-2 aspect-[16/10]',
  },
  {
    src: SPA_IMAGES.aromatherapy,
    alt: 'Tiga botol minyak esensial chamomile kaca buram dan handuk gulung lembut',
    title: 'Minyak Esensial Perasan Dingin',
    caption: 'Racikan Chamomile, Lavender & Bergamot aman untuk kulit sensitif.',
    spanClass: 'md:col-span-1 aspect-[4/3] md:aspect-auto',
  },
  {
    src: SPA_IMAGES.hotStone,
    alt: 'Batu basalt hangat di atas meja kayu bersama mangkuk keramik berisi garam laut',
    title: 'Batu Basalt & Garam Laut Mineral',
    caption: 'Suhu batu terjaga stabil untuk melemaskan simpul otot punggung.',
    spanClass: 'md:col-span-1 aspect-[4/3]',
  },
  {
    src: SPA_IMAGES.lulur,
    alt: 'Lulur rempah tradisional dalam mangkuk keramik bersama bunga melati',
    title: 'Lulur Rempah Segar Keraton',
    caption: 'Diracik baru setiap hari dari kunyit putih, melati, dan susu murni.',
    spanClass: 'md:col-span-2 aspect-[16/9] md:aspect-[21/10]',
  },
];

const PROOF_METRICS = [
  { metric: '4.9 / 5.0', detail: 'Rata-rata kepuasan dari 1.240+ sesi di Jakarta Pusat' },
  { metric: '100%', detail: 'Linen & handuk katun lembut disterilkan setiap pergantian tamu' },
  { metric: 'Home Service', detail: 'Layanan panggilan eksklusif tanpa toko maupun walk-in' },
];

export function SanctuaryGallerySection() {
  return (
    <section id="galeri" className="py-16 sm:py-20 bg-[#ECF5FC] border-y border-[#D4E6F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#0369A1] mb-2">
            Galeri Suasana &amp; Perlengkapan Premium
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold text-[#0E2A47] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Atmosfer Tenang yang Dibawa Langsung ke Ruang Anda
          </h2>
          <p className="mt-2.5 text-base text-[#3E5C76]">
            Setiap perlengkapan kami tata rapi dengan linen bersih dan aroma botani lembut untuk
            menciptakan suasana istirahat seketika langsung di kamar atau apartemen Anda.
          </p>
        </div>

        {/* Asymmetric Visual Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.title}
              className={`relative rounded-2xl overflow-hidden border border-[#C3DCF0] bg-[#D9ECFA] ${item.spanClass}`}
            >
              <SpaImage
                src={item.src}
                alt={item.alt}
                fallbackLabel={item.title}
                className="w-full h-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#092138]/85 via-[#092138]/45 to-transparent p-5 text-white">
                <div className="font-display text-xl font-semibold leading-snug">{item.title}</div>
                <p className="mt-1 text-xs sm:text-sm text-[#E0F2FE] leading-relaxed">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Adjacent Quantified Proof + Testimonials */}
        <div className="mt-14 pt-12 border-t border-[#CCE0F1]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {PROOF_METRICS.map((item) => (
              <div
                key={item.detail}
                className="bg-white border border-[#CDE2F2] rounded-xl px-6 py-5"
              >
                <div className="font-display text-3xl font-bold text-[#0369A1] tabular-nums">
                  {item.metric}
                </div>
                <p className="mt-1.5 text-sm text-[#355573]">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CLIENT_TESTIMONIALS.map((review) => (
              <article
                key={review.id}
                className="bg-white border border-[#CDE2F2] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-medium text-[#0369A1] mb-2">
                    {review.treatmentUsed}
                  </div>
                  <p className="text-xs text-[#547390] mb-2">Keluhan awal: {review.beforeNote}</p>
                  <p className="text-sm text-[#0E2A47] leading-relaxed">“{review.outcomeNote}”</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E6F2FA]">
                  <div className="text-sm font-semibold text-[#0E2A47]">{review.name}</div>
                  <div className="text-xs text-[#4A6B88]">{review.area}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
