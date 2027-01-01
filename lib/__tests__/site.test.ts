import { describe, expect, it } from 'vitest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import {
  SITE_TITLE_SUFFIX,
  SITE_URL,
  absoluteUrl,
  showcaseJsonLd,
  showcaseTitle,
} from '@/lib/site';

describe('site metadata source of truth', () => {
  it('always builds URLs on the canonical public origin', () => {
    expect(SITE_URL).toBe('https://scroll-3d.rahmanef.com');
    expect(absoluteUrl('/')).toBe('https://scroll-3d.rahmanef.com/');
    expect(absoluteUrl('/docs')).toBe('https://scroll-3d.rahmanef.com/docs');
  });

  it('adds the non-brand descriptor without dropping the live wordmark', () => {
    const title = showcaseTitle('RAHMAN');
    expect(title).toBe(`RAHMAN — ${SITE_TITLE_SUFFIX}`);
    expect(title).toContain('Interactive 3D Scroll Showcase');
    expect(showcaseTitle('  ')).toBe(SITE_TITLE_SUFFIX);
  });

  it('emits visible-content WebSite + WebApplication JSON-LD with no invented claims', () => {
    const data = showcaseJsonLd({ title: 'RAHMAN', description: 'Scroll-driven showcase.' });
    const graph = data['@graph'];
    expect(graph.map((node) => node['@type'])).toEqual(['WebSite', 'WebApplication']);
    for (const node of graph) {
      expect(node.url).toBe('https://scroll-3d.rahmanef.com/');
      expect(node.description).toBe('Scroll-driven showcase.');
    }
    const serialized = JSON.stringify(data);
    expect(serialized).not.toMatch(/FAQPage|aggregateRating|offers|review/i);
  });

  it('allows crawling the site and points robots.txt at the canonical sitemap', () => {
    expect(robots()).toEqual({
      rules: { userAgent: '*', allow: '/', disallow: ['/studio'] },
      sitemap: 'https://scroll-3d.rahmanef.com/sitemap.xml',
    });
  });

  it('lists only the verified public routes in the sitemap', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toEqual([
      'https://scroll-3d.rahmanef.com/',
      'https://scroll-3d.rahmanef.com/docs',
    ]);
  });
});
