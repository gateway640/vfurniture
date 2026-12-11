import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST_DIR = path.resolve('dist');
const SSR_DIR = path.resolve('dist-ssr');
const PUBLIC_DIR = path.resolve('public');

function escapeHtmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function buildSeoHeadBlock(head) {
  if (!head) return '';

  const title = escapeHtmlText(head.title);
  const description = escapeHtmlAttr(head.description);
  const robots = escapeHtmlAttr(head.robots || 'index, follow');
  const canonical = escapeHtmlAttr(head.canonical);
  const ogType = escapeHtmlAttr(head.ogType || 'website');
  const ogImage = escapeHtmlAttr(head.ogImage || 'https://www.vfurniture.in/images/hero/hero-office-workstation.jpg');
  const ogImageAlt = escapeHtmlAttr(head.ogImageAlt || head.title);

  const lines = [
    `<title>${title}</title>`,
    `    <meta name="description" content="${description}" />`,
    `    <meta name="robots" content="${robots}" />`,
    `    <link rel="canonical" href="${canonical}" />`,
    `    <meta property="og:site_name" content="Venkatadri Industries" />`,
    `    <meta property="og:locale" content="en_IN" />`,
    `    <meta property="og:title" content="${escapeHtmlAttr(head.title)}" />`,
    `    <meta property="og:description" content="${description}" />`,
    `    <meta property="og:type" content="${ogType}" />`,
    `    <meta property="og:url" content="${canonical}" />`,
    `    <meta property="og:image" content="${ogImage}" />`,
    `    <meta property="og:image:alt" content="${ogImageAlt}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtmlAttr(head.title)}" />`,
    `    <meta name="twitter:description" content="${description}" />`,
    `    <meta name="twitter:image" content="${ogImage}" />`,
    `    <meta name="twitter:image:alt" content="${ogImageAlt}" />`,
  ];

  if (Array.isArray(head.schemas)) {
    for (const schema of head.schemas) {
      lines.push(
        `    <script type="application/ld+json" data-seo-schema="true">${escapeJsonLd(schema)}</script>`
      );
    }
  }

  return lines.join('\n');
}

function generateSitemapXml(siteUrl, routes) {
  const base = siteUrl.replace(/\/+$/, '');
  const urls = routes
    .map((r) => {
      const imageTags = Array.isArray(r.images)
        ? r.images
            .map(
              (img) => `    <image:image>
      <image:loc>${escapeHtmlText(img.loc)}</image:loc>
      <image:title>${escapeHtmlText(img.title)}</image:title>
    </image:image>`
            )
            .join('\n')
        : '';
      return `  <url>
    <loc>${escapeHtmlText(r.path === '/' ? `${base}/` : `${base}${r.path}`)}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>${imageTags ? `\n${imageTags}` : ''}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}

function generateRobotsTxt(siteUrl) {
  const base = siteUrl.replace(/\/+$/, '');
  return `User-agent: *
Allow: /
Allow: /images/
Disallow: /cart
Disallow: /checkout
Disallow: /account
Disallow: /api/
Disallow: /search?
Disallow: /*?sort=
Disallow: /*?sector=
Disallow: /*?material=
Disallow: /*?utm_
Disallow: /*?*&*

Sitemap: ${base}/sitemap.xml
`;
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built index.html template at ${templatePath}`);
  }
  const templateHtml = fs.readFileSync(templatePath, 'utf8');

  const ssrEntryUrl = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href;
  const { renderRoute, getAllPrerenderRoutes, SITE_URL } = await import(ssrEntryUrl);

  const routes = getAllPrerenderRoutes();
  let renderedCount = 0;

  for (const route of routes) {
    const { html, head } = renderRoute(route.path);
    const headBlock = buildSeoHeadBlock(head);

    let outHtml = templateHtml.replace(
      /<!--SEO_META_START-->[\s\S]*?<!--SEO_META_END-->/,
      headBlock
    );
    outHtml = outHtml.replace('<!--APP_HTML-->', html);

    const relOut =
      route.path === '/'
        ? 'index.html'
        : path.join(route.path.replace(/^\/+/, ''), 'index.html');
    const fullOutPath = path.join(DIST_DIR, relOut);

    fs.mkdirSync(path.dirname(fullOutPath), { recursive: true });
    fs.writeFileSync(fullOutPath, outHtml, 'utf8');
    renderedCount += 1;
  }

  const sitemapXml = generateSitemapXml(SITE_URL, routes);
  const robotsTxt = generateRobotsTxt(SITE_URL);

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');

  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(
    `[SSG] Pre-rendered ${renderedCount} static HTML routes and generated sitemap.xml (${routes.length} URLs) + robots.txt.`
  );
}

main().catch((err) => {
  console.error('[SSG] Failed:', err);
  process.exit(1);
});
