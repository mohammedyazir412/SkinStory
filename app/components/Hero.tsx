'use client';

import { motion, AnimatePresence, Variants } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import ServicePopup from './ServicePopup';

export default function Hero() {
    const [isServicePopupOpen, setIsServicePopupOpen] = useState(false);
    const [currentWordIndex, setCurrentWordIndex] = useState(0);

    // Rotating words for the animation
    const rotatingWords = [
        'Your Story,',
        'Your Glow,',
        'Your Confidence,',
        'Your Beauty,'
    ];

    // Rotate words every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [rotatingWords.length]);

    // Animation variants for staggered text reveal
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.5
            }
        }
    };

    const lineVariants: Variants = {
        hidden: {
            opacity: 0,
            y: 40
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.7,
                ease: "easeOut"
            }
        }
    };

    // Rotating word animation variants
    const wordVariants: Variants = {
        enter: {
            y: 50,
            opacity: 0,
            rotateX: -90
        },
        center: {
            y: 0,
            opacity: 1,
            rotateX: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        },
        exit: {
            y: -50,
            opacity: 0,
            rotateX: 90,
            transition: {
                duration: 0.5,
                ease: "easeIn"
            }
        }
    };

    return (
        <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-cream">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white to-transparent opacity-60 z-0" />
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-0" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gold-primary/30 shadow-sm"
                    >
                        <span className="w-2 h-2 rounded-full bg-gold-primary animate-pulse"></span>
                        <span className="text-xs uppercase tracking-widest text-charcoal font-medium">Madurai&apos;s Premier Clinic</span>
                    </motion.div>

                    {/* Animated Headline */}
                    <motion.h1
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-4xl sm:text-5xl lg:text-7xl font-serif text-charcoal leading-[1.1]"
                    >
                        <motion.span
                            variants={lineVariants}
                            className="block"
                        >
                            Skin Story,
                        </motion.span>

                        {/* Rotating Word */}
                        <motion.span
                            variants={lineVariants}
                            className="block h-[1.2em] overflow-hidden relative"
                        >
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={currentWordIndex}
                                    variants={wordVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    className="block text-gold-gradient italic pr-2 absolute inset-0"
                                    style={{ transformOrigin: 'center center' }}
                                >
                                    {rotatingWords[currentWordIndex]}
                                </motion.span>
                            </AnimatePresence>
                        </motion.span>

                        <motion.span
                            variants={lineVariants}
                            className="block"
                        >
                            of Beauty Retold.
                        </motion.span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.8 }}
                        className="text-gray-600 text-base sm:text-lg max-w-md font-light leading-relaxed border-l-2 border-gold-primary pl-6"
                    >
                        Redefine your beauty with advanced aesthetic treatments.
                        We craft personalized journeys for skin, hair, and laser care.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 2.1 }}
                        className="pt-4 flex flex-col sm:flex-row gap-4"
                    >
                        <a href="tel:+917418623366" className="bg-gold-gradient text-charcoal px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold shadow-lg shadow-gold-primary/20 hover:shadow-xl hover:scale-105 transition-all text-center text-sm sm:text-base">
                            Book Consultation
                        </a>
                        <button
                            onClick={() => setIsServicePopupOpen(true)}
                            className="group flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-charcoal hover:bg-white transition-all text-sm sm:text-base"
                        >
                            <span>View Treatments</span>
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </button>
                    </motion.div>
                </motion.div>

                {/* Image Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative h-[400px] sm:h-[500px] lg:h-[600px] w-full flex justify-center lg:justify-end"
                >
                    <div className="relative h-full w-full max-w-md rounded-t-[8rem] sm:rounded-t-[10rem] rounded-b-[2rem] sm:rounded-b-[3rem] overflow-hidden shadow-2xl border-[6px] sm:border-[8px] border-white z-10">
                        <Image
                            src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1000&auto=format&fit=crop"
                            alt="Skin Story Clinic Aesthetics"
                            fill
                            className="object-cover hover:scale-110 transition-transform duration-700"
                        />
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-20 right-0 lg:-right-12 w-48 sm:w-64 h-48 sm:h-64 bg-gold-primary/10 rounded-full blur-3xl -z-10" />
                    <div className="absolute bottom-10 left-0 lg:left-10 w-36 sm:w-48 h-36 sm:h-48 bg-gold-dark/10 rounded-full blur-2xl -z-10" />

                    {/* Experience Badge */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="absolute bottom-8 sm:bottom-12 -left-2 sm:-left-4 lg:left-8 bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-xl z-20 max-w-[160px] sm:max-w-[200px]"
                    >
                        <div className="flex items-center gap-2 sm:gap-3">
                            <div className="bg-gold-light/30 p-1.5 sm:p-2 rounded-full text-xl sm:text-2xl">✨</div>
                            <div>
                                <p className="font-serif font-bold text-base sm:text-lg text-charcoal">03+ Years</p>
                                <p className="text-[8px] sm:text-[10px] text-gray-500 uppercase">Of Clinical Excellence</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

            </div>

            <ServicePopup
                isOpen={isServicePopupOpen}
                onClose={() => setIsServicePopupOpen(false)}
            />
        </section>
    );
}
