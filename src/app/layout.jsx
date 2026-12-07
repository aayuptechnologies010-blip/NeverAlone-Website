import './globals.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  metadataBase: new URL('https://www.theneuravia.com'),
  title: {
    default: 'Neuravia — Online Therapy, Mental Wellness & Emotional Companions in India',
    template: '%s | Neuravia'
  },
  description: 'Book 1-on-1 confidential online therapy sessions and empathetic companion conversations. Verified clinical psychologists & listeners for anxiety, depression, breakups, OCD, and stress relief.',
  keywords: [
    'Online therapy India',
    'Mental health support India',
    'Best therapist Delhi Mumbai Bangalore',
    'Talk to someone online',
    'Depression counselling online',
    'Anxiety therapy India',
    'Breakup counselling',
    'First therapy session 499',
    'Emotional companion Hindi English',
    'Confidential psychological counselling',
    'Psychologist near me',
    'Online counseling India Hindi'
  ],
  authors: [{ name: 'Neuravia Health & Wellness' }],
  creator: 'Neuravia',
  publisher: 'Neuravia',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Neuravia — Confidential Therapy & Emotional Companions',
    description: 'Book a confidential session with verified clinical therapists. Safe, non-judgmental, same-day audio sessions across India.',
    url: 'https://www.theneuravia.com',
    siteName: 'Neuravia',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://www.theneuravia.com/logo.png',
        width: 512,
        height: 512,
        alt: 'Neuravia — Mental Health & Emotional Support',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Neuravia — Online Therapy & Compassionate Care',
    images: ['https://www.theneuravia.com/logo.png'],
    description: 'Talk with verified clinical psychologists & companions. Private 1-on-1 audio sessions across India.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/logo.png',
  },
};

export const viewport = {
  themeColor: '#020617',
  width: 'device-width',
  initialScale: 1,
};

// JSON-LD Structured Data Schema for Local Business, Organization, FAQ, Medical & BreadcrumbList
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.theneuravia.com/#website',
      url: 'https://www.theneuravia.com/',
      name: 'Neuravia',
      publisher: { '@id': 'https://www.theneuravia.com/#organization' }
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.theneuravia.com/#organization',
      name: 'Neuravia',
      url: 'https://www.theneuravia.com',
      logo: 'https://www.theneuravia.com/logo.png',
      sameAs: [
        'https://www.instagram.com/the__neuravia',
        'https://www.facebook.com/profile.php?id=61597235523962',
        'https://www.threads.com/@the__neuravia',
      ],
      description: 'Neuravia is India’s premier online psychological therapy and emotional companionship platform offering 1-on-1 confidential audio sessions.',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-8957382813',
        contactType: 'Customer Support',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu', 'Bengali']
      }
    },
    {
      '@type': 'MedicalBusiness',
      '@id': 'https://www.theneuravia.com/#localbusiness',
      name: 'Neuravia Mental Wellness & Therapy India',
      image: 'https://www.theneuravia.com/logo.png',
      url: 'https://www.theneuravia.com',
      telephone: '+91-8957382813',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
        addressRegion: 'India'
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday'
        ],
        opens: '10:00',
        closes: '20:00'
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Therapy & Wellness Services',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Single Session (Up to 50 Min)',
            price: '499',
            priceCurrency: 'INR'
          },
          {
            '@type': 'Offer',
            name: '6 Sessions Plan (Up to 50 Min/Session)',
            price: '2500',
            priceCurrency: 'INR'
          },
          {
            '@type': 'Offer',
            name: '12 Sessions Plan (Up to 50 Min/Session)',
            price: '4500',
            priceCurrency: 'INR'
          },
          {
            '@type': 'Offer',
            name: '20 Sessions Plan (Up to 50 Min/Session)',
            price: '8000',
            priceCurrency: 'INR'
          },
          {
            '@type': 'Offer',
            name: '25 Sessions Plan (Up to 50 Min/Session)',
            price: '10000',
            priceCurrency: 'INR'
          }
        ]
      }
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap"
          rel="stylesheet"
        />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Neuravia" />
        {/* Geo Meta Tags for India Targetting */}
        <meta name="geo.region" content="IN" />
        <meta name="geo.placename" content="India" />

        {/* Structured Schema (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-brand-950 text-warm-white antialiased font-sans min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
