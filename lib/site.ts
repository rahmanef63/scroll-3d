/**
 * Canonical identity for every crawler-facing surface: metadata, robots,
 * sitemap and JSON-LD.
 *
 * Hardcoded on purpose rather than read from an env var. The production
 * deployment has a workers.dev origin in `NEXT_PUBLIC_SITE_URL`, and the
 * canonical URL, sitemap and structured data must all point at the public
 * domain regardless of which host serves the build.
 */
export const SITE_URL = 'https://scroll-3d.rahmanef.com';
export const SITE_NAME = 'Scroll 3D Showcase';
export const SITE_TITLE_SUFFIX = 'Interactive 3D Scroll Showcase';

/** Absolute URL on the canonical origin. `new URL('/docs', SITE_URL)` keeps the path. */
export function absoluteUrl(path = '/'): string {
  return new URL(path, SITE_URL).toString();
}

/**
 * The browser tab / search result title. The saved `title` is the HUD wordmark
 * (e.g. "RAHMAN"), so the metadata layer adds what the page actually is
 * without changing what renders over the scene.
 */
export function showcaseTitle(title: string): string {
  const wordmark = title.trim();
  return wordmark ? `${wordmark} — ${SITE_TITLE_SUFFIX}` : SITE_TITLE_SUFFIX;
}

/**
 * Visible-content-only structured data: the site's name and copy, the app's
 * URL, and the WebGL/scroll behaviour a visitor actually encounters. No FAQ,
 * offers, ratings or invented stats.
 */
export function showcaseJsonLd(content: { title: string; description: string }) {
  const url = absoluteUrl('/');
  const name = showcaseTitle(content.title || SITE_NAME);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${url}#website`,
        url,
        name: name,
        description: content.description,
        inLanguage: 'en',
      },
      {
        '@type': 'WebApplication',
        '@id': `${url}#webapp`,
        url,
        name,
        description: content.description,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any modern web browser',
        browserRequirements: 'Requires JavaScript and WebGL',
        isAccessibleForFree: true,
        inLanguage: 'en',
        isPartOf: { '@id': `${url}#website` },
      },
    ],
  };
}
