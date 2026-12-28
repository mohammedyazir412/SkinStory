import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const treatmentGroups = [
    { title: "Skin Care", items: "Pimples, tan removal, dark neck, HydraFacial, anti-ageing", href: "/skin-care", image: "/images/skin-care-tile.webp" },
    { title: "Laser", items: "Pigmentation, dark spots, uneven tone, fine lines", href: "/laser-treatment", image: "/images/laser-care-tile.webp" },
    { title: "Hair Care", items: "Hair fall, dandruff, hair spa, keratin, smoothening", href: "/hair-care", image: "/images/hair-care-tile.webp" },
    { title: "Peeling", items: "Mandelic, salicylic, glycolic, pigment and lip peels", href: "/peeling", image: "/images/peeling-tile.webp" },
];

export default function About() {
    return (
        <section id="about" className="py-20 lg:py-28 bg-cream overflow-hidden relative">
            {/* Decorative Pattern */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gold-light/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-50/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>

            <div className="container mx-auto px-5 sm:px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
                    {/* Image Side */}
                    <Reveal from="left" className="w-full lg:w-5/12">
                        <div className="relative w-full aspect-[3/4] max-w-md mx-auto">
                            <div className="absolute inset-0 bg-gold-gradient opacity-20 transform rotate-3 rounded-2xl"></div>
                            <div className="relative h-full w-full bg-white rounded-2xl overflow-hidden shadow-xl border border-white">
                                <Image
                                    src="/images/clinic-consultation-room.webp"
                                    alt="Consultation room at Skin Story Aesthetic Clinic"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </Reveal>

                    {/* Text Side */}
                    <div className="w-full lg:w-7/12 space-y-6">

                        <div>
                            <Reveal>
                                <h2 className="text-4xl lg:text-5xl text-charcoal mb-3 leading-tight">Where Your Beauty Journey Begins</h2>
                            </Reveal>
                            <Reveal delay={0.00}>
                                <p className="font-serif text-xl lg:text-2xl text-gold-dark italic">
                                    Step into a world where science meets beauty.
                                </p>
                            </Reveal>
                        </div>

                        <Reveal delay={0.05} className="text-gray-600 leading-relaxed text-base lg:text-lg ">
                            <p>
                                At <span className="font-semibold text-charcoal">Skin Story Aesthetic Clinic</span> in Anna Nagar, Madurai, we help you look after your skin, hair, lips, hands and feet. Every visit starts with your concern, and the care is planned around you.
                            </p>
                        </Reveal>

                        <Reveal delay={0.10}>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" aria-label="Our treatments">
                                {treatmentGroups.map(({ title, items, href, image }) => (
                                    <li key={title}>
                                        <Link href={href} className="group relative block h-32 overflow-hidden rounded-xl bg-charcoal shadow-md">
                                            <Image
                                                src={image}
                                                alt=""
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                                            />
                                            <span className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/75"></span>
                                            <span className="relative flex h-full flex-col justify-between p-4">
                                                <span className="flex items-center justify-between font-semibold text-white">
                                                    {title}
                                                    <ArrowRight size={18} className="shrink-0 text-gold-light group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                                                </span>
                                                <span className="block text-sm leading-snug text-white/90">{items}</span>
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>

                        <Reveal delay={0.15}>
                            <p className="font-serif text-lg text-charcoal italic border-l-4 border-gold-primary pl-5">
                                &ldquo;Walk in stressed, walk out glowing—because your skin deserves nothing but the best.&rdquo;
                            </p>
                        </Reveal>

                        <Reveal delay={0.20} className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-4">
                            <Link href="/contact#contact-form" className="inline-block border border-charcoal text-charcoal px-10 py-4 rounded-full hover:bg-gold-gradient hover:border-transparent hover:text-charcoal hover:shadow-lg transition-all duration-300 font-semibold">
                                Book Appointment
                            </Link>
                            <Link href="/about" className="py-2 text-gold-dark font-medium underline underline-offset-4 hover:text-charcoal transition-colors">
                                More about us
                            </Link>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
