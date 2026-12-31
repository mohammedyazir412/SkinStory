import type { Metadata } from 'next';
import { imageAlt } from './imageAlt';
import { site } from './site';

export const baseUrl = 'https://skinstoryaesthetics.com';

/** Madurai and the districts around it, given to search engines as the area we serve */
export const districts = ['Madurai', 'Theni', 'Dindigul', 'Sivaganga', 'Virudhunagar', 'Ramanathapuram'];

/** Search and link-preview details for one page. `path` needs its closing slash, for example "/skin-care/".
 * `photo` is the page's own picture for shared links: the name of a file in public/images/share, without ".jpg". */
export function pageMeta(path: string, title: string, description: string, photo?: string): Metadata {
    const image = photo
        ? { url: `/images/share/${photo}.jpg`, width: 1200, height: 630, alt: imageAlt(photo) || title }
        : { url: '/images/share.jpg', width: 1200, height: 630, alt: 'Reception at Skin Story Aesthetic Clinic, Madurai' };
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: { title, description, url: path, siteName: 'Skin Story Aesthetic Clinic', locale: 'en_IN', type: 'website', images: [image] },
        twitter: { card: 'summary_large_image', title, description, images: [image.url] },
    };
}

const clinic = {
    '@type': 'HealthAndBeautyBusiness',
    '@id': `${baseUrl}/#clinic`,
    name: 'Skin Story Aesthetic Clinic',
    url: `${baseUrl}/`,
    image: `${baseUrl}/images/share.jpg`,
    logo: `${baseUrl}/logo.jpg`,
    telephone: site.phoneHref.replace('tel:', ''),
    email: site.email,
    address: {
        '@type': 'PostalAddress',
        streetAddress: '80 Feet Road, Anna Nagar',
        addressLocality: 'Madurai',
        addressRegion: 'Tamil Nadu',
        postalCode: '625020',
        addressCountry: 'IN',
    },
    hasMap: site.mapHref,
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' }],
    areaServed: districts.map((name) => ({ '@type': 'AdministrativeArea', name: `${name} district, Tamil Nadu` })),
    // Add the clinic's Facebook page here once it has one. The current link opens a personal profile.
    sameAs: [site.instagram],
};

/** On every page: who we are, and the website itself */
export const clinicSchema = {
    '@context': 'https://schema.org',
    '@graph': [
        clinic,
        { '@type': 'WebSite', '@id': `${baseUrl}/#website`, url: `${baseUrl}/`, name: clinic.name, inLanguage: 'en-IN', publisher: { '@id': clinic['@id'] } },
    ],
};
