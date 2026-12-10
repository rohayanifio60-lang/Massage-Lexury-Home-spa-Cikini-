export type TreatmentCategory = 'Semua' | 'Pijat Relaksasi' | 'Terapi Kesehatan';

export type DurationMinutes = 60 | 90 | 120;

export interface SpaTreatment {
  id: string;
  code: string;
  name: string;
  category: Exclude<TreatmentCategory, 'Semua'>;
  subtitle: string;
  description: string;
  aromaNote: string;
  audience: string;
  availableDurations: DurationMinutes[];
  popularDuration: DurationMinutes;
  image?: string;
  imageAlt?: string;
  benefits: string[];
}

export interface SpaAddon {
  id: string;
  name: string;
  durationLabel: string;
  description: string;
}

export interface TherapistProfile {
  id: string;
  name: string;
  specialty: string;
  experienceYears: number;
  certification: string;
  gender: 'Wanita' | 'Pria';
  availability: string;
}

export interface ClientTestimonial {
  id: string;
  name: string;
  area: string;
  treatmentUsed: string;
  beforeNote: string;
  outcomeNote: string;
}

export const SPA_IMAGES = {
  hero: '/src/assets/images/hero_luxury_blue_spa_1796914410631.jpg',
  aromatherapy: '/src/assets/images/treatment_aromatherapy_blue_1796914410855.jpg',
  hotStone: '/src/assets/images/treatment_hotstone_spa_1796914408398.jpg',
  lulur: '/src/assets/images/treatment_lulur_scrub_1796914410275.jpg',
  homeSetup: '/src/assets/images/sanctuary_home_setup_1796914410494.jpg',
} as const;

export const SPA_INFO = {
  brandName: 'Massage Lexury Home Spa',
  shortTagline: 'Cikini, Menteng · Jakarta Pusat · Khusus Home Service',
  servicePolicyNote:
    'Layanan eksklusif panggilan ke rumah, apartemen, atau hotel (tidak menyediakan toko maupun kunjungan walk-in).',
  address:
    'Jl. Cikini Raya No.105, RT.10/RW.4, Cikini, Kec. Menteng, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10330',
  whatsappDisplay: '0858-8168-5215',
  whatsappDigits: '6285881685215',
  operatingHours: 'Buka 24 Jam / 7 Hari',
  coverageArea: 'Menteng, Cikini, Gondangdia, Thamrin, Senen & Jakarta Pusat',
} as const;

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  'Semua',
  'Pijat Relaksasi',
  'Terapi Kesehatan',
];

export const SPA_TREATMENTS: SpaTreatment[] = [
  {
    id: 'body-massage',
    code: '01',
    name: 'Body Massage',
    category: 'Pijat Relaksasi',
    subtitle: 'Pijat seluruh tubuh untuk memulihkan kebugaran dan meredakan rasa lelah',
    description:
      'Sesi pijat seluruh tubuh dengan teknik tekanan seimbang dari bahu hingga ujung kaki. Cocok untuk mengembalikan energi tubuh setelah aktivitas padat langsung di kenyamanan rumah Anda.',
    aromaNote: 'Minyak Pijat Hangat Alami',
    audience: 'Pria & Wanita',
    availableDurations: [90, 120],
    popularDuration: 90,
    image: SPA_IMAGES.homeSetup,
    imageAlt: 'Penataan tempat tidur spa home service dengan linen lembut dan lilin aromaterapi',
    benefits: [
      'Tersedia pilihan durasi 90 Menit dan 120 Menit',
      'Meredakan pegal menyeluruh pada punggung, lengan, dan kaki',
      'Disiapkan lengkap dengan linen steril dan handuk hangat',
    ],
  },
  {
    id: 'swedish-massage',
    code: '02',
    name: 'Swedish Massage',
    category: 'Pijat Relaksasi',
    subtitle: 'Usapan panjang ritmis dan lembut untuk relaksasi otot serta kelancaran sirkulasi',
    description:
      'Teknik pijat klasik bergaya Eropa dengan gerakan effleurage panjang yang menenangkan sistem saraf, mengurangi ketegangan ringan, serta membantu tidur lebih nyenyak.',
    aromaNote: 'Sweet Almond & Chamomile',
    audience: 'Pria & Wanita',
    availableDurations: [90, 120],
    popularDuration: 90,
    image: SPA_IMAGES.hotStone,
    imageAlt: 'Perlengkapan spa hangat dengan handuk katun lembut dan garam laut',
    benefits: [
      'Tersedia pilihan durasi 90 Menit dan 120 Menit',
      'Tekanan lembut hingga sedang yang menenangkan pikiran',
      'Membantu melancarkan peredaran darah dan mengurangi stres',
    ],
  },
  {
    id: 'aromatherapy-massage',
    code: '03',
    name: 'Aromatherapy Massage',
    category: 'Pijat Relaksasi',
    subtitle: 'Pijat relaksasi berpadu minyak esensial botani pilihan untuk ketenangan menyeluruh',
    description:
      'Menggabungkan pijatan lembut berirama tenang dengan racikan minyak esensial murni perasan dingin untuk meredakan stres mental, melembapkan kulit, dan memperbaiki kualitas istirahat.',
    aromaNote: 'Lavender, Bergamot & Chamomile',
    audience: 'Pria & Wanita',
    availableDurations: [90, 120],
    popularDuration: 90,
    image: SPA_IMAGES.aromatherapy,
    imageAlt: 'Botol minyak esensial kaca buram dan handuk spa lembut di atas batu travertine',
    benefits: [
      'Tersedia pilihan durasi 90 Menit dan 120 Menit',
      'Pemilihan aroma minyak esensial disesuaikan kebutuhan tamu',
      'Menenangkan sistem saraf dan membantu tidur lebih pulas',
    ],
  },
  {
    id: 'deep-tissue-massage',
    code: '04',
    name: 'Deep Tissue Massage',
    category: 'Terapi Kesehatan',
    subtitle: 'Tekanan terukur pada lapisan otot dalam untuk mengurai otot kaku dan pegal kronis',
    description:
      'Dirancang khusus bagi Anda yang mengalami kekakuan otot bahu, leher, maupun pinggang bawah akibat bekerja lama atau berolahraga. Intensitas tekanan disesuaikan dengan kenyamanan Anda.',
    aromaNote: 'Peppermint & Eucalyptus',
    audience: 'Pria & Wanita',
    availableDurations: [90, 120],
    popularDuration: 90,
    benefits: [
      'Tersedia pilihan durasi 90 Menit dan 120 Menit',
      'Fokus pada titik simpul otot (trigger point) dan fascia',
      'Memulihkan fleksibilitas bahu, punggung, dan tungkai',
    ],
  },
  {
    id: 'foot-reflexology',
    code: '05',
    name: 'Foot Reflexology',
    category: 'Terapi Kesehatan',
    subtitle: 'Stimulasi titik refleksi telapak kaki dan betis untuk melancarkan peredaran tubuh',
    description:
      'Terapi pijat titik-titik refleksi pada telapak kaki, pergelangan, dan betis yang membantu mengurangi rasa berat setelah berdiri atau berjalan lama.',
    aromaNote: 'Lemongrass & Tea Tree',
    audience: 'Pria & Wanita',
    availableDurations: [60, 90],
    popularDuration: 60,
    benefits: [
      'Tersedia pilihan durasi 60 Menit dan 90 Menit',
      'Mengurangi bengkak ringan dan pegal di telapak kaki serta tumit',
      'Praktis dilakukan di sofa ruang keluarga maupun kamar tidur',
    ],
  },
];

export const SPA_ADDONS: SpaAddon[] = [
  {
    id: 'face-acupressure',
    name: 'Face Acupressure',
    durationLabel: '30 Menit',
    description:
      'Penekanan lembut titik akupresur wajah dan pelipis selama 30 menit untuk mengurangi ketegangan kepala dan menyegarkan area mata.',
  },
  {
    id: 'body-scrub',
    name: 'Body Scrub',
    durationLabel: '+30 Menit',
    description:
      'Eksfoliasi lulur tubuh menyeluruh untuk mengangkat sel kulit mati dan menghaluskan tekstur kulit.',
  },
];

export const THERAPISTS: TherapistProfile[] = [
  {
    id: 'ratna',
    name: 'Ratna Permatasari',
    specialty: 'Aromatherapy Massage, Swedish Massage & Body Scrub',
    experienceYears: 8,
    certification: 'Sertifikasi Terapis Spa Nasional BNSP',
    gender: 'Wanita',
    availability: 'Khusus Home Service · Cikini & Menteng',
  },
  {
    id: 'dimas',
    name: 'Dimas Pratama',
    specialty: 'Deep Tissue Massage, Body Massage & Foot Reflexology',
    experienceYears: 7,
    certification: 'Lisensi Pijat Kebugaran & Olahraga',
    gender: 'Pria',
    availability: 'Khusus Home Service · Jakarta Pusat',
  },
  {
    id: 'nadia',
    name: 'Nadia Kusuma',
    specialty: 'Body Massage, Foot Reflexology & Face Acupressure',
    experienceYears: 6,
    certification: 'Sertifikasi Spa Wellness & Reflexology',
    gender: 'Wanita',
    availability: 'Khusus Home Service · Menteng & Thamrin',
  },
];

export const HOME_SPA_PROTOCOL = [
  {
    step: '01',
    title: 'Konfirmasi Aroma & Intensitas Tekanan',
    detail:
      'Sebelum memulai, terapis menanyakan bagian tubuh yang paling lelah, riwayat sensitivitas kulit, serta pilihan aroma minyak esensial.',
  },
  {
    step: '02',
    title: 'Penataan Linen Katun Lembut Steril',
    detail:
      'Setiap sesi Home Service membawa sprei katun bersih tersegel, handuk wajah hangat, alas kedap minyak, dan diffuser aroma portabel.',
  },
  {
    step: '03',
    title: 'Terapi Terstandar Tanpa Terburu-buru',
    detail:
      'Durasi penuh dihitung sejak sentuhan terapi pertama dimulai—waktu penataan peralatan dan perapihan tidak memotong menit pijat Anda.',
  },
  {
    step: '04',
    title: 'Penutup Teh Jahe Hangat & Perapihan',
    detail:
      'Setelah sesi selesai, kami meninggalkan ruangan kembali rapi dengan sajian minuman herbal hangat untuk menjaga hidrasi tubuh.',
  },
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 't1',
    name: 'Clarissa Wijaya',
    area: 'Apartemen Menteng Park, Cikini',
    treatmentUsed: 'Aromatherapy Massage · 90 Menit + Face Acupressure',
    beforeNote: 'Sering susah tidur karena tengkuk kaku setelah jadwal rapat maraton.',
    outcomeNote:
      'Terapis tiba tepat waktu setelah konfirmasi WhatsApp dengan linen yang sangat bersih dan wangi lembut. Tidur malam jauh lebih nyenyak.',
  },
  {
    id: 't2',
    name: 'Hendra Gunawan',
    area: 'Jl. Teuku Umar, Menteng',
    treatmentUsed: 'Deep Tissue Massage · 120 Menit',
    beforeNote: 'Nyeri punggung bawah akibat perjalanan dinas luar kota dan kurang peregangan.',
    outcomeNote:
      'Tekanan Deep Tissue-nya pas dan terukur tanpa menyakitkan. Keesokan paginya bahu terasa jauh lebih ringan.',
  },
  {
    id: 't3',
    name: 'Siti Rahmawati',
    area: 'Kemayoran & Cikini Raya',
    treatmentUsed: 'Swedish Massage · 120 Menit + Body Scrub',
    beforeNote: 'Ingin menikmati relaksasi akhir pekan tanpa harus menembus kemacetan Jakarta.',
    outcomeNote:
      'Terapis menata kamar kami layaknya suite hotel bintang lima yang sejuk dan tenang. Sangat praktis dan profesional.',
  },
];
