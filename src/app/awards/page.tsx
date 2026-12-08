import type { Metadata } from 'next';
import { Award } from 'lucide-react';
import { awards } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';
export const metadata: Metadata = { title: 'Awards & Recognition' };
export default function AwardsPage(){return <main><PageIntro number="07" eyebrow="AWARDS & RECOGNITION" title={<>Penghargaan dan <em>pengakuan.</em></>} description="Pilihan penghargaan profesional dan akademik yang tercatat dalam curriculum vitae."/><section className="awards-section section-pad"><div className="awards-grid">{awards.map(a=><article className="award-card" key={a.title}><Award size={20}/><span>{a.year}</span><h3>{a.title}</h3><p>{a.issuer}</p></article>)}</div><p className="page-copy" style={{marginTop:28}}>Halaman ini menampilkan pilihan penghargaan. Daftar lengkap dapat disediakan dalam CV profesional apabila diperlukan.</p></section></main>}
