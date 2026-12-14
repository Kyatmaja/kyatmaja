import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Globe, Linkedin } from 'lucide-react';
import { profile, socialLinks } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Kontak & Kolaborasi Profesional — Dr. Kyatmaja Lookman',
  description: `Hubungi ${profile.fullName} untuk kolaborasi industri transportasi dan logistik, pengelolaan properti, pergudangan, diskusi keselamatan transportasi KAMSELINDO, pendampingan hukum, kegiatan akademik, atau undangan narasumber.`,
  keywords: [
    'kontak Kyatmaja Lookman',
    'hubungi Dr. Kyatmaja Lookman',
    'narasumber logistik dan transportasi',
    'kolaborasi Lookman Djaja',
    'lookmandjaja.com',
    'lookmandjajaland.com',
    'gudangbang.com',
    'kamselindo.com',
    'Kantor Hukum Kamselindo dan Rekan',
    'LinkedIn Kyatmaja Lookman',
  ],
  openGraph: {
    title: 'Kontak & Kolaborasi — Dr. Kyatmaja Lookman',
    description: `Kanal resmi untuk membuka kolaborasi profesional, diskusi industri, dan kegiatan akademik bersama ${profile.fullName}.`,
    url: 'https://www.kyatmaja.com/contact',
    siteName: 'Kyatmaja Lookman',
    type: 'website',
    locale: 'id_ID',
  },
  alternates: {
    canonical: 'https://www.kyatmaja.com/contact',
  },
};

const ecosystemLinks = [
  {
    category: 'TRANSPORTASI & LOGISTIK',
    name: 'Lookman Djaja',
    description: 'Layanan logistik, angkutan darat, dan manajemen rantai pasok nasional.',
    href: 'https://www.lookmandjaja.com/',
    label: 'Kunjungi Lookman Djaja',
  },
  {
    category: 'PROPERTI & PENGELOLAAN ASET',
    name: 'Lookman Djaja Land',
    description: 'Pengembangan properti, kawasan komersial, dan pengelolaan aset strategis.',
    href: 'https://lookmandjajaland.com/',
    label: 'Kunjungi Lookman Djaja Land',
  },
  {
    category: 'EKOSISTEM PERGUDANGAN',
    name: 'Gudang Bang',
    description: 'Solusi tata kelola dan fasilitas pergudangan terintegrasi.',
    href: 'https://gudangbang.com/',
    label: 'Kunjungi Gudang Bang',
  },
  {
    category: 'ORGANISASI KESELAMATAN',
    name: 'KAMSELINDO',
    description: 'Perkumpulan Keamanan dan Keselamatan Indonesia untuk transportasi dan industri.',
    href: 'https://kamselindo.com/',
    label: 'Kunjungi KAMSELINDO',
  },
];

export default function ContactPage() {
  const linkedIn = socialLinks.find((s) => s.label === 'LinkedIn');

  return (
    <main>
      <PageIntro
        number="09"
        eyebrow="CONTACT"
        title={
          <>
            Mari membuka <em>kolaborasi.</em>
          </>
        }
        description={`Kanal komunikasi resmi ${profile.fullName} untuk diskusi profesional, kolaborasi industri, konsultasi hukum, kegiatan akademik, maupun undangan sebagai narasumber.`}
      />
      <section className="page-content section-pad">
        <p className="page-lead">
          Saya terbuka untuk percakapan dan kolaborasi yang mendorong kemajuan industri logistik,
          pengembangan keilmuan, tata kelola hukum, dan keselamatan transportasi nasional.
        </p>
        <div className="page-card-grid">
          <article className="page-card">
            <Linkedin size={24} />
            <h2>LinkedIn</h2>
            <p>
              Untuk jejaring profesional, korespondensi eksekutif, dan komunikasi terkait
              kolaborasi bisnis maupun akademik.
            </p>
            {linkedIn && (
              <a
                className="page-link"
                href={linkedIn.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Kunjungi LinkedIn <ArrowUpRight size={15} />
              </a>
            )}
          </article>
          <article className="page-card">
            <Globe size={24} />
            <h2>Media sosial &amp; profil publik</h2>
            <p>
              Untuk mengikuti aktivitas organisasi, publikasi ilmiah (ORCID), dan menghubungi
              melalui kanal publik resmi.
            </p>
            <Link className="page-link" href="/media">
              Lihat semua kanal <ArrowUpRight size={15} />
            </Link>
          </article>
        </div>

        <div className="page-copy" style={{ marginTop: 40 }}>
          <h2>Laman resmi perusahaan &amp; organisasi</h2>
          <p>
            Untuk kebutuhan operasional, kemitraan usaha, maupun program keselamatan transportasi,
            Anda juga dapat langsung mengunjungi laman resmi entitas berikut:
          </p>
        </div>
        <div className="page-card-grid">
          {ecosystemLinks.map((item) => (
            <article className="page-card" key={item.name}>
              <span className="timeline-area">{item.category}</span>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <a
                className="page-link"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label} <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}