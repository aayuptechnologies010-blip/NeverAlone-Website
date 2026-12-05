import ClientApp from '../ClientApp';
import { getSeoForPath, OG_IMAGE } from '../../lib/seoData';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slugArray = resolvedParams?.slug || [];
  const pathname = slugArray.length > 0 ? `/${slugArray.join('/')}` : '/';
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
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How does therapy work?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Your session is a confidential 1-on-1 private online consultation with a qualified psychologist or counsellor starting at ₹499.',
              },
            },
            {
              '@type': 'Question',
              name: 'Are my sessions confidential?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, all sessions take place over encrypted private connections and your personal identity remains strictly confidential.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long is one session?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Each therapy session is up to 50 minutes long.',
              },
            },
          ],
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
