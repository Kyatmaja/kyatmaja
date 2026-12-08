import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const nav = [
  ['Home', '/'], ['About', '/about'], ['Experience', '/experience'], ['Business', '/business'],
  ['Organizations', '/organizations'], ['Academic', '/academic'], ['Certification', '/certifications'],
  ['Publications', '/publications'], ['Awards', '/awards'], ['Media', '/media'], ['Contact', '/contact']
];

export function SiteHeader() {
  return <header className="site-header">
    <Link href="/" className="brand"><span className="brand-mark">KL</span><span>KYATMAJA LOOKMAN<small>OFFICIAL PROFILE</small></span></Link>
    <nav className="desktop-nav" aria-label="Navigasi utama">{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    <Link className="nav-cta" href="/contact">Terhubung <ArrowUpRight size={15}/></Link>
  </header>;
}

export function SiteFooter() {
  return <footer className="footer"><Link href="/" className="brand footer-brand"><span className="brand-mark">KL</span><span>KYATMAJA LOOKMAN<small>OFFICIAL PROFILE</small></span></Link><p>© {new Date().getFullYear()} Kyatmaja Lookman. All rights reserved.</p><Link href="/" className="back-top">KEMBALI KE BERANDA ↑</Link></footer>;
}

export function PageIntro({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: React.ReactNode; description: string }) {
  return <section className="page-intro section-pad"><div className="section-kicker">{number} / {eyebrow}</div><h1>{title}</h1><p>{description}</p></section>;
}