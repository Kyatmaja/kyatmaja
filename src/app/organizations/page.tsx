import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { organizations, profile } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';

export const metadata: Metadata = {
  title: 'Organisasi & Kepengurusan Nasional — Dr. Kyatmaja Lookman',
  description: `Peran organisasi dan kepemimpinan ${profile.fullName}: Ketua Umum KAMSELINDO, Ketua Umum IKATI SESKO TNI, pengurus INTI, PROPINDO, HKPI, KOMENWA, dan MASDARWIS.`,
  keywords: [
    'organisasi Kyatmaja Lookman',
    'Ketua Umum KAMSELINDO',
    'kamselindo.com',
    'Perkumpulan Keamanan dan Keselamatan Indonesia',
    'Ketua Umum IKATI SESKO TNI',
    'Himpunan Kurator dan Pengurus Indonesia HKPI',
    'Perhimpunan Indonesia Tionghoa INTI',
  ],
  openGraph: {
    title: 'Organisasi & Kepengurusan Nasional — Dr. Kyatmaja Lookman',
    description: `Kontribusi ${profile.fullName} dalam organisasi keselamatan transportasi, asosiasi profesi hukum, kebudayaan, dan jejaring alumni.`,
    url: 'https://www.kyatmaja.com/organizations',
    siteName: 'Kyatmaja Lookman',
    type: 'website',
    locale: 'id_ID',
  },
  alternates: {
    canonical: 'https://www.kyatmaja.com/organizations',
  },
};

function getOrganizationUrl(orgName: string): { href: string; label: string } | null {
  const normalized = orgName.toLowerCase();
  if (normalized.includes('kamselindo') || normalized.includes('keamanan dan keselamatan indonesia')) {
    return { href: 'https://kamselindo.com/', label: 'Situs KAMSELINDO' };
  }
  return null;
}

export default function OrganizationsPage() {
  return (
    <main>
      <PageIntro
        number="04"
        eyebrow="ORGANIZATIONS & ACTIVITIES"
        title={
          <>
            Kontribusi melalui <em>organisasi.</em>
          </>
        }
        description={`Peran kepemimpinan dan kepengurusan ${profile.fullName} pada organisasi keselamatan transportasi (KAMSELINDO), asosiasi profesi hukum & kurator, kebudayaan, serta jejaring alumni.`}
      />
      <section className="organization-section section-pad">
        <div className="org-list">
          {organizations.map((o, i) => {
            const orgLink = getOrganizationUrl(o.org);

            return (
              <article className="org-item" key={`${o.org}-${o.role}-${i}`}>
                <span className="org-count">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{o.role}</h3>
                  <p>{o.org}</p>
                  {orgLink && (
                    <div style={{ marginTop: 6 }}>
                      <a
                        href={orgLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        {orgLink.label} <ArrowUpRight size={15} />
                      </a>
                    </div>
                  )}
                </div>
                <time>{o.period}</time>
              </article>
            );
          })}
        </div>
        <div className="page-copy" style={{ marginTop: 32 }}>
          <p>
            Melalui peran organisasi lintas sektor, kolaborasi antara pelaku industri, regulator,
            praktisi hukum, dan akademisi terus didorong untuk meningkatkan standar keamanan dan
            keselamatan nasional.{' '}
            <Link href="/contact" className="text-link">
              Hubungi untuk kolaborasi <ArrowUpRight size={15} />
            </Link>
          </p>
          <p>
            Laman ekosistem terkait:{' '}
            <a
              href="https://kamselindo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              KAMSELINDO <ArrowUpRight size={15} />
            </a>
            {' · '}
            <a
              href="https://www.lookmandjaja.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Lookman Djaja <ArrowUpRight size={15} />
            </a>
            {' · '}
            <a
              href="https://lookmandjajaland.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Lookman Djaja Land <ArrowUpRight size={15} />
            </a>
            {' · '}
            <a
              href="https://gudangbang.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Gudang Bang <ArrowUpRight size={15} />
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}