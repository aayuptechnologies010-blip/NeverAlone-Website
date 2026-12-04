export default function sitemap() {
  const baseUrl = 'https://theneuravia.com';

  const routes = [
    '',
    '/about',
    '/services',
    '/first-session',
    '/companions',
    '/contact',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));
}
