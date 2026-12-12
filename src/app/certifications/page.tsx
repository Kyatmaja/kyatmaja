import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { certifications, profile } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Pelatihan & Sertifikasi Kompetensi — Dr. Kyatmaja Lookman',
  description: `Daftar pelatihan dan sertifikasi nasional maupun internasional ${profile.fullName}: Kurator & Pengurus Kepailitan, Mediator Bersertifikat, Advokat, Ahli Kepabeanan, Auditor Pengamanan Obvitnas, Ahli K3 Umum, dan Keselamatan Transportasi.`,
  keywords: [
    'sertifikasi Kyatmaja Lookman',
    'kurator dan pengurus kepailitan',
    'mediator bersertifikat',
    'ahli kepabeanan',
    'auditor sistem manajemen pengamanan obvitnas',
    'ahli K3 umum',
    'sertifikasi keselamatan transportasi',
  ],
  openGraph: {
    title: 'Pelatihan & Sertifikasi Kompetensi — Dr. Kyatmaja Lookman',
    description: `Rekam jejak sertifikasi kompetensi hukum, kepabeanan, pengamanan, K3, dan transportasi milik ${profile.fullName}.`,
    url: 'https://www.kyatmaja.com/certifications',
    siteName: 'Kyatmaja Lookman',
    type: 'website',
    locale: 'id_ID',
  },
  alternates: {
    canonical: 'https://www.kyatmaja.com/certifications',
  },
};

const years = Array.from(new Set(certifications.map((c) => c.year)));

export default function CertificationsPage() {
  return (
    <main>
      <PageIntro
        number="06"
        eyebrow="TRAINING & CERTIFICATION"
        title={
          <>
            Pelatihan dan <em>sertifikasi.</em>
          </>
        }
        description={`Pelatihan, sertifikasi kompetensi, dan pendidikan profesional ${profile.fullName} di bidang transportasi, keselamatan, hukum, kepailitan, kepabeanan, pengamanan, dan kepemimpinan.`}
      />
      <section className="awards-section section-pad">
        {years.map((year) => {
          const items = certifications.filter((c) => c.year === year);
          return (
            <div key={year} style={{ marginBottom: 48 }}>
              <div className="section-kicker" style={{ marginBottom: 20 }}>
                {year} / {items.length} SERTIFIKASI
              </div>
              <div className="awards-grid">
                {items.map((c, index) => (
                  <article className="award-card" key={`${c.year}-${c.title}-${index}`}>
                    <BadgeCheck size={20} />
                    <span>{c.year}</span>
                    <h3>{c.title}</h3>
                    <p>{c.issuer}</p>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
        <p className="page-copy" style={{ marginTop: 28 }}>
          Sertifikasi di atas mendukung praktik lintas disiplin antara manajemen logistik, hukum
          korporasi, dan keselamatan. Lihat juga{' '}
          <Link href="/academic" className="text-link">
            latar belakang pendidikan akademik <ArrowUpRight size={15} />
          </Link>
          .
        </p>
      </section>
    </main>
  );
}