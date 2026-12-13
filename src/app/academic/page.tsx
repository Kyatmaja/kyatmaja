import type { Metadata } from 'next';
import { education } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';
import { GraduationCap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Profil Akademik & Pendidikan Lintas Disiplin',
  description:
    'Riwayat pendidikan Dr. Kyatmaja Lookman, B.Com., S.H., M.H., M.B.A., Ak. — Doktor Manajemen Teknologi ITS, Magister Hukum UPH, Profesi Akuntansi Atma Jaya, Lemhannas RI PPRA LX, MBA UTS, dan B.Com UNSW.',
  keywords: [
    'pendidikan Kyatmaja Lookman',
    'Doktor Manajemen Teknologi ITS',
    'Magister Hukum UPH',
    'Profesi Akuntansi Atma Jaya',
    'Lemhannas RI PPRA LX',
    'MBA University of Technology Sydney',
    'B.Com UNSW',
  ],
  alternates: {
    canonical: 'https://www.kyatmaja.com/academic',
  },
};

export default function AcademicPage() {
  return (
    <main>
      <PageIntro
        number="05"
        eyebrow="ACADEMIC PROFILE"
        title={
          <>
            Pendidikan dan <em>pengembangan ilmu.</em>
          </>
        }
        description="Latar belakang pendidikan lintas disiplin Dr. Kyatmaja Lookman, B.Com., S.H., M.H., M.B.A., Ak. di bidang manajemen teknologi, hukum, akuntansi, strategi bisnis, dan ketahanan nasional."
      />
      <section className="education-section section-pad">
        <div className="section-heading">
          <div>
            <div className="section-kicker">PENDIDIKAN</div>
            <h2>
              Lintas disiplin, <em>berkelanjutan.</em>
            </h2>
          </div>
          <p>
            Riwayat pendidikan tinggi dalam dan luar negeri yang membentuk pendekatan analisis
            multidisiplin.
          </p>
        </div>
        <div className="education-grid">
          {education.map((e) => (
            <article className="education-card" key={e.id}>
              <span className="edu-year">{e.period}</span>
              <GraduationCap size={20} />
              <h3>{e.degree}</h3>
              <p>{e.institution}</p>
              {e.field && <small>{e.field}</small>}
              {e.note && <small>{e.note}</small>}
            </article>
          ))}
        </div>
        <div className="page-copy" style={{ marginTop: 40 }}>
          <p>
            Bidang akademik dan penelitian yang menjadi perhatian meliputi kapabilitas inovasi
            perusahaan trucking, daya saing industri di era Industri 4.0, hubungan rantai pasok,
            transportasi multimoda, keselamatan angkutan jalan, serta regulasi lalu lintas dan
            angkutan jalan.
          </p>
        </div>
      </section>
    </main>
  );
}