// Semua teks, harga, jadwal, dan kontak ada di sini.
// Nilai `null` = belum diisi; komponen menampilkan teks cadangan.

export const contact = {
  whatsappNumber: '6285729365158', // format internasional, tanpa +, 0, atau spasi
  whatsappMessage:
    "Assalamu'alaikum Admin Bimbel Hore. Saya tertarik mendaftarkan putra/putri saya di program Holiday Class (English / Content Creator / Robotic). Boleh minta info detail jadwal dan biayanya?",
  formUrl: 'https://forms.gle/AdUReEe68La1vZS67', // link Google Form biasa (tombol tab baru)
  formEmbedUrl: null, // link embed Google Form (iframe), berakhiran ?embedded=true
  address: 'Karanganom, Karanganom, Klaten',
  phone: null,
  email: null,
  socials: [
    // { label: 'Instagram', url: 'https://www.instagram.com/smartcendikiakita?gwpx=MWJ4eHNwcTcwd2d4ZQ==' },
  ],
}

export const navLinks = [
  { label: 'Program Kelas', target: 'program' },
  { label: 'Keunggulan', target: 'keunggulan' },
  { label: 'Jadwal & Biaya', target: 'jadwal' },
  { label: 'FAQ', target: 'faq' },
]

export const hero = {
  badge: 'Program Liburan Sekolah Seru & Edukatif',
  headline:
    'Liburan Sekolah Jangan Cuma Main Gadget! Ubah Waktu Luang Anak Jadi Skill Masa Depan.',
  subheadline: {
    before: 'Bergabunglah di ',
    highlight: 'Holiday Class Bimbel Hore',
    after:
      '. Belajar Bahasa Inggris aktif, jadi Kreator Konten positif, hingga merakit Robot sederhana dalam suasana menyenangkan bersama mentor berpengalaman.',
  },
  primaryCta: 'Daftar Sekarang (Kuota Terbatas!)',
  secondaryCta: 'Konsultasi via WhatsApp',
  microcopy: [
    'Terbuka untuk jenjang SD & SMP',
    'Alat Praktik Disediakan',
  ],
}

export const problem = {
  title: 'Mengisi Liburan Anak dengan Kegiatan Bermakna',
  description:
    'Libur panjang sering kali membuat anak menghabiskan waktu berjam-jam menatap layar HP tanpa arah. Di Holiday Class Bimbel Hore, kami mengajak ananda mengalihkan hobi bermain teknologi menjadi keterampilan nyata yang melatih kreativitas, logika, dan rasa percaya diri.',
}

export const classes = [
  {
    id: 'english',
    title: 'English Fun & Speaking',
    badge: 'Jenjang SD & SMP',
    tagline: 'Berani Bicara Bahasa Inggris Tanpa Takut Salah!',
    description:
      'Lupakan hafalan rumus yang membosankan. Di kelas ini, anak diajak mempraktikkan percakapan sehari-hari lewat roleplay, storytelling, dan permainan interaktif yang seru.',
    points: [
      'Daily Conversation & kepercayaan diri berbicara',
      'Kosakata praktis lewat permainan kelompok',
    ],
    icon: 'languages',
    accent: 'emerald',
    photo: '/images/classes/english.webp'
  },
  {
    id: 'creator',
    title: 'Junior Content Creator',
    badge: 'Jenjang SD & SMP',
    tagline: 'Ubah Hobi Nonton Video Jadi Karya Positif & Kreatif!',
    description:
      'Membekali anak keterampilan membuat konten edukatif yang aman dan bermanfaat. Mulai dari menyusun ide, teknik merekam dengan HP, hingga editing sederhana.',
    points: [
      'Public speaking & tampil percaya diri di depan kamera',
      'Dasar mobile videography & editing video pendek',
      'Etika berinternet & literasi digital yang aman',
    ],
    icon: 'video',
    accent: 'amber',
    photo: '/images/classes/content.webp'
  },
  {
    id: 'robotic',
    title: 'Robotic',
    badge: 'Jenjang SD & SMP',
    tagline: 'Asah Logika & Kreativitas dengan Merakit Robot Sendiri!',
    description:
      'Mengenalkan dunia teknologi masa depan sejak dini. Anak akan belajar cara kerja sensor dan merakit robot sederhana secara langsung.',
    points: [
      'Pengenalan komponen elektronik & sensor dasar',
      'Tantangan merakit & menguji coba robot',
    ],
    icon: 'bot',
    accent: 'teal',
    photo: '/images/classes/robotic.jpeg'
  },
]

export const features = {
  title: 'Kenapa Memilih Holiday Class Bimbel Hore?',
  items: [
    {
      title: '100% Praktik & Seru',
      description:
        'Metode belajar learning by doing yang dirancang khusus agar anak tidak merasa seperti sedang sekolah formal.',
      icon: 'sparkles',
    },
    {
      title: 'Mentor Ramah & Kompeten',
      description:
        'Dibimbing langsung oleh pengajar pilihan Yayasan Smart Cendekia yang sabar dan berpengalaman mendampingi anak.',
      icon: 'users',
    },
    {
      title: 'Fasilitas & Alat Lengkap',
      description:
        'Semua kit robotik dan modul belajar sudah disediakan di kelas. Peserta tinggal membawa semangat belajar.',
      icon: 'wrench',
    },
    {
      title: 'Lingkungan Aman & Islami',
      description:
        'Suasana belajar yang kondusif, nyaman, dan menanamkan nilai-nilai adab serta kerja sama tim.',
      icon: 'shield',
    },
  ],
}

export const schedule = {
  title: 'Jadwal Pelaksanaan & Investasi Belajar',
  period: '29-30 Desember 2026', // contoh: '22 – 27 Desember 2026'
  time: '08.00 – 14.30 WIB',
  location: 'Taman Pintar, Yogyakarta',
  packages: [
    // price: null = belum diisi (tampil "Segera diumumkan")
    { id: 'single', name: 'Reguler', detail: '1 kelas pilihan', price: 'Rp 150.000', note: 'Pendaftaran kelas dibuka hinga 20 Desember 2026', highlight: false },
    { id: 'creator-robot', name: 'Content Creator + Robotic', detail: 'Bundling 2 kelas', price: 'Rp 270.000', note: 'Pendaftaran kelas dibuka hinga 20 Desember 2026', highlight: false },
    { id: 'creator-english', name: 'Content Creator + English', detail: 'Bundling 2 kelas', price: 'Rp 260.000', note: 'Pendaftaran kelas dibuka hinga 20 Desember 2026', highlight: false },
    { id: 'robot-english', name: 'Robotic + English', detail: 'Bundling 2 kelas', price: 'Rp 270.000', note: 'Pendaftaran kelas dibuka hinga 20 Desember 2026', highlight: false },
    { id: 'all', name: 'Paket 3 Kelas', detail: 'Semua kelas', price: 'Rp 400.000', note: 'Pendaftaran kelas dibuka hinga 20 Desember 2026', highlight: true },
  ],
  includesTitle: 'Sudah termasuk',
  includes: [
    'Modul cetak',
    'Penggunaan alat praktik selama kelas',
  ],
}

export const registration = {
  title: 'Amankan Kursi Ananda Sekarang!',
  quota: null, // contoh: '15 siswa'
  subtitle:
    'Karena setiap kelas dibatasi maksimal {quota} agar pendampingan maksimal, pendaftaran akan ditutup sewaktu-waktu jika kuota penuh.',
  instruction:
    'Silakan isi formulir pendaftaran di bawah ini. Tim admin kami akan segera menghubungi Ayah/Bunda melalui WhatsApp untuk konfirmasi jadwal dan pembayaran.',
  newTabLabel: 'Buka Formulir di Halaman Baru',
}

export const faqs = [
  {
    question: 'Apakah anak saya harus memiliki dasar kemampuan sebelumnya?',
    answer:
      'Tidak perlu! Semua kelas dirancang dari tingkat dasar (beginner friendly) sehingga cocok untuk anak yang baru pertama kali mencoba.',
  },
  {
    question: 'Apakah untuk kelas Robotic dan Content Creator harus membawa alat sendiri?',
    answer:
      'Untuk kelas Robotic, seluruh perangkat kit sudah disediakan oleh yayasan. Khusus kelas Content Creator, peserta disarankan membawa smartphone pribadi untuk praktik merekam dan mengedit video.',
  },
  {
    question: 'Bolehkah anak mengikuti lebih dari satu kelas?',
    answer:
      'Sangat boleh, selama jadwal sesi kelas yang dipilih tidak bentrok. Tersedia potongan harga khusus untuk pendaftaran lebih dari satu kelas.',
  },
  {
    question: 'Bagaimana alur konfirmasi setelah mengisi Google Form?',
    answer:
      'Setelah formulir terkirim, admin Yayasan Smart Cendekia akan mengirimkan pesan konfirmasi beserta rincian pembayaran ke nomor WhatsApp yang didaftarkan maksimal 1x24 jam.',
  },
]

export const gallery = {
  title: 'Galeri Kegiatan',
  items: [
    // photo: '/images/gallery/nama-file.webp' (null = tampil kartu warna sementara)
    { id: 'g1', caption: 'Percakapan Bahasa Inggris', photo: '/images/classes/convo.jpeg', icon: 'languages', accent: 'emerald' },
    // { id: 'g2', caption: 'Praktik merekam video dengan HP', photo: null, icon: 'video', accent: 'amber' },
    { id: 'g3', caption: 'Merakit robot bersama tim', photo: '/images/classes/robo-craft.jpeg', icon: 'bot', accent: 'teal' },
    // { id: 'g4', caption: 'Presentasi proyek mini', photo: null, icon: 'sparkles', accent: 'emerald' },
    { id: 'g5', caption: 'Suasana belajar yang menyenangkan', photo: '/images/classes/fun.jpeg', icon: 'users', accent: 'teal' },
  ],
}