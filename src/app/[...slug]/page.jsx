import { notFound } from 'next/navigation';
import ClientApp from '../ClientApp';
import { getSeoForPath, OG_IMAGE } from '../../lib/seoData';
import { faqItems } from '../../lib/faqData';
import { servicePages, allServiceSlugs } from '../../lib/servicePagesData';
import { allLocationSlugs, locationPages } from '../../lib/locationPagesData';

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
  '/blog',
  '/become-a-companion',
  '/first-session',
  '/companions',
  '/professional-support',
  '/signin',
  '/signup',
]);

function isValidPath(pathname) {
  if (VALID_PUBLIC_PATHS.has(pathname)) return true;
  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '');
    return allServiceSlugs.includes(slug);
  }
  if (pathname.startsWith('/locations/')) {
    const city = pathname.replace('/locations/', '');
    return allLocationSlugs.includes(city);
  }
  if (pathname.startsWith('/blog/')) {
    return true;
  }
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
  const serviceSlug = pathname.startsWith('/services/') ? pathname.replace('/services/', '') : '';
  const locationSlug = pathname.startsWith('/locations/') ? pathname.replace('/locations/', '') : '';
  const serviceSeo = servicePages[serviceSlug];
  const locationSeo = locationPages[locationSlug];
  const seo = serviceSeo
    ? {
        title: serviceSeo.title,
        description: serviceSeo.description,
        keywords: `${serviceSeo.title}, online therapy India, Neuravia`,
        canonical: `https://www.theneuravia.com/services/${serviceSlug}`,
      }
    : locationSeo
      ? {
          title: locationSeo.title,
          description: locationSeo.description,
          keywords: `${locationSeo.title}, online therapy India, Neuravia`,
          canonical: `https://www.theneuravia.com/locations/${locationSlug}`,
        }
      : getSeoForPath(pathname);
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

  let pageSchema = null;
  if (pathname === '/about') {
    pageSchema = {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Neuravia',
      url: 'https://www.theneuravia.com/about',
      description: seo.description,
    };
  } else if (pathname === '/contact') {
    pageSchema = {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Neuravia Care Team',
      url: 'https://www.theneuravia.com/contact',
      description: seo.description,
    };
  } else if (pathname === '/how-it-works' || pathname === '/categories') {
    pageSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Online Mental Health Counselling & Emotional Support',
      provider: {
        '@type': 'Organization',
        name: 'Neuravia',
        url: 'https://www.theneuravia.com',
      },
      areaServed: 'IN',
      serviceType: 'Online Therapy & Counselling',
      description: seo.description,
    };
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {pageSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
        />
      )}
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
