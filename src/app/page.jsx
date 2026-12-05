import ClientApp from './ClientApp';
import { getSeoForPath, OG_IMAGE } from '../lib/seoData';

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
