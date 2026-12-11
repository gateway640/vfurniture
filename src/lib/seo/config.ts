export const SITE_URL = 'https://www.vfurniture.in';
export const SITE_NAME = 'Venkatadri Industries';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero/hero-office-workstation.jpg`;

export function buildCanonicalUrl(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].trim().toLowerCase();
  if (!clean || clean === '/') return `${SITE_URL}/`;
  const noTrailing = clean.replace(/\/+$/, '');
  return `${SITE_URL}${noTrailing.startsWith('/') ? '' : '/'}${noTrailing}`;
}

export function formatSeoTitle(rawTitle: string): string {
  const clean = rawTitle.replace(/\s+/g, ' ').trim();
  if (clean.length <= 60) return clean;
  // Trim cleanly at word boundary within 60 chars
  const cut = clean.slice(0, 59);
  const lastSpace = cut.lastIndexOf(' ');
  return lastSpace > 42 ? cut.slice(0, lastSpace) : cut;
}

export function formatSeoDescription(rawDesc: string): string {
  const clean = rawDesc.replace(/\s+/g, ' ').trim();
  if (clean.length <= 160) return clean;
  const cut = clean.slice(0, 157);
  const lastSpace = cut.lastIndexOf(' ');
  return `${lastSpace > 110 ? cut.slice(0, lastSpace) : cut}...`;
}

export function toAbsoluteImageUrl(imgPath: string): string {
  if (!imgPath) return DEFAULT_OG_IMAGE;
  if (imgPath.startsWith('http://') || imgPath.startsWith('https://')) return imgPath;
  return `${SITE_URL}${imgPath.startsWith('/') ? '' : '/'}${imgPath}`;
}
