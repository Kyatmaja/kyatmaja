import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Linkedin } from 'lucide-react';
import { socialLinks } from '@/data/profile';
import { PageIntro } from '@/components/site-shell';
export const metadata: Metadata = { title: 'Contact' };
export default function ContactPage(){const linkedIn=socialLinks.find(s=>s.label==='LinkedIn');return <main><PageIntro number="09" eyebrow="CONTACT" title={<>Mari membuka <em>kolaborasi.</em></>} description="Untuk diskusi profesional, kolaborasi industri, kegiatan akademik, atau undangan sebagai narasumber."/><section className="page-content section-pad"><p className="page-lead">Saya terbuka untuk percakapan dan kolaborasi yang mendorong kemajuan industri, pengembangan pengetahuan, dan keselamatan transportasi.</p><div className="page-card-grid"><article className="page-card"><Linkedin size={24}/><h2>LinkedIn</h2><p>Untuk jejaring profesional dan komunikasi terkait kolaborasi bisnis maupun akademik.</p>{linkedIn&&<a className="page-link" href={linkedIn.href} target="_blank" rel="noreferrer">Kunjungi LinkedIn <ArrowUpRight size={15}/></a>}</article><article className="page-card"><h2>Media sosial</h2><p>Untuk mengikuti aktivitas dan menghubungi melalui kanal publik.</p><Link className="page-link" href="/media">Lihat semua kanal <ArrowUpRight size={15}/></Link></article></div></section></main>}
