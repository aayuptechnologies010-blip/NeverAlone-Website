'use client';

import React, { useEffect, useState, useRef } from 'react';
import Script from 'next/script';
import { useLocation, Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const CONSENT_KEY = 'neuravia_analytics_consent';

// Explicit allowlist of safe public marketing routes only
const ALLOWED_PUBLIC_PATHS = new Set([
  '/',
  '/about',
  '/pricing',
  '/how-it-works',
  '/safety',
  '/faq',
  '/contact',
  '/privacy',
  '/terms',
  '/categories',
  '/become-a-companion',
]);

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '');
}

export default function GoogleAnalytics() {
  const location = useLocation();
  const [consent, setConsent] = useState(null); // 'granted' | 'denied' | null
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const lastTrackedPath = useRef(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (saved === 'granted' || saved === 'denied') {
        setConsent(saved);
      }
    } catch (e) {}
  }, []);

  useEffect(() => {
    if (consent !== 'granted' || !scriptLoaded || typeof window === 'undefined' || !window.gtag) {
      return;
    }

    const normalizedPath = normalizePath(location.pathname);
    if (!ALLOWED_PUBLIC_PATHS.has(normalizedPath)) {
      return;
    }

    // Prevent duplicate page_view for the same path
    if (lastTrackedPath.current === normalizedPath) {
      return;
    }
    lastTrackedPath.current = normalizedPath;

    window.gtag('event', 'page_view', {
      page_path: normalizedPath,
      page_location: `https://www.theneuravia.com${normalizedPath}`,
      page_title: document.title ? document.title.slice(0, 120) : 'Neuravia',
    });
  }, [location.pathname, consent, scriptLoaded]);

  const handleConsent = (choice) => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch (e) {}
    setConsent(choice);
  };

  return (
    <>
      {consent === 'granted' && GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
            onLoad={() => setScriptLoaded(true)}
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA_ID}', {
                send_page_view: false,
                allow_google_signals: false,
                allow_ad_personalization_signals: false,
                anonymize_ip: true
              });
            `}
          </Script>
        </>
      )}

      {consent === null && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#083058] text-white border-t-2 border-[#00839a] shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="w-10 h-10 rounded-xl bg-[#00839a]/20 text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck size={22} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Your Privacy Matters at Neuravia
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  We use privacy-friendly cookies and analytics on public pages only to improve your experience. We never track therapy sessions, bookings, or personal health details.{' '}
                  <Link to="/privacy" className="text-teal-300 underline hover:text-white font-medium">
                    Read Privacy Policy
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-end shrink-0">
              <button
                type="button"
                onClick={() => handleConsent('denied')}
                className="px-5 py-2.5 rounded-xl border border-white/25 text-slate-200 hover:bg-white/10 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => handleConsent('granted')}
                className="px-6 py-2.5 rounded-xl bg-[#00839a] hover:bg-[#009cb8] text-white text-xs sm:text-sm font-bold shadow-md transition-colors cursor-pointer"
              >
                Accept Cookies
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
