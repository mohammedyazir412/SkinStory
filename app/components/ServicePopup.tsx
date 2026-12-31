'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Layers } from 'lucide-react';
import Link from 'next/link';
import { FemaleDoctorIcon } from './icons/FemaleDoctorIcon';
import { HairCareIcon } from './icons/HairCareIcon';
import { SkinCareIcon } from './icons/SkinCareIcon';
import { LipCareIcon } from './icons/LipCareIcon';
import { LaserIcon } from './icons/LaserIcon';
import { AcademyIcon } from './icons/AcademyIcon';

const services = [
    {
        id: 'skin',
        title: 'Skin Care',
        icon: SkinCareIcon,
        href: '/skin-care',
        description: 'Glow & Rejuvenation'
    },
    {
        id: 'hair',
        title: 'Hair Solutions',
        icon: HairCareIcon,
        href: '/hair-care',
        description: 'Hair Fall, Spa & Keratin'
    },
    {
        id: 'body',
        title: 'Body Treatment',
        icon: FemaleDoctorIcon,
        href: '/body-care',
        description: 'Manicure & Pedicure'
    },
    {
        id: 'lip',
        title: 'Lip Treatment',
        icon: LipCareIcon,
        href: '/lip-care',
        description: 'Lightening & Hydration'
    },
    {
        id: 'laser',
        title: 'Laser Treatment',
        icon: LaserIcon,
        href: '/laser-treatment',
        description: 'Smooth & Clear'
    },
    {
        id: 'peeling',
        title: 'Peeling',
        icon: Layers,
        href: '/peeling',
        description: 'Smooth & Fresh'
    },
    {
        id: 'academy',
        title: 'K² Academy',
        icon: AcademyIcon,
        href: '/k2-academy',
        description: 'Learn from Experts'
    }
];

interface ServicePopupProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ServicePopup({ isOpen, onClose }: ServicePopupProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-50"
                    />

                    {/* Drawer Panel */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 flex flex-col border-l border-gold-primary/20"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-cream/50">
                            <div>
                                <h3 className="font-serif text-2xl text-charcoal">Treatments</h3>
                                <p className="text-xs text-gold-dark uppercase tracking-widest mt-1">Select a Service</p>
                            </div>
                            <button
                                type="button"
                                aria-label="Close treatments"
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Service List */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-2">
                            {services.map((service, index) => (
                                <Link
                                    key={service.id}
                                    href={service.href}
                                    onClick={onClose}
                                >
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 + 0.2 }}
                                        className="group p-4 rounded-xl hover:bg-gold-light/10 transition-colors border border-transparent hover:border-gold-primary/20 flex items-center gap-4 cursor-pointer"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-gold-dark group-hover:bg-gold-primary group-hover:text-charcoal transition-colors duration-300 shadow-sm">
                                            <service.icon size={20} />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-serif text-charcoal text-lg group-hover:text-gold-dark transition-colors">{service.title}</h4>
                                            <p className="text-sm text-gray-600">{service.description}</p>
                                        </div>
                                        <ChevronRight size={16} className="text-gray-300 group-hover:text-gold-primary group-hover:translate-x-1 transition-all" />
                                    </motion.div>
                                </Link>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="p-6 bg-charcoal text-white mt-auto">
                            <p className="text-sm opacity-80 mb-3 font-light">Not sure what you need?</p>
                            <a href="tel:+917418623366" className="block w-full text-center py-3 rounded-lg border border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-charcoal transition-colors font-bold">
                                Book Consultation
                            </a>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
