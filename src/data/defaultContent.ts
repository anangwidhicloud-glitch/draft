import type { ContentData } from '../types'

export const defaultContent: ContentData = {
  general: {
    companyName: 'SIPRIMA SOLUSI',
    companyShortName: 'SIPRIMA',
    tagline: 'Certification & Business Excellence Partner',
    logoText: 'SS',
    browserTitle: 'SIPRIMA SOLUSI | Konsultasi & Sertifikasi Perusahaan',
    metaDescription:
      'Mitra profesional untuk konsultasi, pendampingan, dan peningkatan kesiapan sertifikasi perusahaan.',
    primaryColor: '#0b2a43',
    accentColor: '#c89b3c',
    whatsappNumber: '085640100044',
    whatsappMessage: 'Halo SIPRIMA SOLUSI, saya ingin berkonsultasi mengenai layanan sertifikasi perusahaan.',
    floatingWhatsappLabel: 'Chat Konsultasi',
  },
  nav: {
    items: [
      { label: 'Beranda', href: '#beranda' },
      { label: 'Layanan', href: '#layanan' },
      { label: 'Tentang', href: '#tentang' },
      { label: 'Proses', href: '#proses' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Kontak', href: '#kontak' },
    ],
    ctaLabel: 'Konsultasi Gratis',
  },
  hero: {
    eyebrow: 'Partner Sertifikasi Perusahaan Terpercaya',
    title: 'Standar Lebih Tinggi untuk',
    highlightedTitle: 'Pertumbuhan Bisnis Anda',
    description:
      'Kami membantu perusahaan membangun sistem manajemen yang kuat, terukur, dan siap menghadapi proses sertifikasi secara profesional.',
    primaryButton: 'Mulai Konsultasi',
    secondaryButton: 'Lihat Layanan',
    trustLabel: 'Pendekatan kami berfokus pada',
    trustItems: ['Kepatuhan', 'Efisiensi', 'Keberlanjutan'],
    imageUrl:
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=85',
    floatingCardTitle: 'Strategic Assurance',
    floatingCardText: 'Pendampingan terarah dari analisis awal hingga kesiapan audit.',
    sealText: 'SIPRIMA • QUALITY • ASSURANCE •',
    scrollLabel: 'JELAJAHI LEBIH LANJUT',
  },
  servicesIntro: {
    eyebrow: 'Solusi Terintegrasi',
    title: 'Layanan yang dirancang untuk kebutuhan bisnis modern',
    description:
      'Setiap organisasi memiliki tantangan yang berbeda. Kami memadukan pendekatan strategis, teknis, dan operasional agar proses sertifikasi lebih efektif.',
    cardLinkLabel: 'Pelajari layanan',
  },
  services: [
    {
      title: 'Konsultasi Sistem Manajemen',
      description:
        'Pemetaan kebutuhan dan penyusunan sistem manajemen yang relevan dengan proses bisnis perusahaan.',
      icon: 'chart',
      bullets: ['Gap analysis', 'Penyusunan prosedur', 'Pendampingan implementasi'],
    },
    {
      title: 'Pendampingan Sertifikasi ISO',
      description:
        'Pendampingan terstruktur untuk meningkatkan kesiapan organisasi menghadapi proses sertifikasi.',
      icon: 'badge',
      bullets: ['ISO 9001', 'ISO 14001', 'ISO 45001'],
    },
    {
      title: 'Audit Internal & Evaluasi',
      description:
        'Evaluasi objektif untuk memastikan sistem berjalan efektif serta menemukan peluang perbaikan.',
      icon: 'shield',
      bullets: ['Audit internal', 'Tinjauan manajemen', 'Rencana perbaikan'],
    },
    {
      title: 'Pelatihan & Pengembangan SDM',
      description:
        'Program pembelajaran praktis untuk meningkatkan pemahaman tim terhadap standar dan proses kerja.',
      icon: 'users',
      bullets: ['Awareness training', 'Internal auditor', 'Risk-based thinking'],
    },
    {
      title: 'Dokumentasi & Compliance',
      description:
        'Penyusunan dokumen yang rapi, mudah diterapkan, dan selaras dengan kebutuhan kepatuhan perusahaan.',
      icon: 'file',
      bullets: ['Manual & SOP', 'Formulir kerja', 'Kontrol dokumen'],
    },
    {
      title: 'Business Process Improvement',
      description:
        'Optimalisasi proses agar organisasi lebih efisien, konsisten, dan siap bertumbuh berkelanjutan.',
      icon: 'factory',
      bullets: ['Process mapping', 'KPI alignment', 'Continuous improvement'],
    },
  ],
  about: {
    eyebrow: 'Tentang SIPRIMA SOLUSI',
    title: 'Membangun kepercayaan melalui sistem yang berkualitas',
    description1:
      'SIPRIMA SOLUSI hadir sebagai mitra strategis bagi perusahaan yang ingin meningkatkan mutu, kepatuhan, dan daya saing melalui penerapan sistem manajemen yang tepat.',
    description2:
      'Kami percaya sertifikasi bukan sekadar dokumen, tetapi fondasi untuk membangun budaya kerja yang konsisten, efisien, dan dapat dipercaya.',
    imageUrl:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85',
    features: [
      'Pendekatan konsultatif dan personal',
      'Metodologi kerja terstruktur',
      'Solusi relevan dengan proses bisnis',
      'Fokus pada implementasi berkelanjutan',
    ],
    cardValue: '360°',
    cardLabel: 'Pendampingan menyeluruh',
    linkLabel: 'Kenali kebutuhan perusahaan Anda',
  },
  stats: [
    { value: '100+', label: 'Proyek Pendampingan' },
    { value: '95%', label: 'Tingkat Kepuasan Klien' },
    { value: '15+', label: 'Sektor Industri' },
    { value: '8+', label: 'Tahun Pengalaman Tim' },
  ],
  processIntro: {
    eyebrow: 'Cara Kerja Kami',
    title: 'Proses yang jelas, terukur, dan transparan',
    description:
      'Kami menyederhanakan perjalanan sertifikasi menjadi tahapan yang mudah dipahami dan dapat dipantau oleh manajemen.',
  },
  process: [
    {
      number: '01',
      title: 'Konsultasi & Identifikasi',
      description: 'Memahami kebutuhan, ruang lingkup, tantangan, dan target organisasi.',
    },
    {
      number: '02',
      title: 'Gap Analysis',
      description: 'Menilai kondisi saat ini dan menentukan prioritas perbaikan secara objektif.',
    },
    {
      number: '03',
      title: 'Implementasi Sistem',
      description: 'Menyusun dokumentasi, melatih tim, dan mendampingi penerapan di lapangan.',
    },
    {
      number: '04',
      title: 'Evaluasi & Kesiapan Audit',
      description: 'Melakukan audit internal, koreksi, dan simulasi kesiapan sebelum sertifikasi.',
    },
  ],
  differentiator: {
    eyebrow: 'Mengapa Memilih Kami',
    title: 'Bukan hanya mengejar sertifikat, kami membantu sistem benar-benar bekerja',
    description:
      'Pendekatan kami menghubungkan persyaratan standar dengan realitas operasional perusahaan sehingga sistem lebih mudah dijalankan oleh tim.',
    points: [
      'Komunikasi profesional dan responsif',
      'Timeline kerja dan progres yang transparan',
      'Dokumentasi ringkas, praktis, dan mudah digunakan',
      'Pendampingan yang menyesuaikan budaya perusahaan',
    ],
    buttonLabel: 'Diskusikan Kebutuhan Anda',
  },
  testimonialsIntro: {
    eyebrow: 'Kepercayaan Klien',
    title: 'Kolaborasi yang menghasilkan perubahan nyata',
    description: 'Contoh testimoni dapat diganti sepenuhnya melalui halaman admin.',
  },
  testimonials: [
    {
      quote:
        'Tim SIPRIMA mampu menjelaskan kebutuhan sistem dengan bahasa yang mudah dipahami. Proses implementasi menjadi lebih terarah dan tidak membebani operasional.',
      name: 'Andi Pratama',
      role: 'Operations Manager',
      company: 'Perusahaan Manufaktur',
    },
    {
      quote:
        'Pendampingannya sangat sistematis. Kami tidak hanya siap audit, tetapi juga memiliki alur kerja yang lebih rapi dan mudah dikontrol.',
      name: 'Rina Maharani',
      role: 'Quality Assurance Lead',
      company: 'Perusahaan Jasa',
    },
    {
      quote:
        'Respons cepat, dokumentasi jelas, dan setiap progres dapat dipantau. Tim internal kami menjadi lebih percaya diri menghadapi audit.',
      name: 'Dimas Wicaksono',
      role: 'HSE Coordinator',
      company: 'Perusahaan Konstruksi',
    },
  ],
  faqIntro: {
    eyebrow: 'Pertanyaan Umum',
    title: 'Informasi sebelum memulai proses sertifikasi',
    description: 'Hubungi tim kami apabila pertanyaan Anda belum tercantum di bawah ini.',
    linkLabel: 'Tanyakan langsung kepada tim',
  },
  faqs: [
    {
      question: 'Berapa lama proses pendampingan sertifikasi?',
      answer:
        'Durasi menyesuaikan ruang lingkup, kondisi awal sistem, jumlah lokasi, dan kesiapan tim. Setelah konsultasi awal, kami akan menyusun estimasi timeline yang lebih akurat.',
    },
    {
      question: 'Apakah layanan dapat dilakukan secara online?',
      answer:
        'Ya. Pendampingan dapat dilakukan secara online, onsite, atau hybrid sesuai kebutuhan dan karakter operasional perusahaan.',
    },
    {
      question: 'Apakah perusahaan baru dapat mengikuti sertifikasi?',
      answer:
        'Bisa. Kami akan membantu menentukan tingkat kesiapan, kebutuhan dokumentasi, serta tahapan implementasi yang realistis bagi perusahaan baru.',
    },
    {
      question: 'Apakah SIPRIMA menerbitkan sertifikat?',
      answer:
        'SIPRIMA SOLUSI berperan sebagai konsultan dan pendamping kesiapan organisasi. Penerbitan sertifikat dilakukan oleh lembaga sertifikasi yang berwenang.',
    },
  ],
  cta: {
    eyebrow: 'Mulai Perjalanan Anda',
    title: 'Siap meningkatkan kepercayaan dan daya saing perusahaan?',
    description:
      'Jadwalkan konsultasi awal bersama tim kami untuk memetakan kebutuhan dan langkah terbaik bagi organisasi Anda.',
    buttonLabel: 'Hubungi via WhatsApp',
  },
  contact: {
    eyebrow: 'Hubungi Kami',
    title: 'Mari diskusikan target perusahaan Anda',
    description:
      'Sampaikan kebutuhan Anda. Tim kami akan membantu memberikan gambaran solusi dan tahapan awal yang paling sesuai.',
    addressLabel: 'Alamat Kantor',
    address: 'Jakarta, Indonesia — silakan ganti alamat lengkap melalui halaman admin.',
    phoneLabel: 'Telepon / WhatsApp',
    phone: '+62 856-4010-0044',
    emailLabel: 'Email',
    email: 'hello@siprimasolusi.id',
    hoursLabel: 'Jam Operasional',
    hours: 'Senin–Jumat, 08.00–17.00 WIB',
    formTitle: 'Kirim Permintaan Konsultasi',
    namePlaceholder: 'Nama lengkap',
    companyPlaceholder: 'Nama perusahaan',
    emailPlaceholder: 'Email aktif',
    servicePlaceholder: 'Layanan yang dibutuhkan',
    messagePlaceholder: 'Ceritakan kebutuhan perusahaan Anda',
    submitLabel: 'Kirim ke WhatsApp',
  },
  footer: {
    description:
      'Mitra strategis untuk membantu perusahaan membangun sistem manajemen yang berkualitas, efektif, dan berkelanjutan.',
    linkTitle: 'Navigasi',
    serviceTitle: 'Layanan',
    contactTitle: 'Kontak',
    serviceLinks: [
      'Konsultasi Sistem Manajemen',
      'Pendampingan Sertifikasi',
      'Audit Internal',
      'Pelatihan & Pengembangan',
    ],
    copyright: '© 2026 SIPRIMA SOLUSI. Hak cipta dilindungi.',
    adminLabel: 'Admin',
  },
}
