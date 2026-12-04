import ClientApp from './ClientApp';
import SeoContentShell from '../components/SeoContentShell';
import { getSeoForPath, OG_IMAGE } from '../lib/seoData';

const homeSeo = getSeoForPath('/');

export const metadata = {
  title: homeSeo.title,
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

export default function HomePage() {
  return (
    <>
      <SeoContentShell pathname="/" />
      <ClientApp />
    </>
  );
}
