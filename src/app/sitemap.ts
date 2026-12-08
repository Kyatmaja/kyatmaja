import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const baseUrl = 'https://www.kyatmaja.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/experience',
    '/business',
    '/organizations',
    '/academic',
    '/certifications',
    '/publications',
    '/awards',
    '/media',
    '/contact',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}