'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceSidebar from '../components/ServiceSidebar';
import AppointmentForm from '../components/AppointmentForm';

const treatments = [
    {
        id: 1,
        title: "HydraFacial",
        description: "The ultimate skin detox for deep cleansing and a red-carpet glow. Exfoliates, extracts, and hydrates simultaneously.",
        image: "/images/hydrafacial.webp"
    },
    {
        id: 2,
        title: "Whitening Treatment",
        description: "Advanced brightening for a radiant, even-toned complexion. Targets dark spots and restores luminosity.",
        image: "/images/whitening-treatment.jpg"
    },
    {
        id: 3,
        title: "Neck Black Treatment",
        description: "Specialized care to treat hyperpigmentation and darkening of the neck area, evening out skin tone.",
        image: "/images/neck-black-treatment.avif"
    },
    {
        id: 4,
        title: "Anti-Ageing Treatment",
        description: "Collagen-boosting therapies to reduce fine lines and restore youthful elasticity for ageless skin.",
        image: "/images/Anti_Aging_Treatment.jpg"
    },
    {
        id: 5,
        title: "Detan Treatment",
        description: "Effective removal of sun damage and tan to reveal your natural skin tone. Brightens and refreshes tired skin.",
        image: "/images/Detan_Treatment.jpeg"
    },
    {
        id: 6,
        title: "Pimple Treatment",
        description: "Medical-grade acne solutions focusing on root causes and scar prevention for clear, healthy skin.",
        image: "/images/Pimple_Treatment.jpg"
    },
    {
        id: 7,
        title: "Advance Clean Up",
        description: "Deep pore purification and skin conditioning for a refreshed look. Removes impurities and unclogs pores.",
        image: "/images/Advance_Clean_Up.avif"
    },
    {
        id: 8,
        title: "Peel Off Mask Treatment",
        description: "Professional exfoliating masks for instant smoothness and clarity. Removes dead skin cells specifically.",
        image: "/images/Peel_Off_Mask_Treatment.jpg"
    },
    {
        id: 9,
        title: "Gold Glow Treatment",
        description: "A luxurious facial using gold-infused ingredients for maximum radiance and anti-inflammatory benefits.",
        image: "/images/Gold_Glow_Treatment.webp"
    },
    {
        id: 10,
        title: "Carbon Laser Treatment",
        description: "The 'Hollywood Peel' for pore tightening and skin rejuvenation. Instantly smoother and brighter skin.",
        image: "/images/Carbon_Laser_Treatment.jpg"
    }
];

export default function SkinCarePage() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-28">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/skin-care-banner.png"
                        alt="Skin Care Background"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/60 backdrop-blur-[1px]"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="block text-gold-gradient text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-4 drop-shadow-md">
                            Expert Dermatological Care
                        </span>
                        <h1 className="text-4xl md:text-7xl font-serif italic font-medium mb-6 leading-tight drop-shadow-lg">
                            Advanced Skin Care <br /> Treatments
                        </h1>
                        <p className="text-lg md:text-2xl font-light text-white/95 max-w-2xl mx-auto font-serif italic drop-shadow-md leading-relaxed">
                            Expert-led solutions tailored to your unique skin story in Madurai.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Treatment Grid */}
            <section className="py-24 px-6">
                <div className="container mx-auto flex flex-col lg:flex-row gap-12">
                    {/* Main Grid */}
                    <div className="w-full lg:w-3/4">
                        <div className="grid md:grid-cols-2 gap-8">
                            {treatments.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white rounded-xl overflow-hidden border border-gold-primary/20 hover:border-gold-primary hover:shadow-2xl hover:shadow-gold-light/20 transition-all duration-500 group flex flex-col h-full"
                                >
                                    <div className="relative h-64 overflow-hidden">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </div>
                                    <div className="p-8 flex flex-col flex-grow">
                                        <h3 className="text-2xl font-serif text-charcoal mb-4 group-hover:text-gold-dark transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600 font-light leading-relaxed mb-6 flex-grow">
                                            {item.description}
                                        </p>
                                        <Link href="#appointment" className="inline-flex items-center gap-2 text-gold-dark font-bold uppercase tracking-widest text-sm group-hover:gap-3 transition-all">
                                            Book Consultation <span>→</span>
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="w-full lg:w-1/4">
                        <ServiceSidebar currentPath="/skin-care" />
                    </div>
                </div>
            </section>

            {/* Appointment Form Section */}
            <section id="appointment" className="py-24 bg-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gold-light/5 rounded-l-full blur-3xl"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-2xl mx-auto">
                        <AppointmentForm />
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
