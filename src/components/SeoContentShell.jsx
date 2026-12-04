import React from 'react';
import { getSeoForPath } from '../lib/seoData';

export default function SeoContentShell({ pathname = '/' }) {
  const seo = getSeoForPath(pathname);

  return (
    <div className="sr-only" aria-hidden="false">
      <h1>{seo.h1}</h1>
      <p>{seo.intro}</p>
      <ul>
        {seo.services.map((service) => (
          <li key={service}>{service}</li>
        ))}
      </ul>
      <nav aria-label="Primary Navigation">
        <a href="/">Home</a>
        <a href="/about">About Neuravia</a>
        <a href="/first-session">First Therapy Session</a>
        <a href="/companions">Companions</a>
        <a href="/professional-support">Professional Support</a>
        <a href="/categories">Categories</a>
        <a href="/pricing">Pricing</a>
        <a href="/how-it-works">How It Works</a>
        <a href="/book">Book Session</a>
        <a href="/safety">Safety</a>
        <a href="/faq">FAQ</a>
        <a href="/contact">Contact</a>
        <a href="/become-a-companion">Become a Companion</a>
      </nav>
    </div>
  );
}
