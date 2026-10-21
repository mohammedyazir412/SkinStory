'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Construction } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function AcademyPage() {
    return (
        <main className="min-h-screen bg-cream selection:bg-gold-primary/30">
            <Navbar />

            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 min-h-[80vh] flex items-center justify-center overflow-hidden">
                {/* Background Decor */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-primary/10 rounded-full blur-[100px]" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-primary/10 rounded-full blur-[100px]" />
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="mb-8 relative inline-block"
                    >
                        {/* Animated Rings */}
                        {[...Array(3)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute inset-0 border border-gold-primary/30 rounded-full"
                                initial={{ scale: 1, opacity: 0.5 }}
                                animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0, 0] }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    delay: i * 0.5,
                                    ease: "easeInOut"
                                }}
                            />
                        ))}

                        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-xl border border-gold-primary/20 relative z-10 mx-auto">
                            <Construction size={48} className="text-gold-dark" />
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl md:text-7xl font-serif text-charcoal mb-6"
                    >
                        Coming Soon
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-gray-600 text-lg md:text-xl max-w-xl mx-auto mb-12 font-light"
                    >
                        The <span className="text-gold-dark font-medium">Skin Story Academy</span> is currently being built. We are crafting a world-class educational experience just for you.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 bg-charcoal text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gold-dark transition-colors duration-300 shadow-lg hover:shadow-xl group"
                        >
                            <Home size={16} />
                            <span>Return Home</span>
                        </Link>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
