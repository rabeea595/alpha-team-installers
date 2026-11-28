import { useEffect } from 'react';
import { BUSINESS_INFO } from '@/src/data/business';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  schemas?: Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function buildLocalBusinessSchema(areaServedOverride?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${BUSINESS_INFO.domain}/#business`,
    name: BUSINESS_INFO.legalName,
    url: `${BUSINESS_INFO.domain}/`,
    description:
      'Drywall contractor in Aloha, Oregon offering drywall repair, installation, Level 4 and 5 finishing, commercial metal stud framing, remodels and restoration across the Portland metro area.',
    telephone: '+1-503-607-5440',
    email: BUSINESS_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.streetAddress,
      addressLocality: BUSINESS_INFO.city,
      addressRegion: BUSINESS_INFO.state,
      postalCode: BUSINESS_INFO.postalCode,
      addressCountry: 'US',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    founder: {
      '@type': 'Person',
      name: BUSINESS_INFO.owner,
    },
    areaServed: areaServedOverride
      ? { '@type': 'City', name: areaServedOverride }
      : [
          'Portland',
          'Beaverton',
          'Hillsboro',
          'Tigard',
          'Lake Oswego',
          'Tualatin',
          'Wilsonville',
          'West Linn',
          'Happy Valley',
          'Oregon City',
          'Cornelius',
          'Woodburn',
          'Salem',
        ].map((city) => ({ '@type': 'City', name: city })),
    sameAs: [BUSINESS_INFO.bbbUrl],
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${BUSINESS_INFO.domain}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  schemas = [],
}: SeoHeadProps) {
  const canonicalUrl = `${BUSINESS_INFO.domain}${canonicalPath}`;

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', BUSINESS_INFO.legalName);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonicalEl = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);
  }, [title, description, ogType, canonicalUrl]);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
