'use client';

import { motion } from 'framer-motion';
import { FemaleDoctorIcon } from './icons/FemaleDoctorIcon';
import { HairCareIcon } from './icons/HairCareIcon';
import { SkinCareIcon } from './icons/SkinCareIcon';
import { LipCareIcon } from './icons/LipCareIcon';
import { LaserIcon } from './icons/LaserIcon';
import { AcademyIcon } from './icons/AcademyIcon';

const services = [
    {
        id: 'skin',
        title: 'Skin Care Treatment',
        description: 'Advanced treatments for acne, pigmentation, and anti-aging. Reveal your natural radiance with our expert dermatological care.',
        icon: SkinCareIcon,
        href: '/skin-care'
    },
    {
        id: 'hair',
        title: 'Hair Solutions',
        description: 'Restorative therapies for hair loss and scalp health. From PRP to customized maintenance plans for lush hair.',
        icon: HairCareIcon,
        href: '/hair-care'
    },
    {
        id: 'body',
        title: 'Body Treatment',
        description: 'Non-invasive body contouring and fat reduction treatments designed to sculpt and define your silhouette.',
        icon: FemaleDoctorIcon,
        href: '/body-care'
    },
    {
        id: 'lip',
        title: 'Lip Treatment',
        description: 'Enhance your smile with lip fillers, hydration boost, and pigmentation correction for fuller, rosier lips.',
        icon: LipCareIcon,
        href: '/lip-care'
    },
    {
        id: 'laser',
        title: 'Laser & Peeling Treatment',
        description: 'Pain-free laser hair reduction and precision skin resurfacing using world-class FDA-approved technology.',
        icon: LaserIcon,
        href: '/laser-treatment'
    },
    {
        id: 'academy',
        title: 'Skin Story Academy',
        description: 'Comprehensive courses in cosmetology and aesthetics. Empowering the next generation of skin experts.',
        icon: AcademyIcon,
        highlight: true,
        href: '/academy'
    }
];

export default function ServiceGrid() {
    return (
        <section id="services" className="py-24 bg-white relative">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-dark/20 to-transparent"></div>

            <div className="container mx-auto px-6">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <span className="text-gold-dark text-xs font-bold tracking-widest uppercase mb-3 block">Our Expertise</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">Curated Aesthetic Services</h2>
                    <p className="text-gray-600 font-light">Combining medical expertise with artistic precision to deliver results that look and feel natural.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`
                        relative bg-cream p-8 rounded-2xl transition-all duration-300 border
                        ${service.highlight ? 'border-gold-primary/30 bg-gold-light/10' : 'border-gold-primary/30 hover:border-gold-primary'}
                        hover:shadow-2xl hover:shadow-gold-light/20 group
                    `}
                        >
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:bg-gold-gradient transition-all duration-300">
                                <service.icon size={26} className="text-gold-primary group-hover:text-charcoal" />
                            </div>

                            <h3 className="text-xl font-serif text-charcoal mb-4 group-hover:text-gold-dark transition-colors">{service.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">{service.description}</p>

                            <a href={service.href} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-charcoal hover:text-gold-primary transition-colors">
                                Learn More <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
