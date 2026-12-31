import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import CTA from '../components/CTA';
import InstagramMap from '../components/InstagramMap';
import Faq from '../components/Faq';
import FloatingContact from '../components/FloatingContact';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Reveal from '../components/Reveal';
import { imageAlt } from '../lib/imageAlt';
import { pageMeta } from '../lib/seo';
import { treatmentPath } from '../lib/treatments';

export const metadata = pageMeta(
    "/services/",
    "Skin, Hair & Laser Treatments in Madurai | Skin Story",
    "Every skin, hair, body, lip, laser and peel treatment at Skin Story Aesthetic Clinic, Anna Nagar, Madurai. Find the one you need and book a visit.",
);

/** Treatment names match the cards on each service's own page. Update both together. */
const services = [
    {
        id: 'skin',
        cover: '/images/opt/gold-glow-treatment.webp',
        title: 'Skin Care',
        text: 'Care for pimples, sun tan, dark neck, dull skin and fine lines, along with HydraFacial and gold facials.',
        href: '/skin-care',
        image: '/images/opt/advance-clean-up.webp',
        treatments: ['HydraFacial', 'Whitening Treatment', 'Neck Black Treatment', 'Anti-Ageing Treatment', 'Detan Treatment', 'Pimple Treatment', 'Advance Clean Up', 'Peel Off Mask Treatment', 'Gold Glow Treatment', 'Carbon Laser Treatment'],
    },
    {
        id: 'hair',
        cover: '/images/opt/keratin-treatment.webp',
        title: 'Hair Solutions',
        text: 'Help for hair fall and dandruff, plus hair spa, keratin, smoothening and rebonding.',
        href: '/hair-care',
        image: '/images/opt/hair-spa-treatment.webp',
        treatments: ['Hair Spa Treatment', 'Dandruff Treatment', 'Hair Fall Treatment', 'Keratin Treatment', 'Smoothening & Straightening', 'Rebonding Treatment', 'Lice Treatment', 'Botox Treatment for Hair', 'Nano Plastia Treatment'],
    },
    {
        id: 'body',
        cover: '/images/opt/pedicure-treatment.webp',
        title: 'Body Treatment',
        text: 'Manicure and pedicure, tan removal for hands and feet, and care for cracked heels.',
        href: '/body-care',
        image: '/images/opt/spa-manicure-treatment.webp',
        treatments: ['Pedicure Treatment', 'Paraffin Pedicure Treatment', 'Instant Detan Pedicure', 'Heel Peel Pedicure Spa', 'Spa Manicure Treatment', 'Paraffin Manicure Treatment', 'Anti Tan Manicure Treatment', 'Advance Manicure Treatment'],
    },
    {
        id: 'lip',
        cover: '/images/opt/lip-hydration-treatment.webp',
        title: 'Lip Treatment',
        text: 'Care for dark lips, uneven lip colour, dryness and flaky skin.',
        href: '/lip-care',
        image: '/images/opt/lip-lightening-treatment.webp',
        treatments: ['Lip Pigmentation Treatment', 'Lip Lightening Treatment', 'Lip Hydration Treatment', 'Lip Peeling Treatment'],
    },
    {
        id: 'laser',
        cover: '/images/opt/carbon-laser-treatment.webp',
        title: 'Laser Treatment',
        text: 'Laser care for pigmentation, dark spots, uneven tone and fine lines, after a consultation.',
        href: '/laser-treatment',
        image: '/images/opt/laser-whitening-treatment.webp',
        treatments: ['Laser Whitening Treatment', 'Advance Laser Whitening', 'Laser Pigmentation Treatment', 'Advance Laser Pigmentation', 'Laser Anti Ageing Treatment', 'Advance Anti Ageing Treatment'],
    },
    {
        id: 'peeling',
        cover: '/images/opt/peel-off-mask-treatment.webp',
        title: 'Peeling Treatment',
        text: 'Chemical peels for pimples, dark spots and dullness, plus gentle lip and heel peels.',
        href: '/peeling',
        image: '/images/peeling-tile.webp',
        treatments: ['Mandelic Peel', 'Salicylic Acid Peel', 'Glycolic Peel', 'Pigment Peel', 'Post Peel Neutraliser', 'Lip Peeling Treatment', 'Peel Off Mask Treatment', 'Laser & Peel Whitening', 'Heel Peel Pedicure Spa'],
    },
];

const faqs = [
    {
        question: "Which treatment is right for pimples and pimple marks?",
        answer: "For active pimples, start with our Pimple Treatment or a Salicylic Acid Peel. For the dark marks left behind, a Pigment Peel or laser may suit you better. We check your skin before suggesting one.",
    },
    {
        question: "What is the difference between a peel and a laser treatment?",
        answer: "A peel uses a mild acid to lift away dull surface skin. A laser uses light to target pigment or fine lines. Some concerns suit one, and some need both.",
    },
    {
        question: "Which services help with sun tan?",
        answer: "We have a Detan Treatment for the face, an Anti Tan Manicure for hands and an Instant Detan Pedicure for feet.",
    },
    {
        question: "Can I book more than one treatment on the same day?",
        answer: "Often, yes. A facial with a pedicure is fine for most people. Some peels and laser sessions need a gap between them, so ask us when you book.",
    },
    {
        question: "Do I need a consultation before treatment?",
        answer: "All laser treatments need a consultation first. For peels, pigmentation and hair fall we also check your skin or scalp before starting.",
    },
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
                <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] bg-gold-light/40 rounded-full blur-3xl" />
                <div className="container mx-auto px-5 sm:px-6 relative z-10">
                    <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5 lg:gap-16 lg:items-end">
                        <h1 className="hero-in text-5xl md:text-6xl lg:text-7xl text-charcoal leading-[1.12]">
                            Our Treatments{' '}
                            <span className="block text-gold-gradient-deep italic pb-2">in Madurai</span>
                        </h1>
                        <p className="hero-in text-gray-600 text-lg lg:text-xl leading-relaxed max-w-xl lg:pb-4" style={{ animationDelay: '0.15s' }}>
                            Every skin, hair, body, lip, laser and peel treatment you can book at our Anna Nagar clinic, for Madurai and nearby districts.
                        </p>
                    </div>

                    <nav aria-label="Jump to a service" className="mt-10 lg:mt-14">
                        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5">
                            {services.map(({ id, title, cover }, index) => (
                                <li key={id} className="hero-in" style={{ animationDelay: `${0.2 + index * 0.08}s` }}>
                                    <a href={`#${id}`} className="group relative block aspect-[3/4] lg:aspect-[5/8] overflow-hidden rounded-t-[8rem] rounded-b-[2rem] border-4 border-white bg-charcoal shadow-lg hover:shadow-2xl hover:shadow-gold-primary/25 hover:-translate-y-2 transition-all duration-500">
                                        <Image src={cover} alt="" fill preload={index < 2} className="object-cover group-hover:scale-108 transition-transform duration-700" />
                                        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                                        <span className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 px-3 pb-5 text-center">
                                            <span className="font-serif text-xl leading-tight text-white">{title}</span>
                                            <span className="flex w-9 h-9 items-center justify-center rounded-full bg-gold-gradient text-charcoal group-hover:translate-y-1 transition-transform duration-300">
                                                <ArrowDown size={18} aria-hidden="true" />
                                            </span>
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </section>

            <div className="bg-white overflow-hidden">
                <div className="container mx-auto px-5 sm:px-6 divide-y divide-gold-primary/25">
                    {services.map(({ id, title, text, href, image, treatments }, index) => {
                        const flipped = index % 2 === 1;
                        return (
                            <section key={id} id={id} aria-labelledby={`${id}-title`} className="py-14 lg:py-20 grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
                                <Reveal from={flipped ? 'right' : 'left'} className={flipped ? 'lg:order-2' : ''}>
                                    <div className={`relative aspect-[3/2] overflow-hidden shadow-xl ${flipped ? 'rounded-r-3xl rounded-l-3xl lg:rounded-r-[12rem]' : 'rounded-l-3xl rounded-r-3xl lg:rounded-l-[12rem]'}`}>
                                        <Image src={image} alt={imageAlt(image)} fill className="object-cover hover:scale-105 transition-transform duration-1000" />
                                    </div>
                                </Reveal>
                                <Reveal delay={0.1}>
                                    <h2 id={`${id}-title`} className="text-4xl lg:text-5xl text-charcoal leading-tight">{title}</h2>
                                    <p className="mt-4 text-gray-600 text-lg leading-relaxed max-w-lg">{text}</p>
                                    <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-2.5 text-charcoal">
                                        {treatments.map((name) => {
                                            const page = treatmentPath(href, name);
                                            return (
                                            <li key={name} className="flex items-baseline gap-3">
                                                <span className="w-1.5 h-1.5 shrink-0 -translate-y-0.5 rounded-full bg-gold-primary" />
                                                {page ? <Link href={page} className="underline decoration-gold-primary underline-offset-4 hover:text-gold-dark transition-colors">{name}</Link> : name}
                                            </li>
                                            );
                                        })}
                                    </ul>
                                    <Link href={href} className="group mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-charcoal text-charcoal font-semibold hover:bg-gold-gradient hover:border-transparent transition-colors">
                                        View {title}
                                        <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" aria-hidden="true" />
                                    </Link>
                                </Reveal>
                            </section>
                        );
                    })}
                </div>
            </div>

            <Faq items={faqs} className="bg-cream" />
            <InstagramMap />
            <CTA />
            <Footer />
            <FloatingContact />
        </main>
    );
}
