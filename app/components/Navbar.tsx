'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold-primary bg-white">
                        <Image src="/images/logo.png" alt="Skin Story Logo" fill className="object-contain p-1" />
                    </div>
                    <div className="hidden md:block">
                        {/* <h1 className="text-3xl font-brand text-charcoal tracking-wide">Skin Story</h1>  */}
                        <p className="font-brand text-2xl text-gold tracking-wide">Skin Story</p>
                        <p className="text-[10px] tracking-[0.2em] uppercase text-gold-dark font-medium">- AESTHETIC CLINIC -</p>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/#services" className="text-charcoal hover:text-gold-dark transition-colors font-medium text-sm tracking-wide">SERVICES</Link>
                    <Link href="/#about" className="text-charcoal hover:text-gold-dark transition-colors font-medium text-sm tracking-wide">ABOUT</Link>
                    <Link href="/academy" className="text-charcoal hover:text-gold-dark transition-colors font-medium text-sm tracking-wide">ACADEMY</Link>
                    <Link href="/contact" className="text-charcoal hover:text-gold-dark transition-colors font-medium text-sm tracking-wide">CONTACT US</Link>
                    <a href="tel:+917418623366" className="bg-gold-gradient text-charcoal px-6 py-2.5 rounded-full font-semibold text-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                        Book Consultation
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-charcoal" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-cream border-t border-gold-light overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-6 items-center">
                            <Link href="/#services" className="text-charcoal font-medium tracking-wide" onClick={() => setIsOpen(false)}>SERVICES</Link>
                            <Link href="/#about" className="text-charcoal font-medium tracking-wide" onClick={() => setIsOpen(false)}>ABOUT</Link>
                            <Link href="/academy" className="text-charcoal font-medium tracking-wide" onClick={() => setIsOpen(false)}>ACADEMY</Link>
                            <Link href="/contact" className="text-charcoal font-medium tracking-wide" onClick={() => setIsOpen(false)}>CONTACT US</Link>
                            <a href="tel:+917418623366" className="bg-gold-gradient text-charcoal px-8 py-3 rounded-full w-full font-bold text-center">
                                Book Consultation
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
