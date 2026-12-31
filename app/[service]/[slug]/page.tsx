import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import BookingSection from '../../components/BookingSection';
import Breadcrumbs from '../../components/Breadcrumbs';
import Faq from '../../components/Faq';
import FloatingContact from '../../components/FloatingContact';
import Footer from '../../components/Footer';
import JsonLd from '../../components/JsonLd';
import Navbar from '../../components/Navbar';
import Reveal from '../../components/Reveal';
import { imageAlt } from '../../lib/imageAlt';
import { baseUrl, districts, pageMeta } from '../../lib/seo';
import { serviceLinks } from '../../lib/site';
import { treatmentPages } from '../../lib/treatments';

type Props = { params: Promise<{ service: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return treatmentPages.map(({ service, slug }) => ({ service: service.slice(1), slug }));
}

async function findPage(params: Props['params']) {
    const { service, slug } = await params;
    return treatmentPages.find((item) => item.service === `/${service}` && item.slug === slug);
}

export async function generateMetadata({ params }: Props) {
    const page = await findPage(params);
    return page ? pageMeta(`${page.service}/${page.slug}/`, page.metaTitle, page.description, page.sharePhoto) : {};
}

function BulletList({ items }: { items: string[] }) {
    return (
        <ul className="mt-5 space-y-3">
            {items.map((text) => (
                <li key={text} className="flex items-baseline gap-4">
                    <span className="w-2 h-2 shrink-0 -translate-y-0.5 rounded-full bg-gold-primary" />
                    {text}
                </li>
            ))}
        </ul>
    );
}

const headingClass = 'text-3xl lg:text-4xl text-charcoal leading-tight';

export default async function TreatmentPage({ params }: Props) {
    const page = await findPage(params);
    if (!page) notFound();

    const path = `${page.service}/${page.slug}`;
    const service = serviceLinks.find((item) => item.path === page.service)!;
    const others = treatmentPages.filter((item) => item !== page);

    return (
        <main className="min-h-screen bg-cream">
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'Service',
                    name: page.heading,
                    serviceType: page.name,
                    description: page.description,
                    url: `${baseUrl}${path}/`,
                    image: `${baseUrl}${page.image}`,
                    provider: { '@id': `${baseUrl}/#clinic` },
                    areaServed: districts.map((name) => `${name}, Tamil Nadu`),
                }}
            />
            <Navbar />

            <section className="relative overflow-hidden pt-32 pb-14 lg:pt-40 lg:pb-20">
                <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] bg-gold-light/40 rounded-full blur-3xl" />
                <div className="container mx-auto px-5 sm:px-6 relative z-10 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
                    <div>
                        <Breadcrumbs items={[{ name: 'Services', path: '/services' }, { name: service.title, path: service.path }, { name: page.name, path }]} />
                        <h1 className="hero-in text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.15]">{page.heading}</h1>
                        <p className="hero-in mt-6 text-gray-600 text-lg lg:text-xl leading-relaxed max-w-xl" style={{ animationDelay: '0.15s' }}>{page.intro}</p>
                        <a href="#appointment" className="hero-in sheen mt-8 inline-block bg-gold-gradient text-charcoal px-8 py-4 rounded-full font-bold hover:shadow-xl transition-shadow" style={{ animationDelay: '0.3s' }}>
                            Book Appointment
                        </a>
                    </div>
                    <div className="relative w-full max-w-xl mx-auto aspect-[3/2] lg:aspect-[5/4]">
                        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl lg:rounded-l-[12rem] border border-gold-primary/50" />
                        <div className="relative h-full w-full overflow-hidden rounded-3xl lg:rounded-l-[12rem] border-8 border-white shadow-2xl">
                            <Image src={page.image} alt={imageAlt(page.image)} fill preload fetchPriority="high" className="object-cover slow-zoom" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-14 lg:py-20">
                <div className="container mx-auto px-5 sm:px-6 text-lg leading-relaxed text-gray-600">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                        <div>
                            <h2 className={headingClass}>What it does</h2>
                            {page.about.map((text) => <p key={text} className="mt-4">{text}</p>)}
                        </div>
                        <div>
                            <h2 className={headingClass}>Who it suits</h2>
                            <BulletList items={page.suits} />
                        </div>
                        <div>
                            <h2 className={headingClass}>What happens at your visit</h2>
                            <ol className="mt-5 space-y-4">
                                {page.steps.map((text, index) => (
                                    <li key={text} className="flex items-baseline gap-4">
                                        <span aria-hidden="true" className="w-5 shrink-0 font-serif lining-nums text-2xl text-gold-dark">{index + 1}</span>
                                        {text}
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <div className="space-y-12">
                            <div>
                                <h2 className={headingClass}>How many sessions</h2>
                                {page.sessions.map((text) => <p key={text} className="mt-4">{text}</p>)}
                            </div>
                            <div>
                                <h2 className={headingClass}>Aftercare</h2>
                                <BulletList items={page.aftercare} />
                            </div>
                        </div>
                    </div>

                    <div className="mt-14 lg:mt-20 rounded-3xl bg-[#F6ECD8] p-6 sm:p-10 text-charcoal">
                        <h2 className={headingClass}>Who should wait or ask first</h2>
                        <BulletList items={page.avoid} />
                        <p className="mt-6 text-base">This page is general information and does not replace advice from a doctor who has seen your skin or hair.</p>
                    </div>
                </div>
            </section>

            <BookingSection />
            <Faq items={page.faqs} />

            <section aria-labelledby="more-treatments" className="pb-16 lg:pb-20">
                <Reveal className="container mx-auto px-5 sm:px-6">
                    <h2 id="more-treatments" className={headingClass}>More treatments</h2>
                    <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
                        {[...others.map((item) => ({ title: item.name, path: `${item.service}/${item.slug}` })), { title: `All ${service.title}`, path: service.path }].map((item) => (
                            <li key={item.path}>
                                <Link href={item.path} className="group flex items-center justify-between gap-3 py-5 border-b border-gold-primary/30 hover:border-gold-dark transition-colors font-serif text-lg text-charcoal">
                                    {item.title}
                                    <ArrowRight size={18} className="shrink-0 text-gold-dark group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </section>

            <FloatingContact />
            <Footer />
        </main>
    );
}
