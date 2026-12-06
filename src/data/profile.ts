// Semua data diambil dari CV M. Rafie Izas (CV adalah sumber kebenaran).

export const profile = {
  name: 'M. Rafie Izas',
  shortName: 'Rafie Izas',
  tagline: 'Growth & Make Impact',
  headline: 'Business Development · Direktur · Organizational Leader',
  location: 'Makassar, Indonesia',
  email: 'Rafieizas@gmail.com',
  phone: '0813-4158-1998',
  whatsapp: '6281341581998',
  photo: '/images/rafie.webp',
  roles: ['Business Development', 'Organizational Leadership', 'Investor Relation', 'Project Management', 'Research Marketing'],
  about:
    'Tertarik terhadap bidang pengembangan industri dan organisasi dengan rekam jejak yang telah terbukti dalam bisnis keluarga. Saya memiliki pengalaman sebagai business development, organizational leadership, investor relation, research marketing, project management, event organizer, dan social worker. Saya sangat senang bertumbuh & berdampak bersama.',
}

export const sectors = [
  { icon: 'truck', label: 'Logistik', note: 'Kajao Trans Logistics' },
  { icon: 'mountain', label: 'Material & Pertambangan', note: 'Kajao Material Resources · Indomining Perkasa' },
  { icon: 'sprout', label: 'Agro & Peternakan', note: 'Gemah Ripah Agro · Madeceng Farm · Teman Beternak' },
  { icon: 'plane', label: 'Tour & Travel', note: 'Bonewaru Tour & Travel' },
  { icon: 'film', label: 'Produksi Film', note: 'Timur Pictures' },
  { icon: 'heart', label: 'Sosial & Yayasan', note: 'Izas Initiative Foundation · Yayasan Islam Al-Nas' },
]

export type Category = 'pimpinan' | 'bisnis' | 'operasional' | 'sosial'

export const categories: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'pimpinan', label: 'Pimpinan Perusahaan' },
  { id: 'bisnis', label: 'Bisnis & Pemasaran' },
  { id: 'operasional', label: 'Operasional & Audit' },
  { id: 'sosial', label: 'Yayasan & Sosial' },
]

export type Job = {
  company: string
  role?: string
  period: string
  current: boolean
  category: Category
  points: string[]
}

export const experience: Job[] = [
  {
    company: 'PT. Talenta Potensia Berdaya',
    role: 'Chief Business Development Officer',
    period: 'Mei 2025 – Sekarang',
    current: true,
    category: 'bisnis',
    points: [
      'Menyusun market mapping dan pengembangan market perusahaan dengan pendekatan business-to-business, business-to-customers, dan non profit organization.',
      'Merumuskan dan memutuskan kebijakan, merencanakan dan mengeksekusi berbagai strategi untuk pengembangan perusahaan.',
    ],
  },
  {
    company: 'PT. Kajao Trans Logistics',
    role: 'Direktur Utama',
    period: 'Juli 2023 – Sekarang',
    current: true,
    category: 'pimpinan',
    points: [
      'Memimpin dan bertanggung jawab menjalankan perusahaan.',
      'Merumuskan dan memutuskan kebijakan, merencanakan dan mengeksekusi berbagai strategi untuk pengembangan perusahaan.',
    ],
  },
  {
    company: 'PT. Kajao Material Resources',
    role: 'Direktur Utama',
    period: 'Juli 2023 – Sekarang',
    current: true,
    category: 'pimpinan',
    points: [
      'Memimpin dan bertanggung jawab menjalankan perusahaan.',
      'Melakukan pengawasan terhadap implementasi strategi pengembangan perusahaan.',
    ],
  },
  {
    company: 'PT. Gemah Ripah Agro',
    role: 'Direktur Utama',
    period: 'Juli 2023 – Sekarang',
    current: true,
    category: 'pimpinan',
    points: ['Memimpin dan bertanggung jawab menjalankan perusahaan.'],
  },
  {
    company: 'PT. Indomining Perkasa Indonesia',
    role: 'Managing Partner',
    period: 'September 2022 – Desember 2023',
    current: false,
    category: 'bisnis',
    points: ['Bertugas sebagai penghubung antara manajemen dengan pihak kontraktor, buyer, dan vendor.'],
  },
  {
    company: 'PT. Multi Sempurna Indonesia',
    role: 'Direktur',
    period: 'Juli 2022 – Sekarang',
    current: true,
    category: 'pimpinan',
    points: ['Memimpin dan bertanggung jawab menjalankan perusahaan.'],
  },
  {
    company: 'PT. Kajao International Corporation',
    role: 'Komisaris Utama',
    period: 'Juli 2022 – Sekarang',
    current: true,
    category: 'pimpinan',
    points: ['Mengawasi dan mengevaluasi pengelolaan perusahaan.'],
  },
  {
    company: 'CV. Satu Pintu Management',
    role: 'Business Development & Legal',
    period: 'April 2022 – Sekarang',
    current: true,
    category: 'bisnis',
    points: [
      'Merumuskan dan memutuskan strategi pengembangan perusahaan, melakukan evaluasi dan pengawasan terhadap pertumbuhan perusahaan.',
      'Menjalin kerja sama dan hubungan yang baik dengan klien & vendor mitra.',
      'Menyusun dan meninjau kebutuhan administrasi dokumen & kontrak perusahaan.',
    ],
  },
  {
    company: 'CV. Teknika Kreasindo',
    role: 'Marketing',
    period: 'Januari 2022 – Sekarang',
    current: true,
    category: 'bisnis',
    points: [
      'Mengatur strategi pemasaran, menyusun anggaran periklanan, melakukan komunikasi terhadap klien, dan mengawasi kegiatan pemasaran.',
    ],
  },
  {
    company: 'CV. Bojo Apala Walie',
    period: 'Oktober 2019 – Sekarang',
    current: true,
    category: 'bisnis',
    points: ['Membuat penawaran kepada klien, menyiapkan dokumen tender, menyusun laporan, dan berkoordinasi dengan pihak terkait.'],
  },
  {
    company: 'CV. Madeceng Farm',
    role: 'Direktur Pengembangan Bisnis',
    period: 'April 2019 – Sekarang',
    current: true,
    category: 'bisnis',
    points: ['Merumuskan dan mengembangkan strategi pemasaran.'],
  },
  {
    company: 'PT. Insan Berkah Group',
    role: 'General Affairs',
    period: 'Januari 2019 – Oktober 2022',
    current: false,
    category: 'operasional',
    points: [
      'Mengelola dan memelihara aset dalam menunjang operasional perusahaan.',
      'Mengawasi operasional, pembayaran gaji karyawan, serta memastikan kelengkapan fasilitas barang dan administrasi perusahaan.',
    ],
  },
  {
    company: 'PT. Insan Berkah Group',
    role: 'Front Desk Officer',
    period: 'Oktober 2018 – Januari 2019',
    current: false,
    category: 'operasional',
    points: [
      'Melayani customer, mencatat dan mendata tamu keluar-masuk termasuk absensi karyawan.',
      'Mengawasi kebersihan kantor, kelengkapan administrasi, serta perlengkapan kantor.',
    ],
  },
  {
    company: 'PT. Teman Beternak Group',
    role: 'Managing Director',
    period: 'Juli 2017 – Sekarang',
    current: true,
    category: 'pimpinan',
    points: ['Memimpin dan mengelola perusahaan.'],
  },
  {
    company: 'CV. Development Environment Consultant',
    role: 'Internal Auditor',
    period: 'Juni 2017 – Sekarang',
    current: true,
    category: 'operasional',
    points: ['Memeriksa laporan dan dokumen, serta melakukan investigasi menyeluruh.'],
  },
  {
    company: 'Bonewaru Tour & Travel',
    role: 'Marketing Consultant',
    period: 'November 2016 – Sekarang',
    current: true,
    category: 'bisnis',
    points: [
      'Membuat strategi pemasaran dan mengelola database konsumen.',
      'Melatih dan memantau staf marketing serta afiliator.',
    ],
  },
  {
    company: 'Timur Pictures',
    role: 'Co-Assistant Producer & Investor Relation',
    period: 'September 2016 – Juni 2019',
    current: false,
    category: 'bisnis',
    points: [
      'Menyiapkan proyek terkait pendanaan film dan bernegosiasi dengan vendor.',
      'Merekrut kru dan berkoordinasi dengan bagian finance terkait alokasi anggaran produksi.',
      'Membangun hubungan baik dengan investor.',
    ],
  },
  {
    company: 'Izas Initiative Foundation',
    role: 'Chairman & Trustee',
    period: 'Juli 2019 – Sekarang',
    current: true,
    category: 'sosial',
    points: ['Mengawasi pengelolaan aset serta operasional yayasan.'],
  },
  {
    company: 'Yayasan Islam Al-Nas',
    role: 'Staf Hubungan Masyarakat',
    period: 'September 2018 – September 2022',
    current: false,
    category: 'sosial',
    points: ['Menangani kehumasan dan persuratan, membangun komunikasi, dan menjalin kerja sama dengan berbagai pihak.'],
  },
]

export const education = [
  { school: 'Universitas Bosowa', place: 'Makassar', period: '2018 – 2023', detail: 'Fakultas Psikologi' },
  {
    school: "Modern Boarding School Ma'had Hadist Al-Junaidiyah Biru",
    place: 'Bone',
    period: '2013 – 2016',
    detail: 'Qismul Huffadz, IPS',
  },
]

export const organizations: { name: string; roles: { title: string; period: string }[] }[] = [
  { name: 'Taman Baca Masyarakat Bandae, Bone', roles: [{ title: 'Pendiri', period: '2016' }] },
  {
    name: 'Himpunan Pengusaha Muda Perguruan Tinggi (HIPMI PT) Universitas Bosowa',
    roles: [
      { title: 'Ketua Bidang Ekonomi, UMKM & Ekonomi Kreatif, Pengembangan IT', period: '2020 – 2021' },
      { title: 'Staf Bidang Organisasi, Kaderisasi, dan Keanggotaan', period: '2019 – 2020' },
    ],
  },
  { name: 'UKM Kewirausahaan Universitas Bosowa', roles: [{ title: 'Dewan Pertimbangan Organisasi', period: '2021 – 2023' }] },
  {
    name: 'UKM Lembaga Ilmiah dan Kreativitas Mahasiswa (LITIMASI) Universitas Bosowa',
    roles: [{ title: 'Sekretaris Umum', period: '2021 – 2022' }],
  },
  {
    name: 'BEM Fakultas Psikologi Universitas Bosowa',
    roles: [{ title: 'Koordinator Departemen Kewirausahaan', period: '2021 – 2022' }],
  },
  {
    name: 'ILP2MI Wilayah V (Sulawesi, Maluku & Papua)',
    roles: [{ title: 'Staf Ahli Departemen Komunikasi & Informasi', period: '2020 – 2021' }],
  },
  {
    name: 'DPC Kesatuan Pelajar Mahasiswa Indonesia Bone Kec. Kajuara',
    roles: [
      { title: 'Dewan Pertimbangan Organisasi', period: '2020 – 2023' },
      { title: 'Koordinator Bidang Penelitian & Pengembangan Organisasi', period: '2019 – 2020' },
    ],
  },
  { name: 'UKM Lembaga Dakwah Kampus Al-Furqan Universitas Bosowa', roles: [{ title: 'Koordinator Bidang Kaderisasi', period: '2019 – 2020' }] },
  { name: 'Pondok Tahfidz Mahasiswa An-Naufal', roles: [{ title: 'Sekretaris & Bendahara', period: '2018 – 2023' }] },
  {
    name: "Rabithah Khirrij Ma'had Hadits Al-Junaidiyah Biru DPC Makassar",
    roles: [{ title: 'Anggota Departemen Pendidikan', period: '2017 – 2020' }],
  },
  { name: 'Komunitas Pemerhati Dakwah Bone Selatan', roles: [{ title: 'Koordinator Wilayah I', period: '2017 – 2019' }] },
]

export const associations = [
  'Gabungan Pelaku Usaha Peternakan Sapi Potong Indonesia (GAPUSPINDO)',
  'Asosiasi Peternak & Penggemuk Sapi Indonesia (APPSI)',
]

export const skills = [
  {
    icon: 'lightbulb',
    title: 'Berpikir Kreatif & Kritis',
    text: 'Pemecahan masalah serta pengembangan inovasi dengan kerangka kerja yang sistematis.',
  },
  {
    icon: 'compass',
    title: 'Adaptif',
    text: 'Beradaptasi dengan tantangan bisnis, tugas, dan lingkungan kerja yang berubah.',
  },
  {
    icon: 'handshake',
    title: 'Komunikasi & Negosiasi',
    text: 'Kolaborasi, negosiasi, membangun hubungan dan citra perusahaan, penanganan konflik, serta memotivasi tim.',
  },
  {
    icon: 'wallet',
    title: 'Anggaran & Sistem',
    text: 'Pengelolaan dan pengalokasian anggaran, project management, dan penyusunan sistem pengelolaan perusahaan.',
  },
  {
    icon: 'search',
    title: 'Teliti & Terorganisasi',
    text: 'Ketelitian pada hal-hal mendetail, pengorganisasian, dan pengarsipan.',
  },
]

export const tools = [
  'Microsoft Word',
  'Microsoft Excel',
  'Microsoft PowerPoint',
  'CorelDRAW',
  'Adobe Illustrator',
  'Adobe Photoshop',
  'Premiere Pro',
  'CapCut',
  'Audacity',
  'Canva',
]

// Angka ringkasan dihitung dari data di atas supaya selalu cocok dengan CV.
const uniqueCompanies = new Set(experience.map((j) => j.company))
const topRoles = /Direktur Utama|^Direktur$|Komisaris Utama|Managing Director|Chairman/
export const stats = [
  { value: `${new Date().getFullYear() - 2016}+`, label: 'Tahun berkarier sejak 2016' },
  { value: String(uniqueCompanies.size), label: 'Perusahaan & lembaga' },
  { value: String(experience.filter((j) => j.role && topRoles.test(j.role)).length), label: 'Posisi pimpinan puncak' },
  { value: String(organizations.length), label: 'Organisasi kemahasiswaan & masyarakat' },
]

export const cvFile = '/cv/CV-M-Rafie-Izas.pdf'

export const statement =
  'Tertarik pada pengembangan industri dan organisasi, dengan rekam jejak yang terbukti di bisnis keluarga. Bertumbuh, lalu berdampak bersama.'

// Tonggak karier per tahun, disusun dari tanggal mulai di CV.
export const milestones: { year: string; title: string; items: string[] }[] = [
  {
    year: '2016',
    title: 'Langkah pertama',
    items: [
      'Mendirikan Taman Baca Masyarakat Bandae di Bone',
      'Co-Assistant Producer & Investor Relation di Timur Pictures',
      'Marketing Consultant di Bonewaru Tour & Travel',
    ],
  },
  {
    year: '2017',
    title: 'Memimpin perusahaan pertama',
    items: ['Managing Director PT. Teman Beternak Group', 'Internal Auditor CV. Development Environment Consultant'],
  },
  {
    year: '2018',
    title: 'Kuliah sambil bekerja',
    items: ['Memulai studi di Fakultas Psikologi Universitas Bosowa', 'Front Desk Officer PT. Insan Berkah Group', 'Staf Hubungan Masyarakat Yayasan Islam Al-Nas'],
  },
  {
    year: '2019',
    title: 'Membangun yayasan & bisnis',
    items: [
      'Chairman & Trustee Izas Initiative Foundation',
      'Direktur Pengembangan Bisnis CV. Madeceng Farm',
      'General Affairs PT. Insan Berkah Group',
      'Bergabung dengan CV. Bojo Apala Walie',
    ],
  },
  {
    year: '2020',
    title: 'Memimpin di organisasi pengusaha muda',
    items: ['Ketua Bidang Ekonomi, UMKM & Ekonomi Kreatif, Pengembangan IT HIPMI PT Universitas Bosowa'],
  },
  {
    year: '2022',
    title: 'Masuk jajaran direksi & komisaris',
    items: [
      'Komisaris Utama PT. Kajao International Corporation',
      'Direktur PT. Multi Sempurna Indonesia',
      'Managing Partner PT. Indomining Perkasa Indonesia',
      'Business Development & Legal CV. Satu Pintu Management',
      'Marketing CV. Teknika Kreasindo',
    ],
  },
  {
    year: '2023',
    title: 'Direktur Utama tiga perusahaan',
    items: ['PT. Kajao Trans Logistics', 'PT. Kajao Material Resources', 'PT. Gemah Ripah Agro'],
  },
  {
    year: '2025',
    title: 'Chief Business Development Officer',
    items: ['PT. Talenta Potensia Berdaya: market mapping dan strategi B2B, B2C, serta non profit organization'],
  },
]
