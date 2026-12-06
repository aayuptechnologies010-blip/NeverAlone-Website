import { notFound } from 'next/navigation';
import ClientApp from '../ClientApp';
import { getSeoForPath, OG_IMAGE } from '../../lib/seoData';
import { faqItems } from '../../lib/faqData';

const VALID_PUBLIC_PATHS = new Set([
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
  '/become-a-companion',
  '/signin',
  '/signup',
]);

function isValidPath(pathname) {
  if (VALID_PUBLIC_PATHS.has(pathname)) return true;
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin') || pathname.startsWith('/companion') || pathname.startsWith('/call')) {
    return true;
  }
  return false;
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slugArray = resolvedParams?.slug || [];
  const pathname = slugArray.length > 0 ? `/${slugArray.join('/')}` : '/';
  if (pathname !== '/' && !isValidPath(pathname)) {
    notFound();
  }
  const seo = getSeoForPath(pathname);
  const fullTitle = seo.title.includes('Neuravia') ? seo.title : `${seo.title} | Neuravia`;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: seo.canonical,
    },
    openGraph: {
      title: fullTitle,
      description: seo.description,
      url: seo.canonical,
      siteName: 'Neuravia',
      locale: 'en_IN',
      type: 'website',
      images: [{ url: OG_IMAGE, width: 512, height: 512, alt: 'Neuravia Logo' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: seo.description,
      images: [OG_IMAGE],
    },
  };
}

export default async function CatchAllPage({ params }) {
  const resolvedParams = await params;
  const slugArray = resolvedParams?.slug || [];
  const pathname = slugArray.length > 0 ? `/${slugArray.join('/')}` : '/';
  if (pathname !== '/' && !isValidPath(pathname)) {
    notFound();
  }
  const seo = getSeoForPath(pathname);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.theneuravia.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: seo.h1 || seo.title,
        item: seo.canonical,
      },
    ],
  };

  const faqJsonLd =
    pathname === '/faq' || pathname === '/pricing'
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `https://www.theneuravia.com${pathname}#faq`,
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <ClientApp pathname={pathname} />
    </>
  );
}
