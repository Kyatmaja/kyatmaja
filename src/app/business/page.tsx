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
    'PT. Lookman Djaja Logistics',
    'PT. Lookman Djaja Land',
    'PT. Pancanaka Nusantara Jaya',
    'PT. LSP Ekosistem Multimoda Indonesia',
    'PT. Gudang Bang Indonesia',
    'perusahaan logistik dan transportasi Indonesia',
  ],
  alternates: {
    canonical: 'https://www.kyatmaja.com/business',
  },
};

const companies = [
  ['PT. Lookman Djaja Logistics', 'Direktur Utama', '2005 — Sekarang', 'Logistik, angkutan darat & rantai pasok'],
  ['PT. Lookman Djaja Land', 'Direktur Utama', '2014 — Sekarang', 'Pengelolaan aset & pengembangan properti'],
  ['PT. Gudang Bang Indonesia', 'Komisaris', '2016 — Sekarang', 'Tata kelola & ekosistem pergudangan'],
  ['PT. LSP Ekosistem Multimoda Indonesia', 'Komisaris', '2020 — Sekarang', 'Sertifikasi kompetensi ekosistem multimoda'],
  ['PT. Pancanaka Nusantara Jaya', 'Direktur Utama', '2021 — Sekarang', 'Pengembangan usaha & strategi korporasi'],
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
          {companies.map(([name, role, period, focus]) => (
            <article className="page-card" key={name}>
              <span className="timeline-area">{focus}</span>
              <h2>{name}</h2>
              <p>
                <strong>{role}</strong> · {period}
              </p>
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