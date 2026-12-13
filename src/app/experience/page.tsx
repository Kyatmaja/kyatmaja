import type { Metadata } from 'next';
import { experience } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Pengalaman Profesional & Kepemimpinan Lintas Sektor',
  description:
    'Rekam jejak lebih dari 20 tahun Dr. Kyatmaja Lookman, B.Com., S.H., M.H., M.B.A., Ak. sebagai Direktur Utama PT. Lookman Djaja Logistics, Managing Partner Kantor Hukum Kamselindo dan Rekan, Dosen Universitas Kalbis, serta Dewan Penasihat ITS.',
  keywords: [
    'pengalaman Kyatmaja Lookman',
    'Direktur Utama Lookman Djaja',
    'Managing Partner Kantor Hukum Kamselindo dan Rekan',
    'Dosen Universitas Kalbis',
    'Dewan Penasihat ITS',
    'kepemimpinan logistik dan hukum',
  ],
  alternates: {
    canonical: 'https://www.kyatmaja.com/experience',
  },
};

export default function ExperiencePage() {
  return (
    <main>
      <PageIntro
        number="02"
        eyebrow="PROFESSIONAL EXPERIENCE"
        title={
          <>
            Pengalaman dan <em>kepemimpinan.</em>
          </>
        }
        description="Peran profesional dan kepemimpinan Dr. Kyatmaja Lookman, B.Com., S.H., M.H., M.B.A., Ak. di sektor transportasi, logistik, properti, praktik hukum, dan pendidikan tinggi."
      />
      <section className="experience-section section-pad">
        <div className="experience-layout">
          <aside className="experience-aside">
            <span className="aside-number">
              20<span>+</span>
            </span>
            <p>Tahun perjalanan profesional dalam sektor trucking, transportasi, dan logistik.</p>
            <div className="aside-rule" />
            <p className="aside-note">
              Fokus: inovasi, keselamatan transportasi, tata kelola hukum, daya saing, dan
              kolaborasi lintas sektor.
            </p>
          </aside>
          <div className="timeline">
            {experience.map((e) => (
              <article className="timeline-item" key={e.id}>
                <div className="timeline-dot" />
                <div className="timeline-main">
                  <span className="timeline-area">{e.area}</span>
                  <h3>{e.role}</h3>
                  <p>
                    {e.org} · {e.location}
                  </p>
                  {e.summary && <small>{e.summary}</small>}
                </div>
                <time>{e.period}</time>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}