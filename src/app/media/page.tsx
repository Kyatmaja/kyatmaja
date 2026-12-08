import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { socialLinks } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';
export const metadata: Metadata = { title: 'Media & Social Media' };
export default function MediaPage(){return <main><PageIntro number="08" eyebrow="MEDIA & SOCIAL MEDIA" title={<>Terhubung melalui <em>kanal digital.</em></>} description="Kanal media sosial publik untuk mengikuti aktivitas, gagasan, dan pembaruan."/><section className="page-content section-pad"><p className="page-lead">Media sosial merupakan ruang berbagi aktivitas profesional, pandangan, dan percakapan dengan komunitas yang lebih luas.</p><div className="social-page-list">{socialLinks.map((s,i)=><a key={`${s.href}-${i}`} href={s.href} target="_blank" rel="noreferrer"><strong>{s.label} · {s.handle}</strong><span>Kunjungi profil <ArrowUpRight size={15}/></span></a>)}</div><p className="page-copy" style={{marginTop:28}}>Tautan di atas mengarah ke akun publik yang diberikan untuk dicantumkan pada website ini. Konten dan unggahan media sosial tidak disalin atau ditampilkan otomatis.</p></section></main>}
