export default function sitemap() {
  const baseUrl = 'https://www.theneuravia.com';

  const routes = [
    '',
    '/about',
    '/first-session',
    '/companions',
    '/professional-support',
    '/categories',
    '/pricing',
    '/how-it-works',
    '/book',
    '/safety',
    '/faq',
    '/contact',
    '/become-a-companion',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
