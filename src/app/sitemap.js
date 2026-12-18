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
    '/first-session',
    '/companions',
    '/professional-support',
    ...allServiceSlugs.map((slug) => `/services/${slug}`),
    ...allLocationSlugs.map((city) => `/locations/${city}`),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route === '' ? '/' : route}`,
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
