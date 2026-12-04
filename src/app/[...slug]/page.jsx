import ClientApp from '../ClientApp';
import SeoContentShell from '../../components/SeoContentShell';
import { getSeoForPath, OG_IMAGE } from '../../lib/seoData';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slugArray = resolvedParams?.slug || [];
  const pathname = slugArray.length > 0 ? `/${slugArray.join('/')}` : '/';
  const seo = getSeoForPath(pathname);

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: seo.canonical,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      siteName: 'Neuravia',
      locale: 'en_IN',
      type: 'website',
      images: [{ url: OG_IMAGE, width: 512, height: 512, alt: 'Neuravia Logo' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [OG_IMAGE],
    },
  };
}

export default async function CatchAllPage({ params }) {
  const resolvedParams = await params;
  const slugArray = resolvedParams?.slug || [];
  const pathname = slugArray.length > 0 ? `/${slugArray.join('/')}` : '/';

  return (
    <>
      <SeoContentShell pathname={pathname} />
      <ClientApp />
    </>
  );
}
