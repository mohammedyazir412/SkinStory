import type { MetadataRoute } from 'next';
import { posts } from './lib/blog';
import { baseUrl } from './lib/seo';
import { serviceLinks } from './lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    return ['', '/services', ...serviceLinks.map(({ path }) => path), '/about', '/k2-academy', '/blog', ...posts.map(({ slug }) => '/blog/' + slug), '/contact'].map((path) => ({ url: `${baseUrl}${path}/` }));
}
