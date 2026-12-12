import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Award } from 'lucide-react';
import { awards, profile } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Penghargaan & Prestasi Nasional dan Internasional — Dr. Kyatmaja Lookman',
  description: `Daftar penghargaan profesional dan prestasi akademik ${profile.fullName} bersama Lookman Djaja: Indonesia Logistics Awards (ILA) Trucking Company of The Year, Bisnis Indonesia Logistics Award (BILA) Safety Excellence, Cum Laude Doktor ITS, Lulusan Terbaik IPK 4.00 Atma Jaya, dan penghargaan Kementerian Perhubungan.`,
  keywords: [
    'penghargaan Kyatmaja Lookman',
    'Dr. Kyatmaja Lookman penghargaan',
    'Indonesia Logistics Awards Trucking Company of The Year',
    'Bisnis Indonesia Logistics Award Safety Excellence',
    'Lookman Djaja penghargaan logistik',
    'CEO of The Year Transportation and Forwarding',
    'lulusan terbaik Cum Laude Doktor ITS',
    'lulusan terbaik IPK 4.00 Atma Jaya',
  ],
  openGraph: {
    title: 'Penghargaan & Prestasi — Dr. Kyatmaja Lookman',
    description: `Rekam jejak penghargaan industri logistik, keselamatan transportasi, kepemimpinan korporasi, dan prestasi akademik ${profile.fullName}.`,
    url: 'https://www.kyatmaja.com/awards',
    siteName: 'Kyatmaja Lookman',
    type: 'website',
    locale: 'id_ID',
  },
  alternates: {
    canonical: 'https://www.kyatmaja.com/awards',
  },
};

export default function AwardsPage() {
  return (
    <main>
      <PageIntro
        number="07"
        eyebrow="AWARDS & RECOGNITION"
        title={
          <>
            Penghargaan dan <em>pengakuan.</em>
          </>
        }
        description={`Penghargaan profesional di bidang transportasi, logistik, keselamatan angkutan jalan, kepemimpinan korporasi, serta prestasi akademik ${profile.fullName}.`}
      />
      <section className="awards-section section-pad">
        <div className="awards-grid">
          {awards.map((a, index) => (
            <article className="award-card" key={`${a.year}-${a.title}-${index}`}>
              <Award size={20} />
              <span>{a.year}</span>
              <h3>{a.title}</h3>
              <p>{a.issuer}</p>
              {'detail' in a && a.detail ? <small>{a.detail}</small> : null}
            </article>
          ))}
        </div>
        <p className="page-copy" style={{ marginTop: 28 }}>
          Penghargaan di atas mencerminkan pengakuan tingkat nasional dan industri atas keunggulan
          operasional logistik, keselamatan transportasi darat, pengabdian masyarakat, serta
          capaian akademik. Informasi lebih lanjut mengenai perjalanan karier dapat dilihat di{' '}
          <Link href="/experience" className="text-link">
            halaman pengalaman profesional <ArrowUpRight size={15} />
          </Link>
          .
        </p>
      </section>
    </main>
  );
}