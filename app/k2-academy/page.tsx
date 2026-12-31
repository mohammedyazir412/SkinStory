import Image from 'next/image';
import { MessageCircle, Phone } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Faq from '../components/Faq';
import JsonLd from '../components/JsonLd';
import FloatingContact from '../components/FloatingContact';
import Reveal from '../components/Reveal';
import { tamil } from '../lib/fonts';
import { imageAlt } from '../lib/imageAlt';
import { baseUrl, pageMeta } from '../lib/seo';
import { site } from '../lib/site';

export const metadata = pageMeta(
    "/k2-academy/",
    "Beautician & Cosmetology Course in Madurai | K² Academy",
    "Learn skin, hair, laser, peeling and nail care at K² Academy, Madurai. Powered by Skin Story Aesthetic Clinic and Surabi Beauty Cosmetics.",
);

const whatsappUrl = `https://wa.me/917418623366?text=${encodeURIComponent('Hello, I would like to know more about K² Academy courses.')}`;

const learningAreas = [
    { title: 'Skin', text: 'Facials, clean-ups and everyday skin care.', image: '/images/opt/advance-clean-up.webp' },
    { title: 'Hair', text: 'Hair spa, scalp care and smoothening.', image: '/images/opt/hair-spa-treatment.webp' },
    { title: 'Laser', text: 'Laser care for tone and pigmentation.', image: '/images/opt/laser-whitening-treatment.webp' },
    { title: 'Peeling', text: 'Peel types and care after a peel.', image: '/images/peeling-tile.webp' },
    { title: 'Lip', text: 'Lip hydration, lightening and tone.', image: '/images/opt/lip-lightening-treatment.webp' },
    { title: 'Hands & Feet', text: 'Manicure and pedicure treatments.', image: '/images/opt/spa-manicure-treatment.webp' },
];

const partners = ['Skin Story Aesthetic Clinic', 'Surabi Beauty Cosmetics'];

function ContactButtons({ dark = false }: { dark?: boolean }) {
    return (
        <div className="flex flex-col sm:flex-row gap-4">
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sheen inline-flex items-center justify-center gap-2 bg-gold-gradient text-charcoal px-8 py-4 rounded-full font-bold shadow-lg shadow-gold-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
                <MessageCircle size={20} aria-hidden="true" />
                Ask on WhatsApp
            </a>
            <a
                href="tel:+917418623366"
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border font-semibold transition-colors ${dark ? 'border-white/40 text-white hover:bg-white/10' : 'border-charcoal text-charcoal hover:bg-white'}`}
            >
                <Phone size={18} aria-hidden="true" />
                Call Us
            </a>
        </div>
    );
}

const faqs = [
    {
        question: "What can I learn at K² Academy?",
        answer: "Our learning areas are skin, hair, laser, peeling, lip care, and hands and feet. They follow the treatments our clinic offers every day.",
    },
    {
        question: "Who runs K² Academy?",
        answer: "K² Academy is powered by Skin Story Aesthetic Clinic and Surabi Beauty Cosmetics, in Madurai.",
    },
    {
        question: "What are the course fees, timings and duration?",
        answer: "These depend on the course you choose. Call or WhatsApp +91 74186 23366 for current fees, batch timings and duration.",
    },
    {
        question: "Do I need experience to join?",
        answer: "Tell us about your background when you contact us, and we will suggest the course that fits you.",
    },
    {
        question: "How do I join a beautician or cosmetology course?",
        answer: "Send us a WhatsApp message or call +91 74186 23366. We will explain the courses, the next batch and how to enrol.",
    },
];

export default function AcademyPage() {
    return (
        <main className="min-h-screen bg-cream selection:bg-gold-primary/30">
            <Navbar />
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'EducationalOrganization',
                    '@id': `${baseUrl}/k2-academy/#academy`,
                    name: 'K² Academy',
                    url: `${baseUrl}/k2-academy/`,
                    description: 'Beautician and cosmetology courses in Madurai, taught inside a working clinic.',
                    telephone: site.phoneHref.replace('tel:', ''),
                    address: { '@type': 'PostalAddress', addressLocality: 'Madurai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
                }}
            />

            {/* Header */}
            <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
                <div className="absolute -top-20 right-0 w-96 h-96 bg-gold-primary/10 rounded-full blur-[100px]" />

                <div className="container mx-auto px-5 sm:px-6 relative z-10 grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16 items-center">
                    <div className="hero-in">
                        <h1 className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white border border-gold-primary/30 font-sans! text-charcoal text-sm font-medium shadow-sm">
                            <span className="w-2 h-2 rounded-full bg-gold-primary" />
                            Beautician &amp; Cosmetology Courses in Madurai
                        </h1>
                        <p className="font-serif text-[clamp(2.25rem,11vw,3.75rem)] lg:text-[clamp(3rem,5vw,4.5rem)] whitespace-nowrap text-charcoal leading-tight mb-3"><span className="font-brand tracking-wide">K² Academy</span></p>
                        <p lang="ta" className={`${tamil.className} text-4xl lg:text-5xl text-gold-dark font-semibold leading-relaxed mb-6`}>
                            கற்க கசடற
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed max-w-lg mb-8">
                            Beautician and cosmetology courses in Madurai, taught inside a working clinic. Our courses prepare the next generation of skin and beauty experts.
                        </p>
                        <ContactButtons />

                        <div className="mt-10 pt-8 border-t border-gold-primary/25 max-w-lg">
                            <p className="text-gray-600 text-sm mb-3">Powered by</p>
                            <ul className="flex flex-col sm:flex-row sm:divide-x divide-gold-primary/40 gap-2 sm:gap-0">
                                {partners.map((name) => (
                                    <li key={name} className="text-charcoal font-semibold sm:px-5 sm:first:pl-0">
                                        {name}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="relative w-full max-w-2xl mx-auto lg:-translate-y-20">
                        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2.5rem] border border-gold-primary/50" />
                        <div className="relative aspect-[2/1] rounded-[2.5rem] overflow-hidden border-4 sm:border-8 border-white shadow-2xl">
                            <Image
                                src="/images/k2-academy-hero.webp"
                                alt="K² Academy logo"
                                fill
                                preload
                                fetchPriority="high"
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Thirukkural */}
            <section className="relative overflow-hidden bg-[#1a1816] py-20 lg:py-28">
                <div className="absolute inset-4 lg:inset-6 opacity-15 pointer-events-none">
                    <Image src="/images/k2-academy-watermark.webp" alt="" fill className="object-contain" />
                </div>
                <Reveal from="scale" className="relative">
                <figure className="container mx-auto px-5 sm:px-6 max-w-3xl text-center">
                    <blockquote lang="ta" className={`${tamil.className} text-lg sm:text-2xl md:text-4xl font-medium text-gold-light leading-relaxed md:leading-relaxed`}>
                        கற்க கசடறக் கற்பவை கற்றபின்
                        <br />
                        நிற்க அதற்குத் தக.
                    </blockquote>
                    <p className="mt-6 text-gray-300 text-lg leading-relaxed">
                        Learn thoroughly what is worth learning. Then live by what you have learned.
                    </p>
                    <figcaption className="mt-4 text-gray-400 text-sm">Thirukkural 391</figcaption>
                </figure>
                </Reveal>
            </section>

            {/* Learning areas */}
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-5 sm:px-6">
                    <Reveal className="max-w-2xl mb-10 lg:mb-12">
                        <h2 className="text-3xl md:text-5xl text-charcoal leading-tight mb-4">What you&apos;ll learn</h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Our learning areas follow the treatments our clinic offers every day.
                        </p>
                    </Reveal>
                    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {learningAreas.map(({ title, text, image }, index) => (
                            <li key={title}><Reveal delay={(index % 3) * 0.12} className="h-full">
                                <div className="group h-full overflow-hidden rounded-2xl bg-white border border-gold-primary/25 shadow-sm hover:shadow-xl hover:shadow-gold-primary/15 transition-shadow duration-300">
                                <div className="relative h-52 overflow-hidden">
                                    <Image src={image} alt={imageAlt(image)} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl text-charcoal font-semibold">{title}</h3>
                                    <p className="text-gray-600 mt-2">{text}</p>
                                </div>
                            </div>
                            </Reveal></li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Enquiry */}
            <section className="pb-20 lg:pb-28">
                <div className="container mx-auto px-5 sm:px-6">
                    <Reveal>
                    <div className="rounded-3xl bg-charcoal px-6 py-12 md:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                        <div className="max-w-xl">
                            <h2 className="text-3xl md:text-4xl text-white leading-tight mb-3">Ready to join <span className="font-brand whitespace-nowrap">K² Academy</span>?</h2>
                            <p className="text-gray-300 text-lg">Message or call us to ask about courses, timings and fees.</p>
                        </div>
                        <ContactButtons dark />
                    </div>
                    </Reveal>
                </div>
            </section>

            <Faq title="Questions from students" items={faqs} className="bg-white" />

            <FloatingContact />
            <Footer />
        </main>
    );
}
