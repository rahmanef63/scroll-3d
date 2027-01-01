import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

/**
 * Only routes a crawler should index: the showcase and the public build guide.
 * `/studio` is excluded on purpose (and disallowed in robots.txt).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/docs'), changeFrequency: 'monthly', priority: 0.7 },
  ];
}
