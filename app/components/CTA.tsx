'use client';

import { motion } from 'framer-motion';

export default function CTA() {
    return (
        <section className="py-24 bg-[#1a1816] relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-primary/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto space-y-8"
                >
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-tight">
                        Ready to Rewrite <br />
                        <span className="text-gold-gradient italic">Your Skin Story?</span>
                    </h2>
                    <p className="text-gray-300 text-lg md:text-xl font-light max-w-xl mx-auto">
                        Your beauty transformation starts with one simple appointment <br /> book now.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-6 pt-10">
                        <a href="tel:+917418623366" className="bg-gold-gradient text-charcoal px-12 py-5 rounded-full font-bold text-lg tracking-wide hover:scale-105 hover:shadow-[0_0_40px_rgba(191,149,63,0.3)] transition-all duration-300 block">
                            Book Consultation
                        </a>
                        <a
                            href="https://wa.me/917418623366?text=Welcome%20to%20SKIN%20STORY%20AESTHETICS%20CLINIC..%0A%0AWalk%20in%20stressed%2C%20walk%20out%20glowing%E2%80%94because%20your%20skin%20deserves%20nothing%20but%20the%20best.%22%0A%0ASkin%20Story%20%E2%80%94%20Your%20story%20of%20beauty%2C%20retold%0A%0AHave%20questions%20about%20our%20services%3F%20We%E2%80%99re%20just%20a%20call%20or%20message%20away."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-gold-primary/40 text-gold-light px-12 py-5 rounded-full font-medium hover:bg-white/5 transition-all tracking-wide block"
                        >
                            Enquire on WhatsApp
                        </a>
                    </div>

                    <div className="pt-12 flex justify-center items-center gap-8 opacity-50">
                        <div className="h-px w-24 bg-gradient-to-r from-transparent to-gray-500"></div>
                        <p className="text-xs text-gray-400 uppercase tracking-widest">Madurai • Tamil Nadu</p>
                        <div className="h-px w-24 bg-gradient-to-l from-transparent to-gray-500"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
