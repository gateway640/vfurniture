import { CategoryMeta } from '../../data/categories';
import { ProductItem } from '../../data/products';
import {
  buildCanonicalUrl,
  DEFAULT_OG_IMAGE,
  formatSeoDescription,
  formatSeoTitle,
  toAbsoluteImageUrl,
} from './config';

export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: 'website' | 'product' | 'article';
}

export function getHomeMeta(): RouteMeta {
  return {
    title: formatSeoTitle('Furniture in Vizag | Venkatadri Industries Visakhapatnam'),
    description: formatSeoDescription(
      'Buy factory-direct steel, office, institutional, hospital & home furniture in Visakhapatnam from Venkatadri Industries, Autonagar Gajuwaka. Custom sizes, bulk pricing & delivery.'
    ),
    canonical: buildCanonicalUrl('/'),
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'Venkatadri Industries CNC & powder-coated steel furniture factory showroom in Visakhapatnam',
    ogType: 'website',
  };
}

export function getBusinessMeta(): RouteMeta {
  return {
    title: formatSeoTitle('Commercial & Institutional Furniture Vizag | B2B Supply'),
    description: formatSeoDescription(
      'Bulk institutional, office, campus, hospital & industrial steel furniture in Visakhapatnam. ISO, BIFMA, GreenGuard & GST certified manufacturing at Autonagar Gajuwaka.'
    ),
    canonical: buildCanonicalUrl('/business'),
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: 'B2B corporate, campus & institutional steel furniture by Venkatadri Industries Visakhapatnam',
    ogType: 'website',
  };
}

export function getCatalogAllMeta(): RouteMeta {
  return {
    title: formatSeoTitle('All Steel & Office Furniture Models | Visakhapatnam Catalog'),
    description: formatSeoDescription(
      'Browse 57 factory-direct furniture models in Vizag: student desks, office workstations, steel almirahs, heavy racks, SS 316 lab tables & home cupboards with specs.'
    ),
    canonical: buildCanonicalUrl('/products'),
    ogImage: toAbsoluteImageUrl('/images/products/vof-006.jpg'),
    ogImageAlt: 'Complete 57-SKU Venkatadri Industries steel, office, campus & hospital furniture catalog',
    ogType: 'website',
  };
}

export function getCategoryMeta(cat: CategoryMeta): RouteMeta {
  return {
    title: formatSeoTitle(`${cat.name} in Visakhapatnam | Buy Factory Direct`),
    description: formatSeoDescription(
      `Buy ${cat.name.toLowerCase()} in Vizag directly from Venkatadri Industries. ${cat.tagline}. Custom gauges, bulk pricing & installation across Andhra Pradesh.`
    ),
    canonical: buildCanonicalUrl(`/category/${cat.slug}`),
    ogImage: toAbsoluteImageUrl(cat.heroImage),
    ogImageAlt: `${cat.name} manufactured in IDA Autonagar, Visakhapatnam by Venkatadri Industries`,
    ogType: 'website',
  };
}

export function getProductMeta(product: ProductItem): RouteMeta {
  return {
    title: formatSeoTitle(`${product.name} (${product.sku}) | Price & Spec Vizag`),
    description: formatSeoDescription(
      `Buy ${product.name} (${product.sku}) in Visakhapatnam. ${product.materialGrade}. Size: ${product.dimensions}. Direct factory quote & delivery in Vizag and Andhra Pradesh.`
    ),
    canonical: buildCanonicalUrl(`/product/${product.slug}`),
    ogImage: toAbsoluteImageUrl(product.hoverImage || product.image),
    ogImageAlt: `${product.name} (${product.sku}) — ${product.materialGrade} by Venkatadri Industries Visakhapatnam`,
    ogType: 'product',
  };
}

export function getStaticPageMeta(path: string, title: string, description: string, image?: string): RouteMeta {
  return {
    title: formatSeoTitle(title),
    description: formatSeoDescription(description),
    canonical: buildCanonicalUrl(path),
    ogImage: toAbsoluteImageUrl(image || DEFAULT_OG_IMAGE),
    ogImageAlt: `${title} — Venkatadri Industries Visakhapatnam`,
    ogType: 'website',
  };
}
