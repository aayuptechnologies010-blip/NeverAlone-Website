export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/dashboard/', '/companion/', '/call/'],
    },
    sitemap: 'https://www.theneuravia.com/sitemap.xml',
  };
}
