'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { site } from '../lib/site';

// Only downloaded when someone opens it
const ServicePopup = dynamic(() => import('./ServicePopup'), { ssr: false });

const rotatingWords = ['Your Story,', 'Your Glow,', 'Your Confidence,', 'Your Beauty,'];

export default function Hero() {
    const [popup, setPopup] = useState({ loaded: false, open: false });
    const [wordIndex, setWordIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => setWordIndex((prev) => (prev + 1) % rotatingWords.length), 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative lg:min-h-[92vh] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-cream">
            <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] bg-gold-light/40 rounded-full blur-3xl" />

            <div className="container mx-auto px-5 sm:px-6 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center relative z-10">
                <div>
                    <p className="hero-in inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gold-primary/30 shadow-sm text-sm text-charcoal font-medium">
                        <span className="w-2 h-2 rounded-full bg-gold-primary" />
                        Skin, Hair &amp; Laser Clinic in Madurai
                    </p>

                    <h1 className="mt-6 text-[2.75rem] sm:text-6xl xl:text-7xl text-charcoal leading-[1.12]">
                        <span className="hero-in block" style={{ animationDelay: '0.1s' }}>Skin Story,</span>
                        <span className="hero-in block h-[1.3em] overflow-hidden whitespace-nowrap" style={{ animationDelay: '0.2s' }}>
                            <span key={wordIndex} className="word-in inline-block text-gold-gradient-deep italic pr-3 leading-[1.3]">
                                {rotatingWords[wordIndex]}
                            </span>
                        </span>
                        <span className="hero-in block" style={{ animationDelay: '0.3s' }}>of Beauty Retold.</span>
                    </h1>

                    <p className="hero-in mt-6 text-gray-600 text-lg max-w-lg leading-relaxed" style={{ animationDelay: '0.4s' }}>
                        Care for pimples, pigmentation, sun tan, hair fall and more, planned around you at our clinic in Anna Nagar.
                    </p>

                    <div className="hero-in mt-8 flex flex-col sm:flex-row gap-4" style={{ animationDelay: '0.5s' }}>
                        <a href={site.phoneHref} className="sheen bg-gold-gradient text-charcoal px-8 py-4 rounded-full font-bold shadow-lg shadow-gold-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all text-center">
                            Book Consultation
                        </a>
                        <button
                            type="button"
                            onClick={() => setPopup({ loaded: true, open: true })}
                            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-charcoal border border-charcoal/25 hover:border-charcoal hover:bg-white transition-all cursor-pointer"
                        >
                            View Treatments
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                {/* Not faded in: this is the largest item on screen, so it should show straight away */}
                <div className="relative w-full max-w-md mx-auto lg:mr-0 aspect-[4/5] lg:aspect-auto lg:h-[min(620px,72vh)]">
                    <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[10rem] rounded-b-[2.5rem] border border-gold-primary/50" />
                    <div className="relative h-full w-full rounded-t-[10rem] rounded-b-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                        <Image
                            src="/images/clinic-reception.webp"
                            alt="Reception at Skin Story Aesthetic Clinic in Madurai"
                            fill
                            preload
                            fetchPriority="high"
                            className="object-cover slow-zoom"
                        />
                    </div>
                    <div className="float absolute bottom-10 -left-2 sm:-left-10 bg-white px-5 py-4 rounded-2xl shadow-xl z-10">
                        <p className="font-serif font-bold text-2xl text-charcoal leading-none">03+ Years</p>
                        <p className="mt-1.5 text-sm text-gray-600">Of Clinical Excellence</p>
                    </div>
                </div>
            </div>

            {popup.loaded && <ServicePopup isOpen={popup.open} onClose={() => setPopup({ loaded: true, open: false })} />}
        </section>
    );
}
