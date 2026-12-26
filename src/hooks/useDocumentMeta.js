import { useEffect } from 'react';
import {
  buildCanonicalUrl,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
} from '../config/seo';

function upsertMetaTag(attributeName, attributeValue, content) {
  let tag = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function useDocumentMeta({
  title,
  description,
  canonicalPath,
  noindex,
  ogType = 'website',
  imageUrl,
  jsonLd = null,
}) {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const pathname =
      canonicalPath ||
      (typeof window !== 'undefined' ? window.location.pathname : '/');
    const isAdminPath = pathname.startsWith('/admin');
    const shouldNoIndex = Boolean(noindex ?? isAdminPath);

    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
    const metaDescription = description || DEFAULT_DESCRIPTION;
    const canonicalUrl = buildCanonicalUrl(pathname);
    const resolvedImage = imageUrl || DEFAULT_OG_IMAGE;

    document.title = fullTitle;

    upsertMetaTag('name', 'description', metaDescription);
    upsertMetaTag(
      'name',
      'robots',
      shouldNoIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertCanonicalLink(canonicalUrl);

    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', metaDescription);
    upsertMetaTag('property', 'og:image', resolvedImage);

    upsertMetaTag('name', 'twitter:title', fullTitle);
    upsertMetaTag('name', 'twitter:description', metaDescription);
    upsertMetaTag('name', 'twitter:image', resolvedImage);

    const existingLd = document.head.querySelector('script[data-adzura-ld="page"]');
    if (serializedJsonLd) {
      const script = existingLd || document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-adzura-ld', 'page');
      script.textContent = serializedJsonLd;
      if (!existingLd) {
        document.head.appendChild(script);
      }
    } else if (existingLd) {
      existingLd.remove();
    }

    return () => {
      const stale = document.head.querySelector('script[data-adzura-ld="page"]');
      if (stale) stale.remove();
    };
  }, [title, description, canonicalPath, noindex, ogType, imageUrl, serializedJsonLd]);
}
