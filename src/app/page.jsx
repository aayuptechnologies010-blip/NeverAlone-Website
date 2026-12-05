import ClientApp from './ClientApp';
import { getSeoForPath, OG_IMAGE } from '../lib/seoData';
import { faqItems } from '../lib/faqData';

const homeSeo = getSeoForPath('/');

export const metadata = {
  title: { absolute: homeSeo.title },
  description: homeSeo.description,
  keywords: homeSeo.keywords,
  alternates: {
    canonical: homeSeo.canonical,
  },
  openGraph: {
    title: homeSeo.title,
    description: homeSeo.description,
    url: homeSeo.canonical,
    siteName: 'Neuravia',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: OG_IMAGE, width: 512, height: 512, alt: 'Neuravia Logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: homeSeo.title,
    description: homeSeo.description,
    images: [OG_IMAGE],
  },
};

const homeFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://www.theneuravia.com/#faq',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <ClientApp pathname="/" />
    </>
  );
}
