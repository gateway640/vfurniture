import { COMPANY } from '../../data/company';
import { ProductItem } from '../../data/products';
import { SITE_URL, toAbsoluteImageUrl } from './config';

export function buildFurnitureStoreSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['FurnitureStore', 'LocalBusiness', 'Manufacturer'],
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY.firmName,
    alternateName: ['Venkatadri Industries', 'vfurniture.in'],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/brand/venkatadri-logo-full.jpg`,
    image: [
      `${SITE_URL}/images/hero/hero-office-workstation.jpg`,
      `${SITE_URL}/images/products/vef-001.jpg`,
      `${SITE_URL}/images/machinery/dne-laser-cutting.jpg`,
    ],
    description:
      'M/s. Venkatadri Industries manufactures steel, institutional, office, industrial, hospital, pharma cleanroom, and residential furniture in IDA Autonagar, Gajuwaka, Visakhapatnam using Tata Steel, JSW, and Jindal steel.',
    telephone: '+91-9177384096',
    email: COMPANY.email,
    taxID: COMPANY.gstNo,
    foundingDate: '2022',
    openingHours: 'Mo-Sa 09:00-18:30',
    hasMap: COMPANY.address.googleMapsShareUrl,
    knowsAbout: [
      'Steel Furniture Manufacturing',
      'Modular Office Workstations',
      'Educational Campus & Hostel Furniture',
      'Heavy-Duty Slotted Angle & Industrial Racks',
      'SS 316 Cleanroom & Hospital Furniture',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot No: 125, D Block, IDA, Autonagar, Gajuwaka',
      addressLocality: 'Visakhapatnam',
      addressRegion: 'Andhra Pradesh',
      postalCode: '530012',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: COMPANY.address.coordinates.lat,
      longitude: COMPANY.address.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:30',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Visakhapatnam' },
      { '@type': 'Place', name: 'Gajuwaka, Visakhapatnam' },
      { '@type': 'Place', name: 'MVP Colony, Visakhapatnam' },
      { '@type': 'Place', name: 'Madhurawada, Visakhapatnam' },
      { '@type': 'Place', name: 'Dwaraka Nagar, Visakhapatnam' },
      { '@type': 'City', name: 'Vizianagaram' },
      { '@type': 'City', name: 'Anakapalle' },
      { '@type': 'City', name: 'Kakinada' },
      { '@type': 'City', name: 'Rajahmundry' },
      { '@type': 'City', name: 'Vijayawada' },
      { '@type': 'State', name: 'Andhra Pradesh' },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91-9177384096',
        contactType: 'sales',
        name: 'N.V. Narasimharao (Managing Partner)',
        areaServed: 'IN',
        availableLanguage: ['English', 'Telugu', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-8074062117',
        contactType: 'customer support',
        name: 'P. Madhu',
        areaServed: 'IN',
        availableLanguage: ['English', 'Telugu', 'Hindi'],
      },
    ],
    sameAs: [
      COMPANY.address.googleMapsShareUrl,
      `${SITE_URL}/`,
      COMPANY.socials.facebookUrl,
      COMPANY.socials.instagramUrl,
      COMPANY.socials.youtubeUrl,
      COMPANY.socials.twitterUrl,
    ],
  };
}

export function buildWebsiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: `${COMPANY.shortName} — ${COMPANY.domain}`,
    url: `${SITE_URL}/`,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export function buildProductSchema(product: ProductItem): Record<string, unknown> {
  const rawList = [product.image, product.hoverImage, ...(product.gallery || [])].filter(
    Boolean
  ) as string[];
  const images = Array.from(new Set(rawList)).map(toAbsoluteImageUrl);

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.name} (${product.sku})`,
    sku: product.sku,
    mpn: product.sku.replace(/\s+/g, '-'),
    url: `${SITE_URL}/product/${product.slug}`,
    image: images,
    description: `${product.fullDescription} Material: ${product.materialGrade}. Dimensions: ${product.dimensions}. Manufactured in Visakhapatnam by M/s. Venkatadri Industries.`,
    countryOfOrigin: 'IN',
    brand: {
      '@type': 'Brand',
      name: 'Venkatadri Industries',
    },
    manufacturer: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: COMPANY.firmName,
      url: `${SITE_URL}/`,
    },
    material: product.materialGrade,
    category: product.categoryLabel,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Dimensions', value: product.dimensions },
      { '@type': 'PropertyValue', name: 'Gauge / Specification', value: product.gaugeSummary },
      { '@type': 'PropertyValue', name: 'Finish Options', value: product.finishOptions.join(', ') },
    ],
  };
}

export function buildCollectionSchema(
  name: string,
  description: string,
  path: string,
  products: ProductItem[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: `${SITE_URL}${path}`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.slice(0, 20).map((p, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}/product/${p.slug}`,
        name: `${p.name} (${p.sku})`,
      })),
    },
  };
}

export function buildFaqSchema(faqs: { q: string; a: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };
}

export function buildArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  image: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: [toAbsoluteImageUrl(article.image)],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    mainEntityOfPage: `${SITE_URL}/guides/${article.slug}`,
    author: {
      '@type': 'Organization',
      name: COMPANY.firmName,
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY.firmName,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/brand/venkatadri-logo-full.jpg`,
      },
    },
  };
}
