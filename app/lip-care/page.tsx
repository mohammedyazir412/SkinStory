'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingContact from '../components/FloatingContact';
import ServiceSidebar from '../components/ServiceSidebar';
import AppointmentForm from '../components/AppointmentForm';

const treatments = [
    {
        id: 1,
        title: "Lip Pigmentation Treatment",
        description: "A targeted clinical procedure to reduce dark spots and uneven patches on the lips caused by environmental factors. Restores even tone.",
        image: "/images/Lip_Pigmentation_Treatment.jpg"
    },
    {
        id: 2,
        title: "Lip Lightening Treatment",
        description: "Advanced therapy designed to gently lighten dark lips and restore a natural, healthy pink tint. Safe and effective solutions.",
        image: "/images/Lip_Lightening_Treatment.webp"
    },
    {
        id: 3,
        title: "Lip Hydration Treatment",
        description: "Deeply nourishing treatment using hyaluronic-based solutions to eliminate dryness and give lips a plump, smooth appearance.",
        image: "/images/Lip_Hydration_Treatment.jpg"
    }
];

export default function LipCarePage() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-28">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/lip-care-banner.png"
                        alt="Lip Care Background"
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
                            Expert Aesthetic Care
                        </span>
                        <h1 className="text-4xl md:text-7xl font-serif italic font-medium mb-6 leading-tight drop-shadow-lg">
                            Advanced Lip Care <br /> Treatments
                        </h1>
                        <p className="text-lg md:text-2xl font-light text-white/95 max-w-2xl mx-auto font-serif italic drop-shadow-md leading-relaxed">
                            Restore natural color and moisture to your lips with our specialized aesthetic solutions.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Treatment Grid */}
            <section className="py-24 px-6 relative">
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-charcoal/5 to-transparent -z-10"></div>
                <div className="container mx-auto flex flex-col lg:flex-row gap-12">
                    <div className="w-full lg:w-3/4">
                        <div className="grid md:grid-cols-2 gap-8 justify-center">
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
                                        <p className="text-gray-600 font-light leading-relaxed mb-6 flex-grow font-sans">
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
                    <div className="w-full lg:w-1/4">
                        <ServiceSidebar currentPath="/lip-care" />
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

            <FloatingContact />
            <Footer />
        </main>
    );
}
