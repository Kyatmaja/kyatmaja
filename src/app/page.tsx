import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Building2,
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

const areas = [
  {
    icon: Truck,
    title: 'Transportasi & Logistik',
    text: 'Kepemimpinan pada PT. Lookman Djaja Logistics, PT. Lookman Djaja Karoseri, serta ekosistem multimoda dan keselamatan angkutan.',
    href: '/business',
  },
  {
    icon: Building2,
    title: 'Kepemimpinan & Organisasi',
    text: `${experience.length} peran profesional lintas perusahaan dan ${organizations.length} kepengurusan organisasi nasional, profesi, serta keselamatan.`,
    href: '/experience',
  },
  {
    icon: Scale,
    title: 'Hukum, Regulasi & Sertifikasi',
    text: `Praktik hukum, regulasi usaha, serta ${certifications.length} pelatihan dan sertifikasi kompetensi nasional maupun internasional.`,
    href: '/about',
  },
  {
    icon: BookOpen,
    title: 'Akademik, Riset & Penghargaan',
    text: `${education.length} jenjang pendidikan & program strategis, ${publications.length} publikasi ilmiah, serta ${awards.length} penghargaan.`,
    href: '/academic',
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-grain" />
        <div className="hero-copy">
          <p className="eyebrow light">
            <span /> PROFIL PROFESIONAL
          </p>
          <h1>
            Memimpin dengan
            <br />
            <em>perspektif lintas bidang.</em>
          </h1>
          <p className="hero-intro">
            Saya {profile.fullName}. {profile.subheadline}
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
            <span>PROFIL & AKTIVITAS</span>
            <Link href="/media">
              MEDIA SOSIAL <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
        <div className="hero-portrait-wrap">
          <div className="portrait-frame">
            <Image
              src="/images/kyatmaja-lookman.jpg"
              alt={`Foto profesional ${profile.shortName}`}
              fill
              priority
              sizes="(max-width: 800px) 80vw, 38vw"
              className="hero-portrait"
            />
          </div>
          <div className="portrait-caption">
            <span>{profile.shortName.toUpperCase()}</span>
            <small>BUSINESS · TRANSPORTATION · LEGAL · ACADEMIC</small>
          </div>
          <div className="hero-index">
            <span></span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>JAKARTA, INDONESIA</span>
          <span>BUSINESS LEADERSHIP & THOUGHT LEADERSHIP</span>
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
              Perjalanan profesional saya berangkat dari industri transportasi dan logistik, lalu
              berkembang ke berbagai bidang yang saling terhubung: kepemimpinan perusahaan,
              karoseri, praktik hukum, organisasi, dan pendidikan tinggi.
            </p>
            <p>
              Website ini merangkum perjalanan profesional, pendidikan, sertifikasi, publikasi, dan
              penghargaan yang tercatat dalam curriculum vitae.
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
            Untuk kolaborasi profesional, diskusi industri, kegiatan akademik, atau undangan sebagai
            narasumber, silakan kunjungi halaman kontak.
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
        </div>
      </section>
    </main>
  );
}