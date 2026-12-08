import type { Metadata } from 'next';
import { BadgeCheck } from 'lucide-react';
import { certifications } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = { title: 'Training & Certification' };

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
        description="Pelatihan, sertifikasi kompetensi, dan pendidikan profesional di bidang transportasi, keselamatan, hukum, kepemimpinan, dan teknologi."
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
                {items.map((c) => (
                  <article className="award-card" key={c.id}>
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
          Daftar ini mencakup pelatihan dan sertifikasi yang tercatat dalam curriculum vitae.
        </p>
      </section>
    </main>
  );
}