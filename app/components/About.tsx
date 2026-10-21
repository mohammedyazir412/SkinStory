"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const TypewriterText = ({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) => {
    const ref = useRef<HTMLHeadingElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.03, // Faster typing
                delayChildren: delay,
            },
        },
    };

    const child = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
        },
    };

    return (
        <motion.h2
            ref={ref}
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={className}
            aria-label={text}
        >
            {text.split("").map((char, index) => (
                <motion.span key={index} variants={child}>
                    {char}
                </motion.span>
            ))}
        </motion.h2>
    );
};

const FadeInText = ({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay, ease: "circOut" }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export default function About() {
    return (
        <section id="about" className="py-24 bg-cream overflow-hidden relative">
            {/* Decorative Pattern */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gold-light/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-50/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    {/* Image Side */}
                    <div className="w-full lg:w-1/2 relative sticky top-24">
                        <div className="relative w-full aspect-[3/4] max-w-md mx-auto">
                            <div className="absolute inset-0 bg-gold-gradient opacity-20 transform rotate-3 rounded-2xl"></div>
                            <div className="relative h-full w-full bg-white rounded-2xl overflow-hidden shadow-xl border border-white">
                                <Image
                                    src="/images/clinic-interior.png"
                                    alt="Skin Story Aesthetic Clinic Interior"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            <div className="absolute -bottom-6 -right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg max-w-xs hidden md:block border-l-4 border-gold-primary">
                                <p className="font-serif italic text-charcoal text-lg leading-relaxed">
                                    "We believe every person’s skin has a story, and our mission is to help you write a beautiful one."
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Text Side */}
                    <div className="w-full lg:w-1/2 space-y-8">
                        <FadeInText>
                            <span className="text-gold-dark text-xs font-bold tracking-widest uppercase flex items-center gap-2">
                                <span className="w-8 h-px bg-gold-dark"></span> Welcome to Skin Story
                            </span>
                        </FadeInText>

                        <div>
                            <TypewriterText
                                text="Where Your Beauty Journey Begins"
                                className="text-4xl lg:text-5xl font-serif text-charcoal mb-4 leading-tight"
                            />
                            <FadeInText delay={0.2}>
                                <h3 className="text-xl text-gold-dark font-medium italic">
                                    Step into a world where science meets beauty.
                                </h3>
                            </FadeInText>
                        </div>

                        <div className="space-y-6 text-gray-600 leading-relaxed text-lg font-light">
                            <FadeInText delay={0.3}>
                                <p>
                                    At <span className="font-semibold text-charcoal">Skin Story Aesthetic Clinic</span>, we are dedicated to enhancing your natural glow through advanced skincare, aesthetic treatments, and personalized care—designed to bring out the best version of you.
                                </p>
                            </FadeInText>

                            <FadeInText delay={0.4}>
                                <p>
                                    As a certified and trusted Aesthetic Clinic, Skin Story specializes in delivering <span className="text-gold-dark">safe, result-driven treatments</span> backed by modern technology and highly qualified professionals.
                                </p>
                            </FadeInText>

                            <FadeInText delay={0.5}>
                                <p>
                                    Our clinic offers a comprehensive range of services including <span className="italic">advanced facials, HydraFacial, acne & scar treatments, pigmentation correction, anti-aging solutions, skin rejuvenation therapies, laser treatments, lip treatments, hair restoration procedures, tattoo removal, and body contouring</span>—all performed in a clean, comfortable, and luxurious environment.
                                </p>
                            </FadeInText>

                            <FadeInText delay={0.6}>
                                <p>
                                    Every treatment at Skin Story is designed not only to improve appearance but also to support long-term skin health. Our procedures help boost collagen, even out skin tone, refine texture, reduce fine lines, and enhance overall skin vitality—giving you a healthy, youthful, and confident look.
                                </p>
                            </FadeInText>

                            <FadeInText delay={0.7}>
                                <p>
                                    Our team of trained dermatology professionals and aesthetic specialists ensures that each service is tailored to your skin type, concerns, and goals, creating a personalized treatment journey for you.
                                </p>
                            </FadeInText>

                            <FadeInText delay={0.8} className="bg-white/50 p-6 rounded-2xl border border-gold-light/20 shadow-sm">
                                <p className="font-serif text-xl text-charcoal italic text-center">
                                    "Walk in stressed, walk out glowing—because your skin deserves nothing but the best."
                                </p>
                                <p className="text-center mt-4 text-xs font-bold uppercase tracking-widest text-gold-dark">
                                    Skin Story — Your story of beauty, retold
                                </p>
                            </FadeInText>
                        </div>

                        <FadeInText delay={0.9} className="pt-4">
                            <Link href="/contact#contact-form" className="inline-block border border-charcoal text-charcoal px-10 py-4 rounded-full hover:bg-gold-gradient hover:border-transparent hover:text-charcoal hover:shadow-lg transition-all duration-300 font-medium tracking-wide text-sm uppercase group cursor-pointer">
                                Book Appointment
                            </Link>
                        </FadeInText>
                    </div>
                </div>
            </div>
        </section>
    );
}
