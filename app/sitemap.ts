import type { MetadataRoute } from 'next';
import { posts } from './lib/blog';
import { baseUrl } from './lib/seo';
import { serviceLinks } from './lib/site';
import { treatmentPages } from './lib/treatments';

export const dynamic = 'force-static';

/** Change this when the text of the main pages changes. Blog posts use their own dates. */
const pagesUpdated = '2026-12-31';

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = [
        '',
        '/services',
        ...serviceLinks.map(({ path }) => path),
        ...treatmentPages.map(({ service, slug }) => `${service}/${slug}`),
        '/about',
        '/k2-academy',
        '/blog',
        '/contact',
        '/privacy-policy',
    ];
    return [
        ...pages.map((path) => ({ url: `${baseUrl}${path}/`, lastModified: pagesUpdated })),
        ...posts.map(({ slug, date, updated }) => ({ url: `${baseUrl}/blog/${slug}/`, lastModified: updated ?? date })),
    ];
}
