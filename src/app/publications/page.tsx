import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { publications, profile } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Publikasi Ilmiah, Disertasi & Riset — Dr. Kyatmaja Lookman',
  description: `Kumpulan publikasi ilmiah, artikel jurnal internasional, prosiding konferensi, disertasi, dan TASKAP Lemhannas RI oleh ${profile.fullName} di bidang inovasi trucking, rantai pasok, transportasi multimoda, dan hukum lalu lintas.`,
  keywords: [
    'publikasi Kyatmaja Lookman',
    'Dr. Kyatmaja Lookman publikasi ilmiah',
    'jurnal logistik dan trucking Indonesia',
    'disertasi manajemen teknologi ITS',
    'TASKAP Lemhannas RI transportasi multimoda',
    'inovasi kapabilitas perusahaan trucking',
    'rantai pasok dan rantai nilai logistik',
    'hukum lalu lintas dan angkutan jalan',
  ],
  openGraph: {
    title: 'Publikasi Ilmiah & Riset — Dr. Kyatmaja Lookman',
    description: `Riset, jurnal, prosiding, dan kajian strategis oleh ${profile.fullName} mengenai industri trucking, rantai pasok, multimoda, dan regulasi transportasi.`,
    url: 'https://www.kyatmaja.com/publications',
    siteName: 'Kyatmaja Lookman',
    type: 'website',
    locale: 'id_ID',
  },
  alternates: {
    canonical: 'https://www.kyatmaja.com/publications',
  },
};

const researchPillars = [
  {
    title: 'Inovasi & Daya Saing Trucking',
    desc: 'Kajian kapabilitas inovasi perusahaan angkutan truk, adopsi teknologi, dan penguatan daya saing di era Industri 4.0.',
  },
  {
    title: 'Rantai Pasok & Multimoda',
    desc: 'Analisis efisiensi rantai pasok, rantai nilai (value chain), serta integrasi transportasi dan logistik multimoda.',
  },
  {
    title: 'Kebijakan & Hukum Transportasi',
    desc: 'Perspektif regulasi lalu lintas dan angkutan jalan (LLAJ), keselamatan angkutan, dan tata kelola strategis nasional.',
  },
];

export default function PublicationsPage() {
  return (
    <main>
      <PageIntro
        number="06"
        eyebrow="PUBLICATIONS & THOUGHT LEADERSHIP"
        title={
          <>
            Riset, publikasi, dan <em>gagasan.</em>
          </>
        }
        description={`Karya akademik, publikasi jurnal, prosiding ilmiah, dan kajian strategis oleh ${profile.fullName} yang membahas inovasi industri trucking, rantai pasok, transportasi multimoda, serta kebijakan dan hukum transportasi.`}
      />

      <section className="section-pad">
        <div className="section-heading">
          <div>
            <div className="section-kicker">FOKUS RISET &amp; GAGASAN</div>
            <h2>
              Jembatan antara <em>praktik industri dan keilmuan.</em>
            </h2>
          </div>
          <p>
            Pengalaman lebih dari dua dekade memimpin operasi transportasi, logistik, dan praktik
            hukum menjadi landasan empiris dalam setiap kajian dan publikasi.
          </p>
        </div>

        <div className="page-card-grid" style={{ marginBottom: 40 }}>
          {researchPillars.map((pillar) => (
            <article className="page-card" key={pillar.title}>
              <span className="timeline-area">
                <BookOpen size={14} style={{ display: 'inline', marginRight: 6 }} />
                BIDANG KAJIAN
              </span>
              <h3>{pillar.title}</h3>
              <p>{pillar.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="publication-section section-pad">
        <div className="section-heading">
          <div>
            <div className="section-kicker">DAFTAR PUBLIKASI</div>
            <h2>
              Karya tulis dan <em>kajian terpilih.</em>
            </h2>
          </div>
          <p>
            Meliputi publikasi ilmiah terindeks/prosiding, karya akademik, serta kajian strategis
            yang tercatat dalam profil.
          </p>
        </div>

        <div className="publication-list">
          {publications.map((p) => (
            <article className="publication-item" key={p.id}>
              <span className="pub-year">{p.year}</span>
              <div className="pub-content">
                <h3>{p.title}</h3>
                <p>
                  {p.authors} · <em>{p.venue}</em>
                </p>
              </div>
              {p.href ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Buka publikasi ${p.title}`}
                >
                  <ArrowUpRight size={19} />
                </a>
              ) : (
                <span className="pub-no-link">TASKAP</span>
              )}
            </article>
          ))}
        </div>

        <div className="page-copy" style={{ marginTop: 36 }}>
          <p>
            Untuk keperluan sitasi akademik, diskusi riset kolaboratif, atau permintaan salinan
            karya tulis yang tersedia, silakan hubungi melalui{' '}
            <Link href="/contact" className="text-link">
              halaman kontak <ArrowUpRight size={15} />
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}