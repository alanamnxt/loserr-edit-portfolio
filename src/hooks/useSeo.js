import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

// Keeps the page title and description in sync with siteConfig.seo.
export default function useSeo() {
  useEffect(() => {
    document.title = siteConfig.seo.title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', siteConfig.seo.description);
  }, []);
}
