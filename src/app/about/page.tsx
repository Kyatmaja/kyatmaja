import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Tentang Dr. Kyatmaja Lookman — Profil Profesional & Kepemimpinan',
  description: `Profil lengkap ${profile.fullName}: Direktur Utama PT. Lookman Djaja Logistics, Ketua Umum KAMSELINDO, praktisi hukum, kurator, mediator, akuntan, dan akademisi.`,
  keywords: [
    'tentang Kyatmaja Lookman',
    'profil Dr. Kyatmaja Lookman',
    'Kyatmaja Lookman B.Com. S.H. M.H. M.B.A. Ak.',
    'Direktur Utama Lookman Djaja',
    'Ketua Umum KAMSELINDO',
    'kurator mediator dan praktisi hukum',
  ],
  openGraph: {
    title: 'Tentang Dr. Kyatmaja Lookman — Profil Profesional & Kepemimpinan',
    description: `Mengenal perjalanan profesional, prinsip kepemimpinan, dan kontribusi lintas bidang ${profile.fullName}.`,
    url: 'https://www.kyatmaja.com/about',
    siteName: 'Kyatmaja Lookman',
    type: 'website',
    locale: 'id_ID',
  },
  alternates: {
    canonical: 'https://www.kyatmaja.com/about',
  },
};

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        number="01"
        eyebrow="ABOUT ME"
        title={
          <>
            Mengenal perjalanan <em>profesional.</em>
          </>
        }
        description={`Profil lengkap mengenai perjalanan karier, bidang kontribusi, dan prinsip kepemimpinan ${profile.fullName}.`}
      />
      <section className="page-content section-pad">
        <p className="page-lead">
          Membangun bisnis, memajukan industri, dan mengembangkan gagasan melalui perspektif lintas
          bidang.
        </p>
        <div className="page-copy">
          <p>
            {profile.fullName} menjalankan aktivitas profesional di bidang transportasi dan
            logistik, pengembangan usaha dan properti, praktik hukum, organisasi keselamatan
            nasional, serta pendidikan tinggi. Perannya mencakup posisi sebagai Direktur Utama di
            kelompok usaha Lookman Djaja, Managing Partner di Kantor Hukum Kamselindo dan Rekan,
            Ketua Umum KAMSELINDO, serta akademisi.
          </p>
          <p>
            Perhatian profesionalnya berfokus pada penguatan daya saing industri transportasi,
            logistik, dan trucking, standar keselamatan angkutan darat, kepatuhan regulasi usaha,
            penyelesaian sengketa &amp; kepailitan (kurator dan mediator), serta inovasi ekosistem
            rantai pasok.
          </p>
          <p>
            Dalam bidang akademik, karya dan penelitiannya membahas kapabilitas inovasi perusahaan
            trucking di era Industri 4.0, hubungan rantai pasok, transportasi multimoda, serta peran
            regulasi lalu lintas dan angkutan jalan (LLAJ).
          </p>
        </div>
        <div className="page-card-grid">
          <article className="page-card">
            <h2>Business &amp; Leadership</h2>
            <p>
              Kepemimpinan pada PT. Lookman Djaja Logistics, PT. Lookman Djaja Land, dan PT.
              Pancanaka Nusantara Jaya dalam ekosistem transportasi dan logistik.
            </p>
          </article>
          <article className="page-card">
            <h2>Transportation &amp; Public Policy</h2>
            <p>
              Keselamatan angkutan jalan (SMK-PAU &amp; B3), integrasi multimoda, serta penguatan
              daya saing rantai pasok nasional.
            </p>
          </article>
          <article className="page-card">
            <h2>Legal &amp; Governance</h2>
            <p>
              Praktik hukum di Kantor Hukum Kamselindo dan Rekan, kurator &amp; pengurus
              kepailitan, mediator bersertifikat, dan tata kelola perusahaan.
            </p>
          </article>
          <article className="page-card">
            <h2>Academic &amp; Thought Leadership</h2>
            <p>
              Doktor Manajemen Teknologi ITS dan Dosen Universitas Kalbis dengan publikasi ilmiah
              serta kajian strategis nasional.
            </p>
          </article>
        </div>
        <div style={{ marginTop: 32 }}>
          <Link href="/experience" className="page-link">
            Lihat rincian pengalaman profesional <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}