import Link from 'next/link';
import JsonLd from './JsonLd';
import { baseUrl } from '../lib/seo';

export interface Crumb {
    name: string;
    /** Without the closing slash, for example "/skin-care" */
    path: string;
}

/** The path to this page, shown to visitors and given to search engines. Home is added for you; the last item is the current page. */
export default function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
    const crumbs = [{ name: 'Home', path: '' }, ...items];
    return (
        <nav aria-label="Breadcrumb" className={`hero-in mb-5 ${dark ? 'text-white/85' : 'text-gray-600'}`}>
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'BreadcrumbList',
                    itemListElement: crumbs.map(({ name, path }, index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${baseUrl}${path}/` })),
                }}
            />
            <ol className="flex flex-wrap items-center gap-x-2">
                {crumbs.map(({ name, path }, index) => (
                    <li key={path} className="flex items-center gap-2">
                        {index > 0 && <span aria-hidden="true">/</span>}
                        {index < crumbs.length - 1
                            ? <Link href={path || '/'} className={`py-1 underline-offset-4 hover:underline ${dark ? 'hover:text-white' : 'hover:text-charcoal'}`}>{name}</Link>
                            : <span aria-current="page" className={dark ? 'text-white' : 'text-charcoal'}>{name}</span>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
