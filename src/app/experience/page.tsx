import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { experience } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Pengalaman Profesional & Kepemimpinan Lintas Sektor',
  description:
    'Rekam jejak lebih dari 20 tahun Dr. Kyatmaja Lookman, B.Com., S.H., M.H., M.B.A., Ak. sebagai Direktur Utama PT. Lookman Djaja Logistics, Direktur Utama PT. Lookman Djaja Land, Komisaris PT. Gudang Bang Indonesia, Managing Partner Kantor Hukum Kamselindo dan Rekan, Dosen Universitas Kalbis, serta Dewan Penasihat ITS.',
  keywords: [
    'pengalaman Kyatmaja Lookman',
    'Direktur Utama Lookman Djaja',
    'lookmandjaja.com',
    'PT. Lookman Djaja Land',
    'lookmandjajaland.com',
    'PT. Gudang Bang Indonesia',
    'gudangbang.com',
    'Kantor Hukum Kamselindo dan Rekan',
    'kamselindo.com',
    'Dosen Universitas Kalbis',
    'Dewan Penasihat ITS',
    'kepemimpinan logistik dan hukum',
  ],
  openGraph: {
    title: 'Pengalaman Profesional & Kepemimpinan Lintas Sektor',
    description:
      'Lebih dari 20 tahun kepemimpinan Dr. Kyatmaja Lookman di bidang logistik, transportasi darat, pengembangan lahan/properti, pergudangan, hukum, dan akademik.',
    url: 'https://www.kyatmaja.com/experience',
    siteName: 'Kyatmaja Lookman',
    type: 'website',
    locale: 'id_ID',
  },
  alternates: {
    canonical: 'https://www.kyatmaja.com/experience',
  },
};

function getRelatedExternalLink(org: string, role: string): { href: string; label: string } | null {
  const combined = `${org} ${role}`.toLowerCase();

  if (combined.includes('lookman djaja land')) {
    return { href: 'https://lookmandjajaland.com/', label: 'Laman Lookman Djaja Land' };
  }
  if (combined.includes('gudang bang')) {
    return { href: 'https://gudangbang.com/', label: 'Laman Gudang Bang' };
  }
  if (combined.includes('lookman djaja')) {
    return { href: 'https://www.lookmandjaja.com/', label: 'Laman Lookman Djaja' };
  }
  if (combined.includes('kamselindo')) {
    return { href: 'https://kamselindo.com/', label: 'Laman KAMSELINDO' };
  }

  return null;
}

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
            {experience.map((e) => {
              const relatedLink = getRelatedExternalLink(e.org, e.role);

              return (
                <article className="timeline-item" key={e.id}>
                  <div className="timeline-dot" />
                  <div className="timeline-main">
                    <span className="timeline-area">{e.area}</span>
                    <h3>{e.role}</h3>
                    <p>
                      {e.org} · {e.location}
                    </p>
                    {e.summary && <small>{e.summary}</small>}
                    {relatedLink && (
                      <div style={{ marginTop: 10 }}>
                        <a
                          href={relatedLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link"
                        >
                          {relatedLink.label} <ArrowUpRight size={15} />
                        </a>
                      </div>
                    )}
                  </div>
                  <time>{e.period}</time>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}