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
        title: "Laser Whitening Treatment",
        description: "Targeted laser therapy to reduce melanin and brighten the overall skin tone. Safe and effective for all skin types.",
        image: "/images/Laser_Whitening_Treatment.webp",
        isAdvanced: false
    },
    {
        id: 2,
        title: "Advance Laser Whitening",
        description: "A powerful combination of laser technology and specialized peels for maximum brightening results. Unveils a luminous complexion.",
        image: "/images/Advance_Laser_Whitening.png",
        isAdvanced: true
    },
    {
        id: 3,
        title: "Laser Pigmentation Treatment",
        description: "Precision laser care to remove sun spots, freckles, and uneven skin patches. Restores clarity and evenness to the skin.",
        image: "/images/Laser_Pigmentation_Treatment.jpg",
        isAdvanced: false
    },
    {
        id: 4,
        title: "Advance Laser Pigmentation",
        description: "Our most intensive therapy for deep-rooted pigmentation and melasma. Targets stubborn discoloration for lasting results.",
        image: "/images/Advance_Laser_Pigmentation.jpg",
        isAdvanced: true
    },
    {
        id: 5,
        title: "Laser Anti Ageing Treatment",
        description: "Non-invasive laser sessions to stimulate collagen and smooth fine lines. Rejuvenates skin texture and reduces signs of aging.",
        image: "/images/Laser_Anti_Ageing_Treatment.jpg",
        isAdvanced: false
    },
    {
        id: 6,
        title: "Advance Anti Ageing Treatment",
        description: "A comprehensive 'Age-Reverse' protocol combining laser resurfacing with skin-tightening boosters. Total transformation.",
        image: "/images/Advance_Anti_Ageing.jpg",
        isAdvanced: true
    }
];

export default function LaserCarePage() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-28">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/laser-care-banner.png"
                        alt="Laser Treatment Background"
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
                            Medical Grade Aesthetics
                        </span>
                        <h1 className="text-4xl md:text-7xl font-serif italic font-medium mb-6 leading-tight drop-shadow-lg">
                            Precision Laser & <br /> Advanced Peeling
                        </h1>
                        <p className="text-lg md:text-2xl font-light text-white/95 max-w-2xl mx-auto font-serif italic drop-shadow-md leading-relaxed">
                            Experience the next generation of skin transformation with our medical-grade laser technologies.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Treatment Grid */}
            <section className="py-24 px-6 relative">
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-charcoal/5 to-transparent -z-10"></div>
                <div className="container mx-auto flex flex-col lg:flex-row gap-12">
                    <div className="w-full lg:w-3/4">
                        <div className="grid md:grid-cols-2 gap-8">
                            {treatments.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white rounded-xl overflow-hidden border border-gold-primary/20 hover:border-gold-primary hover:shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-all duration-500 group flex flex-col h-full relative"
                                >
                                    <div className="relative h-64 overflow-hidden">
                                        {item.isAdvanced && (
                                            <div className="absolute top-4 right-4 z-10 bg-gold-gradient text-charcoal text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                                                Premium
                                            </div>
                                        )}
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
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] uppercase tracking-wider text-gold-dark font-semibold border border-gold-primary/30 px-2 py-1 rounded">
                                                Consultation Required
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <div className="w-full lg:w-1/4">
                        <ServiceSidebar currentPath="/laser-treatment" />
                    </div>
                </div>
            </section>

            {/* Safety & Expertise Section */}
            <section className="py-16 bg-white border-t border-gold-primary/10">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-3xl mx-auto">
                        <span className="text-gold-primary text-4xl mb-4 block">✦</span>
                        <h2 className="text-3xl font-serif text-charcoal mb-4">Safety First, Always</h2>
                        <p className="text-gray-600 font-light leading-relaxed mb-8">
                            Your safety is our priority. All laser and peeling treatments are performed by certified dermatologists and experienced technicians under strict medical protocols, ensuring effective results with maximum comfort.
                        </p>
                    </div>
                </div>
            </section>

            {/* Academy Banner */}
            <section className="py-20 bg-charcoal text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <Image src="/images/clinic-interior.png" alt="Academy Background" fill className="object-cover" />
                </div>
                <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="md:w-2/3">
                        <h2 className="text-3xl md:text-4xl font-serif italic mb-4 text-gold-gradient">Master the Art of Aesthetics</h2>
                        <p className="text-gray-300 font-light text-lg">
                            Fascinated by these advanced techniques? Join the <strong>Skin Story Academy</strong> and train with industry experts to become a certified aesthetic professional.
                        </p>
                    </div>
                    <div className="md:w-1/3 flex justify-center md:justify-end">
                        <Link href="#academy" className="px-8 py-3 border border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-charcoal transition-all uppercase tracking-widest text-sm font-bold">
                            Visit Academy
                        </Link>
                    </div>
                </div>
            </section>

            {/* Appointment Form Section */}
            <section id="appointment" className="py-24 bg-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1/3 h-full bg-gold-light/5 rounded-r-full blur-3xl"></div>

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
