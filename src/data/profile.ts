export interface HighlightItem {
  value: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  area: string;
  role: string;
  org: string;
  location: string;
  period: string;
  category: 'business' | 'legal' | 'academic' | 'advisory';
  summary: string;
}

export interface OrganizationItem {
  id: string;
  role: string;
  org: string;
  location: string;
  period: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  period: string;
  note?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  detail?: string;
}

export interface PublicationItem {
  id: string;
  year: string;
  authors: string;
  title: string;
  venue: string;
  href?: string;
}

export interface SocialLinkItem {
  label: string;
  handle: string;
  href: string;
}

export const profile = {
  fullName: 'Dr. Kyatmaja Lookman, B.Com., S.H., M.H., M.B.A., Ak.',
  shortName: 'Kyatmaja Lookman',
  headline:
    'Pemimpin Industri Logistik & Karoseri, Praktisi Hukum, Akuntan, dan Akademisi',
  subheadline:
    'Menggerakkan transformasi rantai pasok, keselamatan transportasi, tata kelola perusahaan, advokasi hukum, serta pengembangan sumber daya manusia lintas sektor di Indonesia.',
};

export const highlights: HighlightItem[] = [
  {
    value: '20+',
    label: 'Tahun berkarya di sektor transportasi, logistik, dan karoseri',
  },
  {
    value: '10',
    label: 'Peran strategis di perusahaan, hukum, akademik, dan pembinaan',
  },
  {
    value: '74',
    label: 'Sertifikasi & pelatihan serta penghargaan nasional dan internasional',
  },
];

export const experience: ExperienceItem[] = [
  {
    id: 'exp-1',
    area: 'AKADEMIK',
    role: 'Dosen',
    org: 'Universitas Kalbis',
    location: 'Jakarta, Indonesia',
    period: '2025 - Sekarang',
    category: 'academic',
    summary: 'Mengajar dan membina mahasiswa di lingkungan perguruan tinggi.',
  },
  {
    id: 'exp-2',
    area: 'PEMBINAAN & BELA DIRI',
    role: 'Instruktur Karate',
    org: 'Indonesian Kyokushin Karate Association',
    location: 'Jakarta, Indonesia',
    period: '2024 - Sekarang',
    category: 'advisory',
    summary: 'Melatih disiplin fisik, mental, dan bela diri Kyokushin karate.',
  },
  {
    id: 'exp-3',
    area: 'PRAKTIK HUKUM',
    role: 'Managing Partner',
    org: 'Kantor Hukum Kamselindo dan Rekan',
    location: 'Jakarta, Indonesia',
    period: '2022 - Sekarang',
    category: 'legal',
    summary: 'Memimpin praktik hukum dan pendampingan legal di lingkungan Kamselindo dan Rekan.',
  },
  {
    id: 'exp-4',
    area: 'PENGEMBANGAN USAHA',
    role: 'Direktur Utama',
    org: 'PT. Pancanaka Nusantara Jaya',
    location: 'Jakarta, Indonesia',
    period: '2021 - Sekarang',
    category: 'business',
    summary: 'Memimpin pengembangan usaha dan arah strategis perusahaan.',
  },
  {
    id: 'exp-5',
    area: 'SERTIFIKASI & MULTIMODA',
    role: 'Komisaris',
    org: 'PT. LSP Ekosistem Multimoda Indonesia',
    location: 'Jakarta, Indonesia',
    period: '2020 - Sekarang',
    category: 'business',
    summary: 'Mengawasi tata kelola dan pengembangan sertifikasi kompetensi ekosistem multimoda.',
  },
  {
    id: 'exp-6',
    area: 'KAROSERI & MANUFAKTUR',
    role: 'Direktur Utama',
    org: 'PT. Lookman Djaja Karoseri',
    location: 'Jakarta, Indonesia',
    period: '2019 - Sekarang',
    category: 'business',
    summary: 'Memimpin operasional, strategi produk, dan standar keselamatan karoseri kendaraan niaga.',
  },
  {
    id: 'exp-7',
    area: 'DEWAN PENASIHAT',
    role: 'Dewan Penasihat',
    org: 'Institut Teknologi Sepuluh Nopember',
    location: 'Surabaya, Indonesia',
    period: '2018 - Sekarang',
    category: 'advisory',
    summary: 'Memberikan pandangan strategis dan penasihatan institusional di ITS.',
  },
  {
    id: 'exp-8',
    area: 'TATA KELOLA & LOGISTIK',
    role: 'Komisaris',
    org: 'PT. Gudang Bang Indonesia',
    location: 'Jakarta, Indonesia',
    period: '2016 - Sekarang',
    category: 'business',
    summary: 'Menjalankan fungsi pengawasan dan tata kelola perusahaan.',
  },
  {
    id: 'exp-9',
    area: 'PROPERTI & ASET',
    role: 'Direktur Utama',
    org: 'PT. Lookman Djaja Land',
    location: 'Jakarta, Indonesia',
    period: '2014 - Sekarang',
    category: 'business',
    summary: 'Memimpin pengelolaan aset dan pengembangan properti/lahan perusahaan.',
  },
  {
    id: 'exp-10',
    area: 'LOGISTIK & TRANSPORTASI',
    role: 'Direktur Utama',
    org: 'PT. Lookman Djaja Logistics',
    location: 'Jakarta, Indonesia',
    period: '2005 - Sekarang',
    category: 'business',
    summary: 'Memimpin layanan logistik, angkutan darat, dan rantai pasok nasional.',
  },
];

export const organizations: OrganizationItem[] = [
  {
    id: 'org-1',
    role: 'Ketua Umum',
    org: 'Ikatan Keluarga Alumni SESKO TNI (IKATI)',
    location: 'Jakarta, Indonesia',
    period: '2026 - Sekarang',
  },
  {
    id: 'org-2',
    role: 'Ketua Bidang Regulasi Usaha',
    org: 'Perhimpunan Indonesia Tionghoa (INTI)',
    location: 'Jakarta, Indonesia',
    period: '2026 - Sekarang',
  },
  {
    id: 'org-3',
    role: 'Ketua Koordinator Wilayah Daerah Khusus Jakarta',
    org: 'Perkumpulan Profesi Pengacara Indonesia (PROPINDO)',
    location: 'Jakarta, Indonesia',
    period: '2025 - Sekarang',
  },
  {
    id: 'org-4',
    role: 'Anggota Dewan Kehormatan',
    org: 'Komando Resimen Mahasiswa Indonesia (KOMENWA)',
    location: 'Jakarta, Indonesia',
    period: '2025 - Sekarang',
  },
  {
    id: 'org-5',
    role: 'Ketua Umum',
    org: 'Perkumpulan Keamanan dan Keselamatan Indonesia (KAMSELINDO)',
    location: 'Jakarta, Indonesia',
    period: '2021 - Sekarang',
  },
  {
    id: 'org-6',
    role: 'Ketua Umum',
    org: 'Masyarakat Sadar Seni Budaya dan Pariwisata (MASDARWIS)',
    location: 'Jakarta, Indonesia',
    period: '2021 - Sekarang',
  },
];

export const education: EducationItem[] = [
  {
    id: 'edu-1',
    institution: 'Universitas Tarumanagara (UNTAR)',
    degree: 'Sarjana Komputer (S.Kom.)',
    period: '2026 - Sekarang',
  },
  {
    id: 'edu-2',
    institution: 'Universitas Pelita Harapan (UPH)',
    degree: 'Magister Hukum (M.H.)',
    period: '2023 - 2025',
  },
  {
    id: 'edu-3',
    institution: 'Universitas Katolik Atma Jaya',
    degree: 'Pendidikan Profesi Akuntansi (Ak.)',
    period: '2022 - 2023',
  },
  {
    id: 'edu-4',
    institution: 'Institut Teknologi Sepuluh Nopember (ITS)',
    degree: 'Doktor Manajemen Teknologi (Dr.)',
    period: '2020 - 2023',
  },
  {
    id: 'edu-5',
    institution: 'Sekolah Tinggi Ilmu Hukum dan Politik (STIHP) Pelopor Bangsa',
    degree: 'Sarjana Hukum (S.H.)',
    period: '2019 - 2022',
  },
  {
    id: 'edu-6',
    institution: 'Lembaga Ketahanan Nasional Republik Indonesia',
    degree: 'Program Pendidikan Reguler Angkatan (PPRA) LX',
    period: '2020',
  },
  {
    id: 'edu-7',
    institution: 'University of Technology Sydney (UTS)',
    degree: 'Master of Business Administration (M.B.A.)',
    field: 'Business Strategy',
    period: '2003 - 2005',
  },
  {
    id: 'edu-8',
    institution: 'University of New South Wales (UNSW)',
    degree: "Bachelor's degree in Business Strategy and Economic Management and Information System (B.Com.)",
    period: '2000 - 2003',
  },
];

export const certifications: CertificationItem[] = [
  { id: 'cert-1', year: '2026', title: 'Sertifikat Kompetensi Tenaga Pengajar Angkutan Barang Berbahaya di Jalan', issuer: 'Direktorat Jenderal Perhubungan Darat, Kementerian Perhubungan RI' },
  { id: 'cert-2', year: '2026', title: 'Lisensi K3, Keahlian K3 Umum', issuer: 'Kementerian Ketenagakerjaan RI' },
  { id: 'cert-3', year: '2026', title: 'Peningkatan Kapasitas Pengelola Lembaga Penempatan Tenaga Kerja Dalam Negeri pada Perusahaan Penempatan Tenaga Kerja Swasta (PPTKS)', issuer: 'Direktorat Bina Penempatan Tenaga Kerja, Kementerian Ketenagakerjaan RI' },
  { id: 'cert-4', year: '2026', title: 'Pelatihan Kepemimpinan dan Bela Negara KAMSELINDO Tahun 2026', issuer: 'Markas Besar Tentara Nasional Indonesia Sekolah Staf dan Komando' },
  { id: 'cert-5', year: '2026', title: 'Pelatihan dan Sertifikasi Sales Manager', issuer: 'Markplus Institut & BNSP' },
  { id: 'cert-6', year: '2026', title: 'Pelatihan dan Sertifikasi Sales Executive', issuer: 'Markplus Institut & BNSP' },
  { id: 'cert-7', year: '2026', title: 'Pelatihan dan Sertifikasi Ahli Keselamatan dan Kesehatan Kerja Umum Angkatan-1 T.A. 2026', issuer: 'Pusat Hiperkes dan Keselamatan Kerja Provinsi DKI Jakarta & BNSP' },
  { id: 'cert-8', year: '2025', title: 'Pelatihan Manajerial Investigasi Bagi Manajemen Perusahaan di Lingkungan KAMSELINDO T.A. 2025', issuer: 'Pusdiklat Reserse, Lembaga Pendidikan dan Latihan Kepolisian Negara RI' },
  { id: 'cert-9', year: '2025', title: 'The Complete Full-Stack Web Development Bootcamp', issuer: 'Udemy' },
  { id: 'cert-10', year: '2025', title: 'Surat Bukti Pendaftaran Kurator dan Pengurus (SBPKP)', issuer: 'Kementerian Hukum Republik Indonesia' },
  { id: 'cert-11', year: '2025', title: 'Pelatihan dan Ujian Sertifikasi Kurator & Pengurus Angkatan XI Tahun 2025', issuer: 'Himpunan Kurator dan Pengurus Indonesia (HKPI)' },
  { id: 'cert-12', year: '2024', title: 'Shodan (DAN-1)', issuer: 'Indonesian Kyokushin Karate Association, I.K.O. Matsushima International Karate Organization Kyokushinkaikan' },
  { id: 'cert-13', year: '2024', title: 'Diklat Kepemimpinan', issuer: 'Sekolah Staf dan Pimpinan, Lembaga Pendidikan dan Latihan Kepolisian Negara' },
  { id: 'cert-14', year: '2024', title: 'Ahli Kepabeanan', issuer: 'BNSP' },
  { id: 'cert-15', year: '2024', title: 'Sertifikasi Instruktur', issuer: 'BNSP' },
  { id: 'cert-16', year: '2024', title: 'Diklat Metodologi Pelatihan Kualifikasi IV Sekema "Instruktur"', issuer: 'KaaNou' },
  { id: 'cert-17', year: '2024', title: 'Diklat Auditor SMK-PAU (Sistem Manajemen Keselamatan Perusahaan Angkutan Umum)', issuer: 'Direktorat Jenderal Perhubungan Darat, Kementerian Perhubungan' },
  { id: 'cert-18', year: '2023', title: 'Diklat Paralegal LLAJ (Lalu Lintas dan Angkutan Jalan)', issuer: 'Badan Pembinaan Hukum Nasional, Kementerian Hukum dan HAM' },
  { id: 'cert-19', year: '2023', title: 'Diklat Investigasi LLAJ (Lalu Lintas dan Angkutan Jalan)', issuer: 'Komite Nasional Keselamatan Transportasi' },
  { id: 'cert-20', year: '2022', title: 'Sertifikasi Auditor Sistem Manajemen Pengamanan Obvitnas dan Objek Tertentu', issuer: 'BNSP' },
  { id: 'cert-21', year: '2022', title: 'Peningkatan Kemampuan Internal Auditor Sistem Manajemen Pengamanan', issuer: 'POLRI' },
  { id: 'cert-22', year: '2022', title: 'Sertifikasi Anggota Tim Penyusun AMDAL (ATPA)', issuer: 'BNSP' },
  { id: 'cert-23', year: '2022', title: 'Pelatihan AMDAL A & AMDAL B', issuer: 'Gajah Mada Yogyakarta' },
  { id: 'cert-24', year: '2022', title: 'Sertifikasi Mediator', issuer: 'The Center of Continuing Legal Education Fakultas Hukum Universitas Indonesia (CLE-FH UI)' },
  { id: 'cert-25', year: '2022', title: 'Sertifikasi Asesor Kompetensi', issuer: 'BNSP' },
  { id: 'cert-26', year: '2022', title: 'Pendidikan Profesi Advokat', issuer: 'Perkumpulan Profesi Pengacara Indonesia' },
  { id: 'cert-27', year: '2021', title: 'Program Profesionalitas Mini Magister Kebijakan Publik', issuer: 'Rumah Reformasi Kebijakan' },
  { id: 'cert-28', year: '2020', title: 'Train of Facilitator (TOF) Bela Negara', issuer: 'Kementerian Pertahanan RI' },
  { id: 'cert-29', year: '2020', title: 'Pelatihan Keamanan Kualifikasi Gada Utama', issuer: 'POLRI' },
  { id: 'cert-30', year: '2018', title: 'Pemantapan Nilai Nilai Kebangsaan (TAPLAI) HIPMI V', issuer: 'Lemhannas RI' },
  { id: 'cert-31', year: '2018', title: 'Sertifikasi Ahli Kepabeanan', issuer: 'Bea Cukai, Kementerian Keuangan RI' },
  { id: 'cert-32', year: '2018', title: 'Pelatihan Sistem Jaminan Halal (SJH)', issuer: 'LPPOM MUI' },
  { id: 'cert-33', year: '2017', title: 'Dutch Visitor Programme', issuer: 'Kementerian Ekonomi Belanda' },
  { id: 'cert-34', year: '2017', title: 'Pelatihan Train of Trainers (TOT) Program High Diploma in Supply Chain (HDSCM)', issuer: 'FIATA' },
  { id: 'cert-35', year: '2017', title: 'Pelatihan Train of Trainers (TOT) Program Pedagogy & Andragogy', issuer: 'FIATA' },
  { id: 'cert-36', year: '2016', title: 'Sertifikasi Supply Chain Manager', issuer: 'BNSP' },
  { id: 'cert-37', year: '2015', title: 'Sertifikasi Asesor Kompetensi', issuer: 'BNSP' },
  { id: 'cert-38', year: '2015', title: 'Pelatihan Sandler Management Solution', issuer: 'Sandler' },
  { id: 'cert-39', year: '2014', title: 'Certified International Supply Chain Professional (CISCP)', issuer: 'PASAS Singapore' },
  { id: 'cert-40', year: '2013', title: 'Sertifikasi Mengemudi Kendaraan Berat', issuer: 'POLRI' },
  { id: 'cert-41', year: '2013', title: 'Pelatihan Economic Driving', issuer: 'ISUZU Jepang' },
  { id: 'cert-42', year: '2010', title: 'Pelatihan Defensive Driving & Hazmat Transportation Training Grade B', issuer: 'APTB3' },
  { id: 'cert-43', year: '2004', title: 'Pelatihan Solution Selling', issuer: 'Megamart Australia' },
];

export const awards: AwardItem[] = [
  { id: 'awd-1', year: '2026', title: 'Piagam Penghargaan atas Dukungan terhadap Kegiatan Kejuaraan Pencak Silat Piala Komandan Sesko TNI Tingkat Pelajar se-Jawa Barat', issuer: 'Komandan Sekolah Staf dan Komando TNI' },
  { id: 'awd-2', year: '2025', title: 'Piagam Penghargaan telah Mendukung dan Menyukseskan Penyelenggaraan Peacemaker Justice Award Tahun 2025', issuer: 'Kementerian Hukum Republik Indonesia' },
  { id: 'awd-3', year: '2025', title: 'Piagam Penghargaan atas Partisipasi dan Bantuannya Dalam Penanganan Bencana alam di Aceh, Sumut dan Sumbar', issuer: 'Asisten Kapolri Bidang Logistik' },
  { id: 'awd-4', year: '2025', title: 'Indonesia Logistics Awards (ILA) Trucking Company of The Year', issuer: 'Supply Chain Indonesia' },
  { id: 'awd-5', year: '2025', title: 'Peserta THE BIG 5 Pelatihan dan Ujian Sertifikasi Kurator & Pengurus Angkatan XI Tahun 2025', issuer: 'Himpunan Kurator dan Pengurus Indonesia (HKPI)' },
  { id: 'awd-6', year: '2024/2025', title: 'Lulusan Peringkat Kedua Terbaik Program Studi Hukum Program Magister Periode Yudisium Semester Ganjil 2024/2025', issuer: 'Universitas Pelita Harapan', detail: 'IPK 3.92' },
  { id: 'awd-7', year: '2024', title: 'Bisnis Indonesia Logistics Award (BILA) Safety Excellence in Trucking Company', issuer: 'Bisnis Indonesia' },
  { id: 'awd-8', year: '2024', title: 'Indonesia Logistics Awards (ILA) Trucking Company of The Year', issuer: 'Supply Chain Indonesia' },
  { id: 'awd-9', year: '2023', title: 'Lulusan Terbaik Prodi Pendidikan Profesi Akuntansi Fakultas Ekonomi dan Bisnis', issuer: 'Universitas Katolik Indonesia Atma Jaya', detail: 'IPK 4.00' },
  { id: 'awd-10', year: '2023', title: 'Indonesia Logistics Awards (ILA) Trucking Company of The Year', issuer: 'Supply Chain Indonesia' },
  { id: 'awd-11', year: '2023', title: 'Sertifikat Penghargaan Atas Prestasi Akademik Semester Genap 2022/2023', issuer: 'Universitas Katolik Indonesia Atma Jaya', detail: 'IPK 4.00' },
  { id: 'awd-12', year: '2023', title: 'Sertifikat Penghargaan Atas Prestasi Akademik Semester Ganjil 2022/2023', issuer: 'Universitas Katolik Indonesia Atma Jaya', detail: 'IPK 4.00' },
  { id: 'awd-13', year: '2023', title: 'Piagam Penghargaan Prestasi Akademis Predikat CUM LAUDE', issuer: 'Institut Teknologi Sepuluh Nopember', detail: 'IPK 3.94' },
  { id: 'awd-14', year: '2022', title: 'Partisipasi dan Bantuan Dalam Penanganan Bencana Gempa di Cianjur, Jawa Barat', issuer: 'Direktur Jenderal Perhubungan Darat' },
  { id: 'awd-15', year: '2022', title: 'Bisnis Indonesia Logistics Award (BILA) Trucking Company of The Year', issuer: 'Bisnis Indonesia' },
  { id: 'awd-16', year: '2022', title: 'Penyelenggaraan Angkutan Lebaran', issuer: 'Menteri Perhubungan' },
  { id: 'awd-17', year: '2022', title: 'Kertas Karya Ilmiah Perseorangan Terbaik', issuer: 'Lemhannas RI' },
  { id: 'awd-18', year: '2019', title: 'Perusahaan Angkutan Darat Terbaik Tingkat Nasional', issuer: 'Kementerian Perhubungan' },
  { id: 'awd-19', year: '2019', title: 'Deklarasi Pengemudi Truk Sebagai Pelopor Keselamatan', issuer: 'Menteri Perhubungan' },
  { id: 'awd-20', year: '2017', title: 'The Best of Land Mode', issuer: 'Enseval' },
  { id: 'awd-21', year: '2017', title: 'The Best of on Time Delivery Land Mode', issuer: 'Enseval' },
  { id: 'awd-22', year: '2017', title: 'CEO of The Year Transportation and Forwarding Business', issuer: 'Seven Media' },
  { id: 'awd-23', year: '2017', title: 'Kemitraan dan Kerjasama Distribusi Produk', issuer: 'Orang Tua Group' },
  { id: 'awd-24', year: '2016', title: 'The Best of Transportation Innovation', issuer: 'Enseval' },
  { id: 'awd-25', year: '2016', title: 'The Best of Transportation Vendor', issuer: 'Enseval' },
  { id: 'awd-26', year: '2015', title: 'The Best Entrepreneur in Transportation Business of The Year', issuer: 'Seven Media' },
  { id: 'awd-27', year: '2015', title: 'Good Service', issuer: 'Nestle' },
  { id: 'awd-28', year: '2014', title: 'Best Land Transporter', issuer: 'Enseval' },
  { id: 'awd-29', year: '2014', title: 'First User FJ2523', issuer: 'Mitsubishi' },
  { id: 'awd-30', year: '2014', title: 'Hino Loyalty Awards', issuer: 'Hino' },
  { id: 'awd-31', year: '2014', title: 'Longest Drive', issuer: 'BMW Indonesia' },
];

export const publications: PublicationItem[] = [
  {
    id: 'pub-1',
    year: '2024',
    authors: 'Kyatmaja Lookman',
    title: 'THE ROLE OF ROAD TRAFFIC LAWS IN INCREASING COMPETITIVENESS AND OVERCOMING VIOLATIONS',
    venue: 'Lex Prospicit, 2(1), 19-31',
    href: 'http://dx.doi.org/10.19166/lp.v2i1.7954',
  },
  {
    id: 'pub-2',
    year: '2023',
    authors: 'Kyatmaja Lookman, Nyoman Pujawan & Reny Nadlifatin',
    title: 'Improving Innovative Capabilities of Trucking Company: Action Research Approach',
    venue: '13th Annual International Conference on Industrial Engineering and Operations Management',
    href: 'https://doi.org/10.46254/AN13.20230629',
  },
  {
    id: 'pub-3',
    year: '2023',
    authors: 'Kyatmaja Lookman',
    title: 'Kemampuan Berinovasi Perusahaan Truk Agar Tetap Kompetitif Di Era Industri 4.0',
    venue: 'Diss. Institut Teknologi Sepuluh Nopember',
    href: 'https://repository.its.ac.id/95858/',
  },
  {
    id: 'pub-4',
    year: '2023',
    authors: 'Kyatmaja Lookman, Nyoman Pujawan & Reny Nadlifatin',
    title: 'Innovative capabilities and competitive advantage in the era of industry 4.0: A study of trucking industry',
    venue: 'Research in Transportation Business & Management 47: 100947',
    href: 'https://www.sciencedirect.com/science/article/abs/pii/S2210539523000032',
  },
  {
    id: 'pub-5',
    year: '2022',
    authors: 'Kyatmaja Lookman, Nyoman Pujawan & Reny Nadlifatin',
    title: 'Measuring innovative capability maturity model of trucking companies in Indonesia',
    venue: 'Cogent Business & Management, 9:1, 2094854',
    href: 'https://doi.org/10.1080/23311975.2022.2094854',
  },
  {
    id: 'pub-6',
    year: '2022',
    authors: 'Kyatmaja Lookman, Nyoman Pujawan & Reny Nadlifatin',
    title: 'Do Market Orientation and Supply Chain Relationship Matter in Building Innovative Capability in Trucking Business?',
    venue: 'IEIM2022: The 3rd International Conference on Industrial Engineering and Industrial Management, Pages 20-26',
    href: 'https://dl.acm.org/doi/10.1145/3524338.3524342',
  },
  {
    id: 'pub-7',
    year: '2020',
    authors: 'Kyatmaja Lookman',
    title: 'Peran Transportasi Multimoda Guna Meningkatkan Daya Saing Industri Nasional',
    venue: 'Kertas Karya Ilmiah Perseorangan (TASKAP), Program Pendidikan Reguler Angkatan (PPRA) LX, Lembaga Ketahanan Nasional Republik Indonesia',
  },
];

// Media sosial publik. 
export const socialLinks: SocialLinkItem[] = [
  { label: 'LinkedIn', handle: 'in/kyatmaja', href: 'https://www.linkedin.com/in/kyatmaja/' },
  { label: 'Instagram', handle: '@kyatmaja', href: 'https://www.instagram.com/kyatmaja/' },
  { label: 'TikTok', handle: '@kyatmaja', href: 'https://www.tiktok.com/@kyatmaja' },
  { label: 'X', handle: '@kyatmaja', href: 'https://x.com/kyatmaja' },
  { label: 'Facebook', handle: 'kyatmaja', href: 'https://www.facebook.com/kyatmaja/' },
  { label: 'Facebook (Kyatmaja Lookman)', handle: 'kyatmajalookman', href: 'https://www.facebook.com/kyatmajalookman' },
  { label: 'ORCID', handle: 'Kyatmaja Lookman', href: 'https://orcid.org/0000-0001-9830-8967' },
  { label: 'Google Scholar', handle: 'Kyatmaja Lookman', href: 'https://scholar.google.com/citations?user=DvBTcqkAAAAJ&hl=en&oi=sra' },
  { label: 'Sinta', handle: 'Kyatmaja Lookman', href: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6988149' },
];