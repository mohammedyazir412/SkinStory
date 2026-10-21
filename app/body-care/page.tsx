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
        title: "Pedicure Treatment",
        description: "A classic revitalizing soak and grooming session for tired feet. Includes shaping, cuticle care, and a relaxing massage.",
        image: "/images/Pedicure_Treatment.webp"
    },
    {
        id: 2,
        title: "Paraffin Pedicure Treatment",
        description: "Deeply hydrating wax therapy to soften skin and soothe joint pain. Perfect for healing cracked heels and dry feet.",
        image: "/images/Paraffin_Pedicure_Treatment.jpg"
    },
    {
        id: 3,
        title: "Instant Detan Pedicure",
        description: "Specialized exfoliation to remove sun tan and restore natural skin tone to the feet. Reveals brighter, softer skin instantly.",
        image: "/images/Instant_Detan_Pedicure.webp"
    },
    {
        id: 4,
        title: "Heel Peel Pedicure Spa",
        description: "Professional-grade treatment to remove calluses and cracked skin for smooth, baby-soft heels. An intensive repair therapy.",
        image: "/images/Heel_and_peel.png"
    },
    {
        id: 5,
        title: "Spa Manicure Treatment",
        description: "A relaxing hand ritual involving shaping, massage, and premium polish. Nourishes hands and nails for a refined look.",
        image: "/images/Spa_Manicure_Treatment.jpg"
    },
    {
        id: 6,
        title: "Paraffin Manicure Treatment",
        description: "Intensive moisture therapy using warm paraffin wax for silky-smooth hands. Ideal for dry skin and arthritis relief.",
        image: "/images/Paraffin_Manicure_Treatment.avif"
    },
    {
        id: 7,
        title: "Anti Tan Manicure Treatment",
        description: "Targeted brightening treatment to remove hyperpigmentation and tanning from the hands. Uneven skin tone is corrected.",
        image: "/images/Anti_Tan_Manicure_Treatment.jpg"
    },
    {
        id: 8,
        title: "Advance Manicure Treatment",
        description: "A comprehensive clinical hand treatment focusing on nail health and anti-aging skin care. Restores youthful appearance.",
        image: "/images/Advance_Manicure_Treatment.jpeg"
    }
];

export default function BodyCarePage() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-28">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/body-care-banner.png"
                        alt="Body Care Background"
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
                            Exquisite Body & Hand Care
                        </span>
                        <h1 className="text-4xl md:text-7xl font-serif italic font-medium mb-6 leading-tight drop-shadow-lg">
                            Rejuvenation for <br /> Body & Soul
                        </h1>
                        <p className="text-lg md:text-2xl font-light text-white/95 max-w-2xl mx-auto font-serif italic drop-shadow-md leading-relaxed">
                            Indulge in our specialized manicure and pedicure treatments designed for elegance.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Treatment Grid */}
            <section className="py-24 px-6">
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
                        <ServiceSidebar currentPath="/body-care" />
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
