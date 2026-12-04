import './globals.css';
import Script from 'next/script';

export const metadata = {
  metadataBase: new URL('https://www.theneuravia.com'),
  title: {
    default: 'Neuravia — Online Therapy, Mental Wellness & Emotional Companions in India',
    template: '%s | Neuravia'
  },
  description: 'Book 1-on-1 confidential online therapy sessions (₹499) and empathetic companion conversations. Verified clinical psychologists & listeners for anxiety, depression, breakups, OCD, and stress relief.',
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
    description: 'Book a ₹499 single session with verified clinical therapists. Safe, non-judgmental, same-day audio sessions across India.',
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
    description: 'Talk with verified clinical psychologists & companions. Private 1-on-1 audio sessions from ₹499.',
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
      '@type': 'Organization',
      '@id': 'https://www.theneuravia.com/#organization',
      name: 'Neuravia',
      url: 'https://www.theneuravia.com',
      logo: 'https://www.theneuravia.com/logo.png',
      description: 'Neuravia is India’s premier online psychological therapy and emotional companionship platform offering 1-on-1 confidential audio sessions.',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-8957382813',
        contactType: 'Customer Support / Crisis Helpline',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu', 'Bengali']
      },
      sameAs: [
        'https://instagram.com/theneuravia.com',
        'https://facebook.com/theneuravia.com'
      ]
    },
    {
      '@type': 'MedicalBusiness',
      '@id': 'https://www.theneuravia.com/#localbusiness',
      name: 'Neuravia Mental Wellness & Therapy India',
      image: 'https://www.theneuravia.com/logo.png',
      url: 'https://www.theneuravia.com',
      telephone: '+91-8957382813',
      priceRange: '₹499 - ₹2999',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
        addressRegion: 'India'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '20.5937',
        longitude: '78.9629'
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        opens: '00:00',
        closes: '23:59'
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Therapy & Wellness Services',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'First Therapy Session (60 Min)',
            price: '499',
            priceCurrency: 'INR'
          },
          {
            '@type': 'Offer',
            name: 'Emotional Companion Conversation',
            price: '199',
            priceCurrency: 'INR'
          }
        ]
      }
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.theneuravia.com/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What happens in the first therapy session at Neuravia?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Your first session is a 60-minute confidential 1-on-1 private audio consultation with a qualified psychologist or counsellor at ₹499. You explore your emotional challenges, get practical CBT tools, and plan gentle steps without long commitments.'
          }
        },
        {
          '@type': 'Question',
          name: 'How much does online therapy cost in India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'At Neuravia, a complete 60-minute single therapy consultation is priced at flat ₹499 with no hidden fees or mandatory long-term packages.'
          }
        },
        {
          '@type': 'Question',
          name: 'Is Neuravia therapy completely private and anonymous?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, all sessions take place over encrypted private audio connections. No video is required and your personal identity remains 100% confidential.'
          }
        },
        {
          '@type': 'Question',
          name: 'Which languages are supported by Neuravia therapists?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Therapists and companions on Neuravia are fluent in Hindi, English, Marathi, Tamil, Telugu, and Bengali.'
          }
        }
      ]
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.theneuravia.com'
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'First Session (₹499)',
          item: 'https://www.theneuravia.com/first-session'
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Companions',
          item: 'https://www.theneuravia.com/companions'
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Professional Support',
          item: 'https://www.theneuravia.com/professional-support'
        }
      ]
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" type="image/png" href="/logo.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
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
        <meta name="geo.position" content="20.5937;78.9629" />
        <meta name="ICBM" content="20.5937, 78.9629" />
        <meta name="target" content="all" />
        <meta name="audience" content="all" />
        <meta name="coverage" content="India" />
        <meta name="distribution" content="Global" />
        <meta name="rating" content="Safe For Kids" />

        {/* Structured Schema (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-brand-950 text-warm-white antialiased font-sans min-h-screen">
        {children}
        <Script
          id="tawk-to-chat"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/6b132423ef1ee83cb02c663b/1k91ccjjk';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
