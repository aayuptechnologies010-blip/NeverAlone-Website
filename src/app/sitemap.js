import { allServiceSlugs } from '../lib/servicePagesData';
import { allLocationSlugs } from '../lib/locationPagesData';

export default function sitemap() {
  const baseUrl = 'https://www.theneuravia.com';

  const routes = [
    '',
    '/about',
    '/categories',
    '/pricing',
    '/how-it-works',
    '/book',
    '/safety',
    '/faq',
    '/contact',
    '/privacy',
    '/terms',
    '/blog',
    '/become-a-companion',
    ...allServiceSlugs.map((slug) => `/services/${slug}`),
    ...allLocationSlugs.map((city) => `/locations/${city}`),
  ];

  const lastModified = new Date('2026-12-05');

  return routes.map((route) => ({
    url: `${baseUrl}${route === '' ? '/' : route}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
