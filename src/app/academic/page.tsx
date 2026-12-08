import type { Metadata } from 'next';
import { education } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';
import { GraduationCap } from 'lucide-react';

export const metadata: Metadata = { title: 'Academic Profile' };

export default function AcademicPage() {
  return (
    <main>
      <PageIntro
        number="05"
        eyebrow="ACADEMIC PROFILE"
        title={<>Pendidikan dan <em>pengembangan ilmu.</em></>}
        description="Latar belakang pendidikan, pengajaran, dan fokus keilmuan."
      />
      <section className="education-section section-pad">
        <div className="section-heading">
          <div>
            <div className="section-kicker">PENDIDIKAN</div>
            <h2>Lintas disiplin, <em>berkelanjutan.</em></h2>
          </div>
          <p>Riwayat pendidikan yang tercantum dalam CV, termasuk program yang sedang ditempuh.</p>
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
            Bidang akademik dan penelitian yang menjadi perhatian meliputi kapabilitas inovasi perusahaan
            trucking, daya saing industri, hubungan rantai pasok, transportasi multimoda, serta regulasi
            lalu lintas dan angkutan jalan.
          </p>
        </div>
      </section>
    </main>
  );
}