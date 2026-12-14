import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Globe,
  Scale,
  Truck,
} from 'lucide-react';
import {
  awards,
  certifications,
  education,
  experience,
  highlights,
  organizations,
  profile,
  publications,
} from '@/data/profile';

export const metadata: Metadata = {
  title: 'Kyatmaja Lookman — Pemimpin Industri Logistik, Praktisi Hukum & Akademisi',
  description:
    'Situs resmi Dr. Kyatmaja Lookman, B.Com., S.H., M.H., M.B.A., Ak. — Direktur Utama PT. Lookman Djaja Logistics, PT. Lookman Djaja Land, Komisaris PT. Gudang Bang Indonesia, Ketua Umum KAMSELINDO, praktisi hukum, kurator, mediator, dan akademisi.',
  keywords: [
    'Kyatmaja Lookman',
    'Dr. Kyatmaja Lookman',
    'Lookman Djaja',
    'lookmandjaja.com',
    'Lookman Djaja Land',
    'lookmandjajaland.com',
    'Gudang Bang',
    'gudangbang.com',
    'KAMSELINDO',
    'kamselindo.com',
    'logistik dan transportasi Indonesia',
    'praktisi hukum dan akademisi',
  ],
  alternates: {
    canonical: 'https://www.kyatmaja.com',
  },
};

const areas = [
  {
    icon: Truck,
    title: 'Transportasi & Logistik',
    text: 'Kepemimpinan pada PT. Lookman Djaja Logistics, PT. Lookman Djaja Land, PT. Gudang Bang Indonesia, serta ekosistem multimoda dan keselamatan angkutan darat.',
    href: '/business',
    externalLinks: [
      { label: 'Lookman Djaja', href: 'https://www.lookmandjaja.com/' },
      { label: 'Lookman Djaja Land', href: 'https://lookmandjajaland.com/' },
      { label: 'Gudang Bang', href: 'https://gudangbang.com/' },
    ],
  },
  {
    icon: Building2,
    title: 'Kepemimpinan & Organisasi',
    text: `${experience.length} peran strategis lintas perusahaan dan ${organizations.length} kepengurusan organisasi nasional, termasuk Ketua Umum KAMSELINDO dan IKATI SESKO TNI.`,
    href: '/experience',
    externalLinks: [
      { label: 'KAMSELINDO', href: 'https://kamselindo.com/' },
    ],
  },
  {
    icon: Scale,
    title: 'Hukum, Kurator, Mediator & Sertifikasi',
    text: `Praktik hukum di Kantor Hukum Kamselindo dan Rekan, kurator & pengurus kepailitan, mediator, serta ${certifications.length} pelatihan dan sertifikasi nasional maupun internasional.`,
    href: '/about',
    externalLinks: [],
  },
  {
    icon: BookOpen,
    title: 'Akademik, Riset & Penghargaan',
    text: `Doktor Manajemen Teknologi ITS dan Dosen Universitas Kalbis dengan ${education.length} jenjang pendidikan, ${publications.length} publikasi ilmiah logistik & hukum, serta ${awards.length} penghargaan.`,
    href: '/academic',
    externalLinks: [],
  },
];

const ecosystemSites = [
  ['Lookman Djaja', 'https://www.lookmandjaja.com/'],
  ['Lookman Djaja Land', 'https://lookmandjajaland.com/'],
  ['Gudang Bang', 'https://gudangbang.com/'],
  ['KAMSELINDO', 'https://kamselindo.com/'],
] as const;

export default function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-grain" />
        <div className="hero-copy">
          <p className="eyebrow light">
            <span /> {profile.shortName.toUpperCase()} — PROFIL RESMI
          </p>
          <h1>
            {profile.shortName}: memimpin dengan{' '}
            <em>perspektif lintas bidang.</em>
          </h1>
          <p className="hero-intro">
            Saya {profile.fullName} — Direktur Utama PT. Lookman Djaja Logistics, Ketua Umum
            KAMSELINDO, praktisi hukum, kurator, mediator, akuntan, dan akademisi.{' '}
            {profile.subheadline}
          </p>
          <div className="hero-actions">
            <Link href="/about" className="button button-copper">
              Jelajahi profil <ArrowDown size={16} />
            </Link>
            <Link href="/publications" className="text-link light-link">
              Lihat publikasi <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="hero-social">
            <span>PROFIL &amp; AKTIVITAS</span>
            <Link href="/media">
              MEDIA SOSIAL <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
        <div className="hero-portrait-wrap">
          <div className="portrait-frame">
            <Image
              src="/images/kyatmaja-lookman.jpg"
              alt={`${profile.fullName} — Pemimpin Industri Logistik Lookman Djaja, Ketua Umum KAMSELINDO, Praktisi Hukum dan Akademisi`}
              fill
              priority
              sizes="(max-width: 800px) 80vw, 38vw"
              className="hero-portrait"
            />
          </div>
          <div className="portrait-caption">
            <span>{profile.shortName.toUpperCase()}</span>
            <small>TRANSPORTATION · LOGISTICS · LEGAL · ACADEMIC</small>
          </div>
          <div className="hero-index">
            <span></span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>JAKARTA, INDONESIA</span>
          <span>BUSINESS LEADERSHIP &amp; THOUGHT LEADERSHIP</span>
          <span>EXPLORE THE PROFILE ↓</span>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="section-kicker">01 / PROFIL SINGKAT</div>
        <div className="intro-content">
          <p className="display-copy">
            Membangun bisnis. Memajukan industri. <em>Mengembangkan gagasan.</em>
          </p>
          <div className="intro-detail">
            <p>
              Perjalanan profesional saya berangkat dari industri transportasi dan logistik bersama{' '}
              <a
                href="https://www.lookmandjaja.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Lookman Djaja Group
              </a>
              , lalu berkembang ke berbagai bidang yang saling terhubung: pengelolaan properti dan
              aset melalui{' '}
              <a
                href="https://lookmandjajaland.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Lookman Djaja Land
              </a>
              , ekosistem pergudangan bersama{' '}
              <a
                href="https://gudangbang.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Gudang Bang
              </a>
              , praktik hukum, mediasi dan kepailitan, organisasi keselamatan nasional (
              <a
                href="https://kamselindo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                KAMSELINDO
              </a>
              ), serta pendidikan tinggi.
            </p>
            <p>
              Situs resmi ini merangkum rekam jejak profesional, pendidikan, sertifikasi kompetensi,
              publikasi ilmiah, dan penghargaan nasional maupun internasional.
            </p>
            <Link href="/about" className="text-link">
              Baca profil lengkap <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="stats-row">
          {highlights.map((h) => (
            <div className="stat" key={h.label}>
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pillars-section section-pad">
        <div className="section-heading">
          <div>
            <div className="section-kicker">02 / AREA PROFESIONAL</div>
            <h2>
              Perspektif yang <em>saling terhubung.</em>
            </h2>
          </div>
          <p>
            Jelajahi empat area utama yang membentuk pendekatan saya dalam memimpin, meneliti, dan
            berkontribusi.
          </p>
        </div>
        <div className="pillar-grid">
          {areas.map((a, i) => {
            const Icon = a.icon;
            return (
              <article className="pillar-card" key={a.title}>
                <div className="pillar-top">
                  <span>0{i + 1}</span>
                  <Link href={a.href} aria-label={a.title}>
                    <Icon size={25} strokeWidth={1.4} />
                  </Link>
                </div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                {a.externalLinks.length > 0 && (
                  <p style={{ marginTop: 10 }}>
                    {a.externalLinks.map((ext, idx) => (
                      <span key={ext.href}>
                        {idx > 0 && ' · '}
                        <a
                          href={ext.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link"
                        >
                          {ext.label} <ArrowUpRight size={13} />
                        </a>
                      </span>
                    ))}
                  </p>
                )}
                <Link href={a.href} className="page-link">
                  Jelajahi <ArrowUpRight size={14} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="connect-section section-pad">
        <div className="connect-copy">
          <div className="section-kicker light-kicker">03 / TERHUBUNG</div>
          <h2>
            Mari membuka <em>percakapan.</em>
          </h2>
          <p>
            Untuk kolaborasi profesional, diskusi industri logistik dan keselamatan transportasi,
            pendampingan hukum, kegiatan akademik, atau undangan sebagai narasumber, silakan
            kunjungi halaman kontak.
          </p>
          <Link href="/contact" className="button button-copper">
            Halaman kontak <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="social-panel">
          <span className="social-panel-label">JELAJAHI PROFIL</span>
          {[
            ['Pengalaman Profesional', '/experience'],
            ['Bisnis & Kepemimpinan', '/business'],
            ['Akademik, Sertifikasi & Pendidikan', '/academic'],
            ['Penghargaan & Prestasi', '/awards'],
            ['Publikasi Ilmiah', '/publications'],
            ['Media Sosial', '/media'],
          ].map(([label, href]) => (
            <Link key={href} href={href}>
              <span>{label}</span>
              <BriefcaseBusiness size={15} />
              <ArrowUpRight size={17} />
            </Link>
          ))}
          <span className="social-panel-label" style={{ marginTop: 18 }}>
            ENTITAS &amp; ORGANISASI
          </span>
          {ecosystemSites.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer">
              <span>{label}</span>
              <Globe size={15} />
              <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}