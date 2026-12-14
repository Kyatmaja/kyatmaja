import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Bisnis & Kepemimpinan — Lookman Djaja Group & Ekosistem Multimoda',
  description:
    'Kepemimpinan bisnis Dr. Kyatmaja Lookman, B.Com., S.H., M.H., M.B.A., Ak. pada PT. Lookman Djaja Logistics, PT. Lookman Djaja Land, PT. Pancanaka Nusantara Jaya, PT. LSP Ekosistem Multimoda Indonesia, dan PT. Gudang Bang Indonesia.',
  keywords: [
    'Lookman Djaja',
    'lookmandjaja.com',
    'PT. Lookman Djaja Logistics',
    'PT. Lookman Djaja Land',
    'lookmandjajaland.com',
    'PT. Pancanaka Nusantara Jaya',
    'PT. LSP Ekosistem Multimoda Indonesia',
    'PT. Gudang Bang Indonesia',
    'gudangbang.com',
    'perusahaan logistik dan transportasi Indonesia',
    'pergudangan dan properti logistik Indonesia',
  ],
  openGraph: {
    title: 'Bisnis & Kepemimpinan — Lookman Djaja Group & Ekosistem Multimoda',
    description:
      'Kepemimpinan Dr. Kyatmaja Lookman pada sektor logistik, angkutan darat, properti/lahan, pergudangan, dan sertifikasi ekosistem multimoda di Indonesia.',
    url: 'https://www.kyatmaja.com/business',
    siteName: 'Kyatmaja Lookman',
    type: 'website',
    locale: 'id_ID',
  },
  alternates: {
    canonical: 'https://www.kyatmaja.com/business',
  },
};

interface CompanyItem {
  name: string;
  role: string;
  period: string;
  focus: string;
  url?: string;
  linkLabel?: string;
}

const companies: CompanyItem[] = [
  {
    name: 'PT. Lookman Djaja Logistics',
    role: 'Direktur Utama',
    period: '2005 — Sekarang',
    focus: 'Logistik, angkutan darat & rantai pasok',
    url: 'https://www.lookmandjaja.com/',
    linkLabel: 'Kunjungi Lookman Djaja',
  },
  {
    name: 'PT. Lookman Djaja Land',
    role: 'Direktur Utama',
    period: '2014 — Sekarang',
    focus: 'Pengelolaan aset & pengembangan properti',
    url: 'https://lookmandjajaland.com/',
    linkLabel: 'Kunjungi Lookman Djaja Land',
  },
  {
    name: 'PT. Gudang Bang Indonesia',
    role: 'Komisaris',
    period: '2016 — Sekarang',
    focus: 'Tata kelola & ekosistem pergudangan',
    url: 'https://gudangbang.com/',
    linkLabel: 'Kunjungi Gudang Bang',
  },
  {
    name: 'PT. LSP Ekosistem Multimoda Indonesia',
    role: 'Komisaris',
    period: '2020 — Sekarang',
    focus: 'Sertifikasi kompetensi ekosistem multimoda',
  },
  {
    name: 'PT. Pancanaka Nusantara Jaya',
    role: 'Direktur Utama',
    period: '2021 — Sekarang',
    focus: 'Pengembangan usaha & strategi korporasi',
  },
];

export default function BusinessPage() {
  return (
    <main>
      <PageIntro
        number="03"
        eyebrow="BUSINESS & LEADERSHIP"
        title={
          <>
            Bisnis, industri, dan <em>kepemimpinan.</em>
          </>
        }
        description="Kepemimpinan Dr. Kyatmaja Lookman, B.Com., S.H., M.H., M.B.A., Ak. pada kelompok usaha Lookman Djaja dan ekosistem logistik, pergudangan, properti, serta transportasi multimoda di Indonesia."
      />
      <section className="page-content section-pad">
        <p className="page-lead">
          Pengalaman profesional yang berakar pada industri transportasi dan logistik sejak 2005,
          dengan pengembangan usaha pada trucking, rantai pasok, properti/lahan, pergudangan, serta
          sertifikasi ekosistem multimoda.
        </p>
        <div className="page-copy">
          <p>
            Aktivitas bisnis yang tercantum di halaman ini menyajikan peran kepemimpinan dan
            pengawasan korporasi di berbagai entitas usaha yang berfokus pada efisiensi rantai
            pasok, standar keselamatan armada, serta daya saing industri nasional.
          </p>
        </div>
        <div className="page-card-grid">
          {companies.map((company) => (
            <article className="page-card" key={company.name}>
              <span className="timeline-area">{company.focus}</span>
              <h2>{company.name}</h2>
              <p>
                <strong>{company.role}</strong> · {company.period}
              </p>
              {company.url && (
                <a
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="page-link"
                >
                  {company.linkLabel ?? 'Kunjungi situs resmi'} <ArrowUpRight size={15} />
                </a>
              )}
            </article>
          ))}
        </div>
        <Link href="/experience" className="page-link">
          Lihat seluruh pengalaman profesional <ArrowUpRight size={15} />
        </Link>
      </section>
    </main>
  );
}