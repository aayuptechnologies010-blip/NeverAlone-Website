import React, { useEffect } from 'react';

const BASE_URL = 'https://www.theneuravia.com';

// Comprehensive SEO & GEO metadata dictionary for every accessible route
const pageSchemas = {
  '/': {
    title: 'Neuravia — Online Therapy, Clinical Counselling & Emotional Companions in India',
    description: 'Connect with verified clinical psychologists & empathetic listeners online across India. 1-on-1 private audio therapy for anxiety, depression, breakup recovery & OCD starting at ₹499.',
    keywords: 'online therapy india, clinical psychologist delhi, best therapist mumbai, mental wellness bangalore, breakup counseling, depression therapist online, talk to someone now hindi, psychologist near me',
    canonical: `${BASE_URL}/`
  },
  '/first-session': {
    title: '₹499 First Therapy Session — 60-Minute 1-on-1 Clinical Consultation | Neuravia',
    description: 'Book a 60-minute confidential first therapy session at ₹499. Evidence-based CBT, stress management, anxiety and relationship counselling with RCI verified practitioners.',
    keywords: 'first therapy session india, cheap online therapy 499, cbt therapist india, psychology consultation bangalore mumbai, stress counseling same day slot, 60 min therapy session',
    canonical: `${BASE_URL}/first-session`
  },
  '/companions': {
    title: 'Find Companions & Active Listeners Online | Safe, Empathetic Voice Chat | Neuravia',
    description: 'Explore certified companions and empathetic listeners available now. Private voice conversations in Hindi, English, Marathi & Tamil without judgment.',
    keywords: 'talk to friendly companions online, lonely need someone to talk, empathetic listener india, late night voice call support, vent feelings safely, call a friend online',
    canonical: `${BASE_URL}/companions`
  },
  '/professional-support': {
    title: 'Verified Clinical Psychologists & Psychotherapists in India | Neuravia',
    description: 'Consult certified mental health professionals specializing in Depression, Anxiety, OCD, PTSD, ADHD & Relational Trauma. Audio consultations with total privacy.',
    keywords: 'licensed clinical psychologist india, psychotherapist online consultation, marriage counselor india, psychiatric counseling audio, best psychotherapist delhi bangalore',
    canonical: `${BASE_URL}/professional-support`
  },
  '/categories': {
    title: 'Therapy & Conversation Categories | Relationship, Anxiety, Family & Healing | Neuravia',
    description: 'Browse specialized conversation categories: Just Talk, Relationship Advice, Family Dynamics, Career Burnout, College Life, and Mindfulness Healing.',
    keywords: 'relationship advice therapy, family counseling online, career stress counselor, mindfulness emotional healing, student anxiety consultation',
    canonical: `${BASE_URL}/categories`
  },
  '/pricing': {
    title: 'Affordable Online Therapy & Emotional Support Plans | Neuravia Pricing',
    description: 'Transparent pricing with zero hidden fees. Single session ₹499, weekly companion passes, and monthly mental health support bundles.',
    keywords: 'therapy session cost india, online counseling pricing, affordable mental health subscription, therapy rates india 499',
    canonical: `${BASE_URL}/pricing`
  },
  '/how-it-works': {
    title: 'How Neuravia Works — Book Confidential Online Therapy in 3 Simple Steps',
    description: 'Choose your therapist or emotional companion, pick a convenient time slot, and connect via 100% private masked audio call.',
    keywords: 'how online therapy works, book therapy india, private audio counseling, masked call therapy',
    canonical: `${BASE_URL}/how-it-works`
  },
  '/book': {
    title: 'Book Your Online Therapy or Companion Session | Neuravia',
    description: 'Schedule your 1-on-1 private audio consultation with a verified clinical psychologist or empathetic companion on Neuravia.',
    keywords: 'book therapist online india, schedule counseling session, book mental health consultation',
    canonical: `${BASE_URL}/book`
  },
  '/safety': {
    title: 'Safety, Confidentiality & 24/7 Crisis Helplines | Neuravia India',
    description: '100% encrypted audio channels, zero data sharing, and immediate access to national crisis helplines (KIRAN 1800-599-0019, Tele-MANAS 14416).',
    keywords: 'mental health emergency helpline india, confidential therapy security, suicide prevention india kiran 18005990019, telemanas helpline 14416',
    canonical: `${BASE_URL}/safety`
  },
  '/faq': {
    title: 'Frequently Asked Questions & Mental Health FAQs | Neuravia',
    description: 'Get clear answers regarding session bookings, therapist qualifications, ₹499 pricing, cancellation policies, and confidentiality.',
    keywords: 'online therapy faqs, mental health questions india, how to book therapist online, is therapy confidential',
    canonical: `${BASE_URL}/faq`
  },
  '/about': {
    title: 'About Neuravia — Our Mission for Accessible Mental Wellness in India',
    description: 'Learn how Neuravia is breaking mental health stigma across India by connecting individuals with qualified professionals and compassionate companions.',
    keywords: 'about Neuravia, mental health startup india, compassionate listening platform, our therapy mission',
    canonical: `${BASE_URL}/about`
  },
  '/contact': {
    title: 'Contact Neuravia Care Team | 24/7 Support & Crisis Helpline',
    description: 'Reach our dedicated care team via email, WhatsApp, or instant support ticket. 24/7 assistance for bookings and inquiries.',
    keywords: 'contact Neuravia, mental health support email, therapy customer care india',
    canonical: `${BASE_URL}/contact`
  },
  '/become-a-companion': {
    title: 'Become a Companion or Listener on Neuravia | Apply Now',
    description: 'Join Neuravia as an empathetic listener or certified mental health companion. Help people feel heard while maintaining complete privacy.',
    keywords: 'become a companion neuravia, mental health listener jobs india, empathetic listener apply',
    canonical: `${BASE_URL}/become-a-companion`
  }
};

export default function SEOHead({ pathname = '/' }) {
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const currentMeta = pageSchemas[normalizedPath] || {
    title: 'Neuravia — Online Therapy & Compassionate Care in India',
    description: pageSchemas['/'].description,
    keywords: pageSchemas['/'].keywords,
    canonical: `${BASE_URL}${normalizedPath}`
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = currentMeta.title;

      // Update meta description (reuse existing tag to avoid duplicates)
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = currentMeta.description;

      // Update meta keywords (reuse existing tag to avoid duplicates)
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = 'keywords';
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.content = currentMeta.keywords;

      // Enforce Logo Favicon dynamically
      let iconLink = document.querySelector('link[rel="icon"]');
      if (!iconLink) {
        iconLink = document.createElement('link');
        iconLink.rel = 'icon';
        document.head.appendChild(iconLink);
      }
      iconLink.type = 'image/png';
      iconLink.href = '/logo.png';

      // Update canonical link (reuse existing tag to avoid duplicates)
      let linkCanonical = document.querySelector('link[rel="canonical"]');
      if (!linkCanonical) {
        linkCanonical = document.createElement('link');
        linkCanonical.rel = 'canonical';
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.href = currentMeta.canonical;
    }
  }, [normalizedPath, currentMeta]);

  return null;
}
