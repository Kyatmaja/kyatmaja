import type { Metadata } from 'next';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { profile, socialLinks } from '@/data/profile';
import './globals.css';

const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.shortName,
  alternateName: [
    profile.fullName,
    'Dr. Kyatmaja Lookman',
    'Kyatmaja Lookman',
  ],
  url: 'https://www.kyatmaja.com',
  image: 'https://www.kyatmaja.com/images/kyatmaja-lookman.jpg',
  description: `${profile.headline}. ${profile.subheadline}`,
  jobTitle: [
    'Direktur Utama PT. Lookman Djaja Logistics',
    'Direktur Utama PT. Lookman Djaja Karoseri',
    'Direktur Utama PT. Lookman Djaja Land',
    'Direktur Utama PT. Pancanaka Nusantara Jaya',
    'Managing Partner Kantor Hukum Kamselindo dan Rekan',
    'Ketua Umum KAMSELINDO',
    'Ketua Umum Ikatan Keluarga Alumni SESKO TNI (IKATI)',
    'Dosen Universitas Kalbis',
    'Dewan Penasihat Institut Teknologi Sepuluh Nopember (ITS)',
  ],
  worksFor: [
    { '@type': 'Organization', name: 'PT. Lookman Djaja Logistics' },
    { '@type': 'Organization', name: 'PT. Lookman Djaja Karoseri' },
    { '@type': 'Organization', name: 'PT. Lookman Djaja Land' },
    { '@type': 'Organization', name: 'PT. Pancanaka Nusantara Jaya' },
    { '@type': 'Organization', name: 'PT. LSP Ekosistem Multimoda Indonesia' },
    { '@type': 'Organization', name: 'PT. Gudang Bang Indonesia' },
    { '@type': 'Organization', name: 'Kantor Hukum Kamselindo dan Rekan' },
    { '@type': 'CollegeOrUniversity', name: 'Universitas Kalbis' },
  ],
  memberOf: [
    { '@type': 'Organization', name: 'Perkumpulan Keamanan dan Keselamatan Indonesia (KAMSELINDO)' },
    { '@type': 'Organization', name: 'Ikatan Keluarga Alumni SESKO TNI (IKATI)' },
    { '@type': 'Organization', name: 'Perhimpunan Indonesia Tionghoa (INTI)' },
    { '@type': 'Organization', name: 'Perkumpulan Profesi Pengacara Indonesia (PROPINDO)' },
    { '@type': 'Organization', name: 'Komando Resimen Mahasiswa Indonesia (KOMENWA)' },
    { '@type': 'Organization', name: 'Masyarakat Sadar Seni Budaya dan Pariwisata (MASDARWIS)' },
    { '@type': 'Organization', name: 'Himpunan Kurator dan Pengurus Indonesia (HKPI)' },
  ],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Institut Teknologi Sepuluh Nopember (ITS)' },
    { '@type': 'CollegeOrUniversity', name: 'Universitas Pelita Harapan (UPH)' },
    { '@type': 'CollegeOrUniversity', name: 'Universitas Katolik Indonesia Atma Jaya' },
    { '@type': 'CollegeOrUniversity', name: 'University of Technology Sydney (UTS)' },
    { '@type': 'CollegeOrUniversity', name: 'University of New South Wales (UNSW)' },
    { '@type': 'Organization', name: 'Lembaga Ketahanan Nasional Republik Indonesia (Lemhannas RI)' },
  ],
  knowsAbout: [
    'Transportasi dan Logistik Indonesia',
    'Manajemen Rantai Pasok dan Supply Chain',
    'Karoseri Kendaraan Niaga dan Manufaktur',
    'Transportasi Multimoda',
    'Keselamatan Transportasi Darat dan SMK-PAU',
    'Angkutan Barang Berbahaya (B3 / Hazmat)',
    'Hukum Bisnis dan Lalu Lintas Angkutan Jalan (LLAJ)',
    'Kurator dan Pengurus Kepailitan',
    'Mediator dan Penyelesaian Sengketa',
    'Sistem Manajemen Pengamanan Obvitnas',
    'Keselamatan dan Kesehatan Kerja (K3 Umum)',
    'Kepabeanan dan Ekspor Impor',
    'Manajemen Teknologi dan Inovasi Industri 4.0',
    'Tata Kelola Perusahaan dan Akuntansi',
  ],
  sameAs: socialLinks.map((item) => item.href),
};

export const metadata: Metadata = {
<<<<<<< HEAD
  metadataBase: new URL('https://kyatmaja.com'),
  title: { default: 'Kyatmaja Lookman | Professional Profile', template: '%s | Kyatmaja Lookman' },
  description: 'Profil profesional Kyatmaja Lookman: kepemimpinan bisnis, transportasi dan logistik, praktik hukum, akademik, serta publikasi.',
=======
  metadataBase: new URL('https://www.kyatmaja.com'),
  title: {
    default: 'Kyatmaja Lookman — Pemimpin Industri Logistik, Praktisi Hukum & Akademisi',
    template: '%s | Kyatmaja Lookman',
  },
  description:
    'Situs resmi Dr. Kyatmaja Lookman, B.Com., S.H., M.H., M.B.A., Ak. — Direktur Utama Lookman Djaja, Ketua Umum KAMSELINDO, praktisi hukum, kurator, mediator, dan akademisi.',
  keywords: [
    'Kyatmaja Lookman',
    'Dr. Kyatmaja Lookman',
    'Dr. Kyatmaja Lookman B.Com. S.H. M.H. M.B.A. Ak.',
    'Lookman Djaja',
    'PT. Lookman Djaja Logistics',
    'PT. Lookman Djaja Karoseri',
    'PT. Lookman Djaja Land',
    'KAMSELINDO',
    'Perkumpulan Keamanan dan Keselamatan Indonesia',
    'Kantor Hukum Kamselindo dan Rekan',
    'IKATI SESKO TNI',
    'transportasi dan logistik Indonesia',
    'perusahaan truk terbaik Indonesia',
    'karoseri kendaraan niaga',
    'manajemen rantai pasok',
    'supply chain management Indonesia',
    'transportasi multimoda',
    'keselamatan transportasi darat',
    'SMK-PAU angkutan umum',
    'angkutan barang berbahaya B3',
    'kurator dan pengurus kepailitan',
    'mediator bersertifikat',
    'hukum lalu lintas dan angkutan jalan',
    'auditor pengamanan obvitnas',
    'ahli kepabeanan',
    'manajemen teknologi ITS',
    'publikasi ilmiah logistik',
  ],
>>>>>>> 5022fe4 (enrich SEO metadata dan person schema)
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
<<<<<<< HEAD
  openGraph: { title: 'Kyatmaja Lookman | Professional Profile', description: 'Business leadership, transportation & logistics, legal practice, and thought leadership.', images: ['/images/kyatmaja-lookman.jpg'], type: 'website' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body><SiteHeader/>{children}<SiteFooter/></body></html>;
=======
  openGraph: {
    title: 'Kyatmaja Lookman — Pemimpin Industri Logistik, Praktisi Hukum & Akademisi',
    description:
      'Profil resmi Dr. Kyatmaja Lookman: kepemimpinan industri logistik & karoseri (Lookman Djaja), ketua umum KAMSELINDO, praktisi hukum, kurator, mediator, dan publikasi ilmiah.',
    url: 'https://www.kyatmaja.com',
    siteName: 'Kyatmaja Lookman',
    images: ['/images/kyatmaja-lookman.jpg'],
    type: 'website',
    locale: 'id_ID',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
>>>>>>> 5022fe4 (enrich SEO metadata dan person schema)
}