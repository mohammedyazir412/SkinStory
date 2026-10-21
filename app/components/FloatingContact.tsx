'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, X, MessageCircle } from 'lucide-react';

export default function FloatingContact() {
    const [isVisible, setIsVisible] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
                setIsOpen(false); // Close menu when returning to top
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const menuVariants = {
        hidden: { opacity: 0, y: 20, scale: 0.8 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                delay: i * 0.1,
                duration: 0.3
            }
        }),
        exit: { opacity: 0, y: 20, scale: 0.8 }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
                    {/* Menu Items */}
                    <AnimatePresence>
                        {isOpen && (
                            <div className="flex flex-col gap-3 mb-2">
                                {/* Gmail */}
                                <motion.a
                                    href="mailto:contact@skinstory.com"
                                    custom={2}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    variants={menuVariants}
                                    className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform group"
                                    aria-label="Email Us"
                                >
                                    <Mail className="text-red-500" size={20} />
                                    <span className="absolute right-14 bg-charcoal text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        Email Us
                                    </span>
                                </motion.a>

                                {/* Phone */}
                                <motion.a
                                    href="tel:+917418623366"
                                    custom={1}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    variants={menuVariants}
                                    className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform group"
                                    aria-label="Call Us"
                                >
                                    <Phone className="text-green-600" size={20} />
                                    <span className="absolute right-14 bg-charcoal text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        Call Us
                                    </span>
                                </motion.a>

                                {/* WhatsApp */}
                                <motion.a
                                    href="https://wa.me/917418623366?text=Welcome%20to%20SKIN%20STORY%20AESTHETICS%20CLINIC..%0A%0AWalk%20in%20stressed%2C%20walk%20out%20glowing%E2%80%94because%20your%20skin%20deserves%20nothing%20but%20the%20best.%22%0A%0ASkin%20Story%20%E2%80%94%20Your%20story%20of%20beauty%2C%20retold%0A%0AHave%20questions%20about%20our%20services%3F%20We%E2%80%99re%20just%20a%20call%20or%20message%20away."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    custom={0}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    variants={menuVariants}
                                    className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform group"
                                    aria-label="WhatsApp"
                                >
                                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#25D366]">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                    <span className="absolute right-14 bg-charcoal text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                        Chat on WhatsApp
                                    </span>
                                </motion.a>
                            </div>
                        )}
                    </AnimatePresence>

                    {/* Main Toggle Button */}
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={toggleMenu}
                        className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-colors duration-300 z-50 ${isOpen ? 'bg-charcoal' : 'bg-gold-gradient'}`}
                        aria-label="Contact Menu"
                    >
                        <motion.div
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            {isOpen ? (
                                <X className="text-white" size={24} />
                            ) : (
                                <MessageCircle className="text-charcoal" size={24} />
                            )}
                        </motion.div>
                    </motion.button>
                </div>
            )}
        </AnimatePresence>
    );
}
