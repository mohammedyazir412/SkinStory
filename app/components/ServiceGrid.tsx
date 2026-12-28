import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';
import Reveal from './Reveal';
import { FemaleDoctorIcon } from './icons/FemaleDoctorIcon';
import { HairCareIcon } from './icons/HairCareIcon';
import { SkinCareIcon } from './icons/SkinCareIcon';
import { LipCareIcon } from './icons/LipCareIcon';
import { LaserIcon } from './icons/LaserIcon';

const services = [
    {
        title: 'Skin Care Treatment',
        description: 'Care for pimples, sun tan, dark neck, dull skin and fine lines, along with HydraFacial and gold facials.',
        icon: SkinCareIcon,
        image: '/images/opt/advance-clean-up.webp',
        href: '/skin-care',
    },
    {
        title: 'Hair Solutions',
        description: 'Help for hair fall and dandruff, plus hair spa, keratin, smoothening and rebonding.',
        icon: HairCareIcon,
        image: '/images/opt/keratin-treatment.webp',
        href: '/hair-care',
    },
    {
        title: 'Body Treatment',
        description: 'Manicure and pedicure, tan removal for hands and feet, and care for cracked heels.',
        icon: FemaleDoctorIcon,
        image: '/images/opt/spa-manicure-treatment.webp',
        href: '/body-care',
    },
    {
        title: 'Lip Treatment',
        description: 'Care for dark lips, uneven lip colour, dryness and flaky skin.',
        icon: LipCareIcon,
        image: '/images/opt/lip-lightening-treatment.webp',
        href: '/lip-care',
    },
    {
        title: 'Laser Treatment',
        description: 'Laser care for pigmentation, dark spots, uneven tone and fine lines, after a consultation.',
        icon: LaserIcon,
        image: '/images/opt/laser-whitening-treatment.webp',
        href: '/laser-treatment',
    },
    {
        title: 'Peeling Treatment',
        description: 'Chemical peels for pimples, dark spots and dullness, plus gentle lip and heel peels.',
        icon: Layers,
        image: '/images/peeling-tile.webp',
        href: '/peeling',
    },
];

export default function ServiceGrid() {
    return (
        <section id="services" className="py-20 lg:py-28 bg-white">
            <div className="container mx-auto px-5 sm:px-6">
                <Reveal className="max-w-2xl mb-12 lg:mb-16">
                    <h2 className="text-4xl md:text-5xl text-charcoal leading-tight">Skin, hair and laser treatments in Madurai</h2>
                    <p className="mt-4 text-gray-600 text-lg leading-relaxed">Choose a service to see every treatment we offer at our Anna Nagar clinic.</p>
                </Reveal>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {services.map(({ title, description, icon: Icon, image, href }, index) => (
                        <Reveal key={href} delay={(index % 3) * 0.12} className="h-full">
                            <Link href={href} className="group flex flex-col h-full bg-cream rounded-2xl overflow-hidden border border-gold-primary/25 hover:border-gold-primary hover:shadow-2xl hover:shadow-gold-primary/15 hover:-translate-y-1.5 transition-all duration-500">
                                <span className="relative block h-48 sm:h-52 overflow-hidden">
                                    <Image src={image} alt="" fill className="object-cover group-hover:scale-108 transition-transform duration-700" />
                                </span>
                                <div className="relative flex flex-col flex-grow px-6 pb-6 pt-10">
                                    <span className="absolute -top-7 left-6 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md text-gold-dark group-hover:bg-gold-gradient group-hover:text-charcoal transition-colors duration-300">
                                        <Icon size={26} />
                                    </span>
                                    <h3 className="text-2xl text-charcoal">{title}</h3>
                                    <span className="mt-3 text-gray-600 leading-relaxed flex-grow">{description}</span>
                                    <span className="mt-5 inline-flex items-center gap-2 font-semibold text-gold-dark">
                                        Learn more
                                        <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" aria-hidden="true" />
                                    </span>
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="mt-6 lg:mt-8">
                    <Link href="/k2-academy" className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-6 overflow-hidden rounded-2xl bg-[#1a1816] px-7 py-9 sm:px-10 lg:px-12">
                        <span className="absolute inset-3 opacity-20 pointer-events-none">
                            <Image src="/images/k2-academy-watermark.webp" alt="" fill className="object-contain sm:object-[70%_center] group-hover:scale-105 transition-transform duration-1000" />
                        </span>
                        <div className="relative">
                            <h3 className="text-3xl text-white"><span className="font-brand">K² Academy</span></h3>
                            <span className="mt-3 block max-w-xl text-gray-200 text-lg leading-relaxed">Cosmetology and beautician courses in Madurai, for the next generation of skin and beauty experts.</span>
                        </div>
                        <span className="relative shrink-0 inline-flex items-center gap-2 font-semibold text-gold-light">
                            Visit the academy
                            <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" aria-hidden="true" />
                        </span>
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}
