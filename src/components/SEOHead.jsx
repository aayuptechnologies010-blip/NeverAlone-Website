import { useEffect } from 'react';
import { getSeoForPath } from '../lib/seoData';

export default function SEOHead({ pathname = '/' }) {
  const currentMeta = getSeoForPath(pathname);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = currentMeta.title;
    }
  }, [currentMeta.title]);

  return null;
}
