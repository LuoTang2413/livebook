import { siteConfig } from '../../site.config.mjs';
import type { Post } from './posts';
import { postPath, readingMinutes } from './posts';

export type JsonLdNode = Record<string, unknown>;

export function absoluteUrl(origin: string, path: string): string {
  return new URL(path, `${origin}/`).href;
}

export function organizationId(origin: string): string {
  return `${origin}/#organization`;
}

export function websiteId(origin: string): string {
  return `${origin}/#website`;
}

export function blogId(origin: string): string {
  return `${origin}/#blog`;
}

/** Rough word count used for Article structured data: CJK characters + Latin words. */
export function countContentWords(post: Post): number {
  const text = post.body ?? '';
  const cjk = (text.match(/[\u3400-\u9fff]/g) ?? []).length;
  const latin = (
    text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []
  ).length;
  return cjk + latin;
}

export function baseStructuredData(origin: string): JsonLdNode[] {
  const home = `${origin}/`;
  const orgId = organizationId(origin);
  const siteName = `${siteConfig.name} ${siteConfig.nameEn}`;

  return [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: siteName,
      alternateName: siteConfig.nameEn,
      url: home,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(origin, '/logo.png'),
        width: 512,
        height: 512,
      },
      foundingDate: String(siteConfig.founded),
      ...(siteConfig.github ? { sameAs: [siteConfig.github] } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': websiteId(origin),
      url: home,
      name: siteName,
      alternateName: siteConfig.name,
      description: siteConfig.description,
      inLanguage: siteConfig.locale,
      publisher: { '@id': orgId },
    },
    {
      '@type': 'Blog',
      '@id': blogId(origin),
      name: `${siteConfig.name} · 更新`,
      description: `${siteConfig.name} 的持续更新与存档。`,
      url: home,
      inLanguage: siteConfig.locale,
      publisher: { '@id': orgId },
      isPartOf: { '@id': websiteId(origin) },
    },
  ];
}

export function buildStructuredData(
  origin: string,
  extra?: JsonLdNode | JsonLdNode[],
): JsonLdNode {
  const extras = !extra ? [] : Array.isArray(extra) ? extra : [extra];
  return {
    '@context': 'https://schema.org',
    '@graph': [...baseStructuredData(origin), ...extras],
  };
}

export function breadcrumbStructuredData(
  origin: string,
  items: { name: string; path: string }[],
): JsonLdNode {
  const last = items[items.length - 1];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(origin, last?.path ?? '/')}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(origin, item.path),
    })),
  };
}

export function postListStructuredData(
  origin: string,
  options: {
    path: string;
    name: string;
    posts: Post[];
    fragment?: string;
  },
): JsonLdNode {
  const { path, name, posts, fragment = 'updates' } = options;
  return {
    '@type': 'ItemList',
    '@id': `${absoluteUrl(origin, path)}#${fragment}`,
    name,
    numberOfItems: posts.length,
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    itemListElement: posts.map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: post.data.title,
      url: absoluteUrl(origin, postPath(post)),
    })),
  };
}

export function collectionPageStructuredData(
  origin: string,
  options: {
    path: string;
    name: string;
    description: string;
    mainEntityId?: string;
  },
): JsonLdNode {
  const url = absoluteUrl(origin, options.path);
  return {
    '@type': 'CollectionPage',
    '@id': `${url}#webpage`,
    url,
    name: options.name,
    description: options.description,
    inLanguage: siteConfig.locale,
    isPartOf: { '@id': websiteId(origin) },
    about: { '@id': organizationId(origin) },
    ...(options.mainEntityId ? { mainEntity: { '@id': options.mainEntityId } } : {}),
  };
}

export function aboutPageStructuredData(origin: string): JsonLdNode {
  const url = absoluteUrl(origin, '/about/');
  return {
    '@type': 'AboutPage',
    '@id': `${url}#webpage`,
    url,
    name: `关于 ${siteConfig.name} ${siteConfig.nameEn}`,
    description: `活页是什么、如何持续更新，以及它由什么构成。`,
    inLanguage: siteConfig.locale,
    isPartOf: { '@id': websiteId(origin) },
    about: { '@id': organizationId(origin) },
    mainEntity: { '@id': organizationId(origin) },
  };
}

export function articleStructuredData(post: Post, origin: string): JsonLdNode {
  const url = absoluteUrl(origin, postPath(post));
  const published = post.data.date;
  const modified = post.data.updated ?? post.data.date;
  const tags = post.data.tags;

  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.data.title,
    description: post.data.summary,
    abstract: post.data.summary,
    datePublished: published.toISOString(),
    dateModified: modified.toISOString(),
    inLanguage: siteConfig.locale,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: {
      '@type': 'Organization',
      name: siteConfig.author,
      url: absoluteUrl(origin, '/about/'),
    },
    publisher: { '@id': organizationId(origin) },
    image: {
      '@type': 'ImageObject',
      url: absoluteUrl(origin, '/og.png'),
      width: 1200,
      height: 630,
    },
    isAccessibleForFree: true,
    isPartOf: { '@id': blogId(origin) },
    articleSection: tags[0] ?? '更新',
    keywords: tags.join(', '),
    wordCount: countContentWords(post),
    timeRequired: `PT${readingMinutes(post)}M`,
  };
}
