'use client';

import React, { useEffect, useState, useRef } from 'react';
import Script from 'next/script';
import { useLocation } from 'react-router-dom';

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
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-sm z-50 bg-white border border-slate-200 rounded-2xl shadow-lg p-4 text-xs text-slate-600 flex flex-col gap-3">
          <p className="leading-relaxed">
            We use privacy-friendly analytics on public pages only (never on sessions or forms) to improve our website.
          </p>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => handleConsent('denied')}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium cursor-pointer"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => handleConsent('granted')}
              className="px-3.5 py-1.5 rounded-lg bg-[#083058] text-white hover:bg-[#0c4a6e] font-semibold cursor-pointer"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}
