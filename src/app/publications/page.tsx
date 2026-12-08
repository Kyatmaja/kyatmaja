import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { publications } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';
export const metadata: Metadata = { title: 'Publications & Thought Leadership' };
export default function PublicationsPage(){return <main><PageIntro number="06" eyebrow="PUBLICATIONS & THOUGHT LEADERSHIP" title={<>Riset, publikasi, dan <em>gagasan.</em></>} description="Karya akademik yang membahas inovasi, daya saing, trucking, rantai pasok, dan kebijakan transportasi."/><section className="publication-section section-pad"><div className="publication-list">{publications.map(p=><article className="publication-item" key={p.title}><span className="pub-year">{p.year}</span><div className="pub-content"><h3>{p.title}</h3><p>{p.venue}</p></div>{p.href?<a href={p.href} target="_blank" rel="noreferrer" aria-label={`Buka publikasi ${p.title}`}><ArrowUpRight size={19}/></a>:<span className="pub-no-link">TASKAP</span>}</article>)}</div></section></main>}
