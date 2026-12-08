import type { Metadata } from 'next';
import { organizations } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';
export const metadata: Metadata = { title: 'Organizations & Activities' };
export default function OrganizationsPage(){return <main><PageIntro number="04" eyebrow="ORGANIZATIONS & ACTIVITIES" title={<>Kontribusi melalui <em>organisasi.</em></>} description="Peran organisasi, profesi, keselamatan, kebudayaan, dan jejaring alumni."/><section className="organization-section section-pad"><div className="org-list">{organizations.map((o,i)=><article className="org-item" key={o.org}><span className="org-count">{String(i+1).padStart(2,'0')}</span><div><h3>{o.role}</h3><p>{o.org}</p></div><time>{o.period}</time></article>)}</div></section></main>}
