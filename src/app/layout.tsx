import type { Metadata } from 'next';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://kyatmaja.com'),
  title: { default: 'Kyatmaja Lookman | Professional Profile', template: '%s | Kyatmaja Lookman' },
  description: 'Profil profesional Kyatmaja Lookman: kepemimpinan bisnis, transportasi dan logistik, praktik hukum, akademik, serta publikasi.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: { title: 'Kyatmaja Lookman | Professional Profile', description: 'Business leadership, transportation & logistics, legal practice, and thought leadership.', images: ['/images/kyatmaja-lookman.jpg'], type: 'website' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body><SiteHeader/>{children}<SiteFooter/></body></html>;
}