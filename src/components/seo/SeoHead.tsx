import React, { useEffect } from 'react';
import { SeoPayload, useHeadCollector } from '../../lib/seo/HeadContext';
import { DEFAULT_OG_IMAGE, SITE_NAME, toAbsoluteImageUrl } from '../../lib/seo/config';

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export const SeoHead: React.FC<SeoPayload> = ({
  title,
  description,
  canonical,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt,
  robots = 'index, follow',
  schemas = [],
}) => {
  const collector = useHeadCollector();
  const absoluteOgImage = toAbsoluteImageUrl(ogImage);
  const resolvedOgImageAlt = ogImageAlt || title;

  // Synchronously populate SSR collector during static pre-rendering
  if (collector) {
    collector.current = {
      title,
      description,
      canonical,
      ogType,
      ogImage: absoluteOgImage,
      ogImageAlt: resolvedOgImageAlt,
      robots,
      schemas,
    };
  }

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertLink('canonical', canonical);

    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', absoluteOgImage);
    upsertMeta('property', 'og:image:alt', resolvedOgImageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteOgImage);
    upsertMeta('name', 'twitter:image:alt', resolvedOgImageAlt);

    const existingSchemas = document.head.querySelectorAll('script[data-seo-schema="true"]');
    existingSchemas.forEach((node) => node.remove());

    schemas.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-schema', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });
  }, [title, description, canonical, ogType, absoluteOgImage, resolvedOgImageAlt, robots, schemas]);

  return null;
};
