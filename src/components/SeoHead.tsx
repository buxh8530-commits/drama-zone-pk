import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  type?: 'website' | 'article';
  breadcrumbs?: BreadcrumbItem[];
  structuredData?: Record<string, unknown>;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  type = 'website',
  breadcrumbs,
  structuredData,
}) => {
  const { currentPath } = useApp();

  useEffect(() => {
    document.title = title;
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${currentPath === '/' ? '' : currentPath}`;

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:site_name', 'DramaZone PK');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const existingJsonLd = document.getElementById('dramazone-jsonld');
    if (existingJsonLd) {
      existingJsonLd.remove();
    }

    const graph: Record<string, unknown>[] = [];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    if (structuredData) {
      graph.push({
        '@context': 'https://schema.org',
        ...structuredData,
      });
    }

    if (graph.length > 0) {
      const script = document.createElement('script');
      script.id = 'dramazone-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(graph.length === 1 ? graph[0] : graph);
      document.head.appendChild(script);
    }
  }, [title, description, type, currentPath, breadcrumbs, structuredData]);

  return null;
};
