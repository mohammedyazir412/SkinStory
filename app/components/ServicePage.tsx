import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import AppointmentForm from './AppointmentForm';
import FloatingContact from './FloatingContact';
import Footer from './Footer';
import Navbar from './Navbar';
import Faq, { type FaqItem } from './Faq';
import JsonLd from './JsonLd';
import PhoneNumbers from './PhoneNumbers';
import Reveal from './Reveal';
import { baseUrl, districts } from '../lib/seo';
import { serviceLinks, site } from '../lib/site';

export interface Treatment {
    id: number;
    title: string;
    description: string;
    image: string;
    isAdvanced?: boolean;
}

interface ServicePageProps {
    path: string;
    title: ReactNode;
    intro: string;
    banner: string;
    treatments: Treatment[];
    guide: { title: string; paragraphs: string[] };
    faqs: FaqItem[];
    /** Extra sections between the treatments and the booking form */
    children?: ReactNode;
}

export default function ServicePage({ path, title, intro, banner, treatments, guide, faqs, children }: ServicePageProps) {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar overDark />
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'Service',
                    name: `${serviceLinks.find((s) => s.path === path)?.title} in Madurai`,
                    description: intro,
                    url: `${baseUrl}${path}/`,
                    provider: { '@id': `${baseUrl}/#clinic` },
                    areaServed: districts.map((name) => `${name}, Tamil Nadu`),
                    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Treatments', itemListElement: treatments.map((t) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t.title } })) },
                }}
            />

            <section className="relative flex items-end overflow-hidden bg-charcoal min-h-[clamp(460px,64svh,680px)] pt-32 pb-12 lg:pt-36 lg:pb-[clamp(3rem,9svh,5rem)]">
                <Image src={banner} alt="" fill preload fetchPriority="high" className="object-cover slow-zoom" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/50"></div>

                <div className="container mx-auto px-5 sm:px-6 relative z-10">
                    <h1 className="hero-in text-[2.6rem] sm:text-[clamp(2.75rem,10svh,3.75rem)] lg:text-[clamp(3rem,10svh,4.5rem)] italic text-white leading-[1.12]">{title}</h1>
                    <p className="hero-in mt-5 text-lg lg:text-xl text-white/90 max-w-xl leading-relaxed" style={{ animationDelay: '0.15s' }}>{intro}</p>
                    <div className="hero-in mt-7" style={{ animationDelay: '0.3s' }}>
                        <a href="#appointment" className="sheen inline-block bg-gold-gradient text-charcoal px-8 py-4 rounded-full font-bold hover:-translate-y-0.5 hover:shadow-xl transition-all">
                            Book Appointment
                        </a>
                    </div>
                </div>
            </section>

            {/* Treatments: compact rows on phones, cards from tablet up */}
            <section className="py-16 lg:py-24">
                <ul className="container mx-auto px-5 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {treatments.map((item, index) => (
                        <li key={item.id}>
                            <Reveal delay={(index % 3) * 0.1} className="h-full">
                                <a href="#appointment" className="group flex sm:flex-col h-full bg-white rounded-2xl overflow-hidden border border-gold-primary/25 hover:border-gold-primary hover:shadow-2xl hover:shadow-gold-primary/15 sm:hover:-translate-y-1.5 transition-all duration-500">
                                    <span className="relative block w-28 shrink-0 sm:w-full sm:h-56 overflow-hidden">
                                        <Image src={item.image} alt="" fill className="object-cover group-hover:scale-108 transition-transform duration-700" />
                                        {item.isAdvanced && (
                                            <span className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-gold-gradient text-charcoal text-xs font-bold px-2.5 py-1 rounded-full shadow-md">Premium</span>
                                        )}
                                    </span>
                                    <div className="flex flex-col flex-grow p-4 sm:p-6">
                                        <h2 className="text-xl sm:text-2xl text-charcoal group-hover:text-gold-dark transition-colors leading-snug">{item.title}</h2>
                                        <span className="mt-2 sm:mt-3 text-gray-600 text-[0.95rem] sm:text-base leading-relaxed flex-grow">{item.description}</span>
                                        <span className="mt-3 sm:mt-5 inline-flex items-center gap-2 font-semibold text-gold-dark">
                                            Book consultation
                                            <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" aria-hidden="true" />
                                        </span>
                                    </div>
                                </a>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="py-16 lg:py-20 bg-[#F6ECD8]">
                <Reveal className="container mx-auto px-5 sm:px-6 grid lg:grid-cols-[1fr_1.7fr] gap-5 lg:gap-20 items-baseline">
                    <h2 className="text-3xl lg:text-4xl text-charcoal leading-tight">{guide.title}</h2>
                    <div className="space-y-4 text-charcoal/85 text-lg leading-relaxed max-w-2xl">
                        {guide.paragraphs.map((text) => <p key={text}>{text}</p>)}
                    </div>
                </Reveal>
            </section>

            {children}

            <section id="appointment" className="py-16 lg:py-24 bg-white overflow-clip">
                <div className="container mx-auto px-5 sm:px-6 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-20 items-start">
                    <Reveal from="left" className="lg:sticky lg:top-28">
                        <h2 className="text-4xl lg:text-5xl text-charcoal leading-tight">Book your appointment</h2>
                        <p className="mt-4 text-gray-600 text-lg leading-relaxed max-w-md">Visit us in Anna Nagar, Madurai. Not sure which treatment suits you? Send your details and we&apos;ll help you choose.</p>
                        <ul className="mt-8 space-y-5 text-charcoal">
                            <li className="flex items-start gap-4"><Phone size={22} className="text-gold-dark shrink-0 mt-1" aria-hidden="true" /><div><PhoneNumbers className="hover:text-gold-dark" mainClassName="text-xl" /></div></li>
                            <li className="flex items-start gap-4"><Clock size={22} className="text-gold-dark shrink-0 mt-0.5" aria-hidden="true" /><span>Mon - Sat: 10 AM - 7 PM<br />Sunday: By Appointment</span></li>
                            <li><a href={site.mapHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-4 hover:text-gold-dark transition-colors"><MapPin size={22} className="text-gold-dark shrink-0 mt-0.5" aria-hidden="true" /><span>80 Feet Road Anna Nagar,<br />Madurai, Tamil Nadu 625020</span></a></li>
                        </ul>
                    </Reveal>
                    <Reveal from="right">
                        <AppointmentForm />
                    </Reveal>
                </div>
            </section>

            <Faq items={faqs} />

            <section className="pb-16 lg:pb-20">
                <div className="container mx-auto px-5 sm:px-6">
                    <h2 className="text-3xl lg:text-4xl text-charcoal">Other services</h2>
                    <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 border-t border-gold-primary/30 lg:border-t-0 gap-x-6">
                        {serviceLinks.filter((s) => s.path !== path).map((s) => (
                            <li key={s.path}>
                                <Link href={s.path} className="group flex items-center justify-between gap-3 py-5 border-b border-gold-primary/30 hover:border-gold-dark transition-colors font-serif text-lg text-charcoal">
                                    {s.title}
                                    <ArrowRight size={18} className="shrink-0 text-gold-dark group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <FloatingContact />
            <Footer />
        </main>
    );
}
