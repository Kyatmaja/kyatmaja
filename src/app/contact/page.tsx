import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Linkedin } from 'lucide-react';
import { profile, socialLinks } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Kontak & Kolaborasi Profesional — Dr. Kyatmaja Lookman',
  description: `Hubungi ${profile.fullName} untuk kolaborasi industri transportasi dan logistik, diskusi keselamatan transportasi KAMSELINDO, pendampingan hukum, kegiatan akademik, atau undangan narasumber.`,
  keywords: [
    'kontak Kyatmaja Lookman',
    'hubungi Dr. Kyatmaja Lookman',
    'narasumber logistik dan transportasi',
    'kolaborasi Lookman Djaja',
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
              <a className="page-link" href={linkedIn.href} target="_blank" rel="noreferrer">
                Kunjungi LinkedIn <ArrowUpRight size={15} />
              </a>
            )}
          </article>
          <article className="page-card">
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
      </section>
    </main>
  );
}