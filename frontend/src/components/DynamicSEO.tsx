'use client';

import { useEffect } from 'react';
import { useSettings } from '@/lib/SettingsContext';

export default function DynamicSEO() {
  const { getValue } = useSettings();

  useEffect(() => {
    // Update document title
    const siteName = getValue('app_name', 'Politeknik Krakatau');
    const siteTagline = getValue('app_tagline', 'Kampus Vokasi Terdepan');
    document.title = `${siteName} - ${siteTagline}`;

    // Update meta description
    const metaDescription = getValue('meta_description', '');
    if (metaDescription) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', metaDescription);
    }

    // Update meta keywords
    const metaKeywords = getValue('meta_keywords', '');
    if (metaKeywords) {
      let meta = document.querySelector('meta[name="keywords"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'keywords');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', metaKeywords);
    }

    // Update favicon if logo exists
    const logoUrl = getValue('app_logo', '');
    if (logoUrl) {
      let link = document.querySelector('link[rel="icon"]') as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'icon');
        document.head.appendChild(link);
      }
      link.setAttribute('href', logoUrl);
    }
  }, [getValue]);

  return null;
}
