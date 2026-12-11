import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import {
  HeadCollector,
  HeadCollectorProvider,
  SeoPayload,
} from './lib/seo/HeadContext';
import { SITE_URL } from './lib/seo/config';
import { CATEGORIES, SECTOR_SOLUTIONS } from './data/categories';
import { PRODUCTS } from './data/products';
import {
  BUYING_GUIDES,
  CONCEPT_HUB_PAGES,
  LOCAL_SEO_PAGES,
} from './data/seoPages';

export { SITE_URL };

export interface SitemapImageEntry {
  loc: string;
  title: string;
}

export interface PrerenderRouteEntry {
  path: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
  images?: SitemapImageEntry[];
}

export function getAllPrerenderRoutes(): PrerenderRouteEntry[] {
  const today = new Date().toISOString().slice(0, 10);
  const routes: PrerenderRouteEntry[] = [
    {
      path: '/',
      lastmod: today,
      changefreq: 'weekly',
      priority: '1.0',
      images: [
        {
          loc: `${SITE_URL}/images/hero/hero-office-workstation.jpg`,
          title: 'Venkatadri Industries modular office & institutional steel furniture factory showroom in Visakhapatnam',
        },
        {
          loc: `${SITE_URL}/images/machinery/dne-laser-cutting.jpg`,
          title: 'Bystronic Swiss CNC fiber laser steel sheet cutting at IDA Autonagar Gajuwaka',
        },
      ],
    },
    {
      path: '/products',
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9',
      images: [
        {
          loc: `${SITE_URL}/images/products/vof-006.jpg`,
          title: 'Complete 57-model steel furniture catalog by Venkatadri Industries Vizag',
        },
      ],
    },
    { path: '/business', lastmod: today, changefreq: 'monthly', priority: '0.9' },
    { path: '/guides', lastmod: today, changefreq: 'weekly', priority: '0.8' },
    { path: '/about', lastmod: today, changefreq: 'monthly', priority: '0.7' },
    { path: '/machinery', lastmod: today, changefreq: 'monthly', priority: '0.7' },
    { path: '/services', lastmod: today, changefreq: 'monthly', priority: '0.7' },
    { path: '/clients', lastmod: today, changefreq: 'monthly', priority: '0.7' },
    { path: '/contact', lastmod: today, changefreq: 'monthly', priority: '0.7' },
  ];

  LOCAL_SEO_PAGES.forEach((p) => {
    routes.push({
      path: p.path,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.9',
    });
  });

  CATEGORIES.forEach((cat) => {
    routes.push({
      path: `/category/${cat.slug}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.85',
      images: [
        {
          loc: `${SITE_URL}${cat.heroImage}`,
          title: `${cat.name} in Visakhapatnam — Venkatadri Industries`,
        },
      ],
    });
  });

  CONCEPT_HUB_PAGES.forEach((hub) => {
    routes.push({
      path: hub.path,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.85',
    });
  });

  SECTOR_SOLUTIONS.forEach((sec) => {
    routes.push({
      path: `/solutions/${sec.slug}`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.8',
    });
  });

  PRODUCTS.forEach((prod) => {
    const prodImgs: SitemapImageEntry[] = [
      {
        loc: `${SITE_URL}${prod.image}`,
        title: `${prod.name} (${prod.sku}) — ${prod.materialGrade}`,
      },
    ];
    if (prod.hoverImage) {
      prodImgs.push({
        loc: `${SITE_URL}${prod.hoverImage}`,
        title: `${prod.name} (${prod.sku}) architectural room installation in Visakhapatnam`,
      });
    }
    routes.push({
      path: `/product/${prod.slug}`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.8',
      images: prodImgs,
    });
  });

  BUYING_GUIDES.forEach((guide) => {
    routes.push({
      path: guide.path,
      lastmod: guide.publishedAt,
      changefreq: 'monthly',
      priority: '0.8',
      images: [
        {
          loc: `${SITE_URL}${guide.heroImage}`,
          title: guide.h1,
        },
      ],
    });
  });

  return routes;
}

export function renderRoute(url: string): {
  html: string;
  head: SeoPayload | null;
} {
  const collector: HeadCollector = {};
  const html = renderToString(
    <StaticRouter location={url}>
      <HeadCollectorProvider collector={collector}>
        <AppShell />
      </HeadCollectorProvider>
    </StaticRouter>
  );
  return {
    html,
    head: collector.current ?? null,
  };
}
