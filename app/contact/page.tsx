'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactForm from '../components/ContactForm';
import FloatingContact from '../components/FloatingContact';
import { ExpertIcon } from '../components/icons/ExpertIcon';
import { SafeIcon } from '../components/icons/SafeIcon';
import { CareIcon } from '../components/icons/CareIcon';

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-24 sm:pt-28 pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-gold-light/20" />
                <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-40 sm:w-72 h-40 sm:h-72 bg-gold-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-5 sm:bottom-10 right-5 sm:right-10 w-48 sm:w-96 h-48 sm:h-96 bg-gold-primary/5 rounded-full blur-3xl" />

                <div className="container mx-auto px-4 sm:px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        <span className="inline-flex items-center gap-2 bg-gold-light/50 text-gold-dark px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-4 sm:mb-6">
                            <Sparkles size={12} className="sm:w-[14px] sm:h-[14px]" />
                            We&apos;re Here For You
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-charcoal mb-4 sm:mb-6 leading-tight">
                            Let&apos;s Start Your
                            <span className="block bg-gold-gradient bg-clip-text text-transparent">Beauty Journey</span>
                        </h1>
                        <p className="text-gray-600 text-sm sm:text-base lg:text-lg font-light leading-relaxed px-2">
                            Have questions about our treatments? Want to schedule a consultation?
                            We&apos;d love to hear from you.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Contact Section */}
            <section id="contact-form" className="py-10 sm:py-16 lg:py-24">
                <div className="container mx-auto px-4 sm:px-6">
                    {/* Mobile: Form First, Desktop: Side by Side */}
                    <div className="flex flex-col-reverse lg:flex-row lg:grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-start">

                        {/* Left Side - Contact Info & Details */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-8 sm:space-y-10 w-full"
                        >
                            {/* Contact Cards */}
                            <div className="space-y-4 sm:space-y-6">
                                <h2 className="text-xl sm:text-2xl font-serif text-charcoal mb-6 sm:mb-8">Get In Touch</h2>

                                {/* Quick Contact Buttons - Mobile Only */}
                                <div className="grid grid-cols-2 gap-3 sm:hidden mb-6">
                                    <a
                                        href="tel:+917418623366"
                                        className="flex items-center justify-center gap-2 bg-gold-gradient text-charcoal font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wide shadow-md"
                                    >
                                        <Phone size={16} />
                                        Call
                                    </a>
                                    <a
                                        href="https://wa.me/917418623366"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 bg-green-500 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wide shadow-md"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                                        WhatsApp
                                    </a>
                                </div>

                                {/* Address Card */}
                                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gold-primary/10 group cursor-pointer">
                                    <div className="flex items-start gap-3 sm:gap-5">
                                        <div className="w-11 h-11 sm:w-14 sm:h-14 bg-white border border-gold-primary/20 rounded-lg sm:rounded-xl flex items-center justify-center text-gold-primary group-hover:bg-gold-gradient group-hover:text-charcoal group-hover:border-transparent transition-all duration-300 flex-shrink-0">
                                            <MapPin size={20} className="sm:w-6 sm:h-6" />
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="font-bold text-charcoal text-base sm:text-lg mb-1 group-hover:text-gold-dark transition-colors">Visit Us</h4>
                                            <p className="text-gray-500 font-light text-sm sm:text-base">80 Feet Road Anna Nagar,<br />Madurai, Tamil Nadu 625020</p>
                                            <a
                                                href="https://maps.google.com/?q=80+Feet+Road+Anna+Nagar+Madurai"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-gold-dark text-xs sm:text-sm font-medium mt-2 sm:mt-3 hover:underline"
                                            >
                                                Get Directions →
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Phone Card */}
                                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gold-primary/10 group cursor-pointer">
                                    <div className="flex items-start gap-3 sm:gap-5">
                                        <div className="w-11 h-11 sm:w-14 sm:h-14 bg-white border border-gold-primary/20 rounded-lg sm:rounded-xl flex items-center justify-center text-gold-primary group-hover:bg-gold-gradient group-hover:text-charcoal group-hover:border-transparent transition-all duration-300 flex-shrink-0">
                                            <Phone size={20} className="sm:w-6 sm:h-6" />
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="font-bold text-charcoal text-base sm:text-lg mb-1 group-hover:text-gold-dark transition-colors">Call Us</h4>
                                            <p className="text-gray-500 font-light text-sm sm:text-base">+91 74186 23366</p>
                                            <a
                                                href="tel:+917418623366"
                                                className="inline-flex items-center gap-2 text-gold-dark text-xs sm:text-sm font-medium mt-2 sm:mt-3 hover:underline"
                                            >
                                                Call Now →
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Email Card */}
                                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gold-primary/10 group cursor-pointer">
                                    <div className="flex items-start gap-3 sm:gap-5">
                                        <div className="w-11 h-11 sm:w-14 sm:h-14 bg-white border border-gold-primary/20 rounded-lg sm:rounded-xl flex items-center justify-center text-gold-primary group-hover:bg-gold-gradient group-hover:text-charcoal group-hover:border-transparent transition-all duration-300 flex-shrink-0">
                                            <Mail size={20} className="sm:w-6 sm:h-6" />
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="font-bold text-charcoal text-base sm:text-lg mb-1 group-hover:text-gold-dark transition-colors">Email Us</h4>
                                            <p className="text-gray-500 font-light text-sm sm:text-base break-all">skinstoryaesthetics@gmail.com</p>
                                            <a
                                                href="mailto:skinstoryaesthetics@gmail.com"
                                                className="inline-flex items-center gap-2 text-gold-dark text-xs sm:text-sm font-medium mt-2 sm:mt-3 hover:underline"
                                            >
                                                Send Email →
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Working Hours Card */}
                                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gold-primary/10 group cursor-pointer">
                                    <div className="flex items-start gap-3 sm:gap-5">
                                        <div className="w-11 h-11 sm:w-14 sm:h-14 bg-white border border-gold-primary/20 rounded-lg sm:rounded-xl flex items-center justify-center text-gold-primary group-hover:bg-gold-gradient group-hover:text-charcoal group-hover:border-transparent transition-all duration-300 flex-shrink-0">
                                            <Clock size={20} className="sm:w-6 sm:h-6" />
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="font-bold text-charcoal text-base sm:text-lg mb-1 group-hover:text-gold-dark transition-colors">Working Hours</h4>
                                            <div className="text-gray-500 font-light text-sm sm:text-base space-y-1">
                                                <p>Mon - Sat: <span className="text-charcoal font-medium">10 AM - 7 PM</span></p>
                                                <p>Sunday: <span className="text-charcoal font-medium">By Appointment</span></p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div>
                                <h4 className="font-bold text-charcoal mb-4 text-xs sm:text-sm uppercase tracking-widest">Follow Us</h4>
                                <div className="flex gap-3 sm:gap-4">
                                    <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-gold-primary/20 flex items-center justify-center text-gold-primary hover:bg-gold-gradient hover:text-charcoal hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-lg hover:scale-110">
                                        <Instagram size={18} className="sm:w-5 sm:h-5" />
                                    </a>
                                    <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-gold-primary/20 flex items-center justify-center text-gold-primary hover:bg-gold-gradient hover:text-charcoal hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-lg hover:scale-110">
                                        <Facebook size={18} className="sm:w-5 sm:h-5" />
                                    </a>
                                    <a href="#" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-gold-primary/20 flex items-center justify-center text-gold-primary hover:bg-gold-gradient hover:text-charcoal hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-lg hover:scale-110">
                                        <Youtube size={18} className="sm:w-5 sm:h-5" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Side - Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="w-full"
                        >
                            <ContactForm />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-12 sm:py-16 bg-white">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="text-center mb-8 sm:mb-12">
                        <span className="text-gold-dark text-[10px] sm:text-xs font-bold tracking-widest uppercase block mb-2">Why Choose Us</span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-charcoal">Experience Excellence</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="text-center p-6 sm:p-8 rounded-2xl bg-cream/50 hover:bg-cream transition-colors"
                        >
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gold-gradient rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg">
                                <ExpertIcon size={28} className="text-charcoal" />
                            </div>
                            <h3 className="font-serif text-lg sm:text-xl text-charcoal mb-2 sm:mb-3">Expert Professionals</h3>
                            <p className="text-gray-500 font-light text-xs sm:text-sm">Our team of certified aestheticians brings years of experience and expertise to every treatment.</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-center p-6 sm:p-8 rounded-2xl bg-cream/50 hover:bg-cream transition-colors"
                        >
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gold-gradient rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg">
                                <SafeIcon size={28} className="text-charcoal" />
                            </div>
                            <h3 className="font-serif text-lg sm:text-xl text-charcoal mb-2 sm:mb-3">Safe & Hygienic</h3>
                            <p className="text-gray-500 font-light text-xs sm:text-sm">We maintain the highest standards of hygiene and use only premium, clinically-tested products.</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-center p-6 sm:p-8 rounded-2xl bg-cream/50 hover:bg-cream transition-colors"
                        >
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gold-gradient rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg">
                                <CareIcon size={28} className="text-charcoal" />
                            </div>
                            <h3 className="font-serif text-lg sm:text-xl text-charcoal mb-2 sm:mb-3">Personalized Care</h3>
                            <p className="text-gray-500 font-light text-xs sm:text-sm">Every treatment is customized to your unique skin type, concerns, and beauty goals.</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-12 sm:py-16 bg-cream">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="text-center mb-8 sm:mb-12">
                        <span className="text-gold-dark text-[10px] sm:text-xs font-bold tracking-widest uppercase block mb-2">Find Us</span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-charcoal">Our Location</h2>
                    </div>

                    <div className="h-[280px] sm:h-[400px] lg:h-[500px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 sm:border-[8px] border-white bg-gray-100 relative group">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62907.3887013897!2d78.07660683647355!3d9.925200778536836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c582b1189633%3A0xdc955b7264f63933!2sMadurai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 filter grayscale opacity-80 hover:filter-none hover:opacity-100 transition-all duration-700"
                        ></iframe>
                        <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 bg-white py-2.5 px-4 sm:py-4 sm:px-6 rounded-lg sm:rounded-xl shadow-lg">
                            <p className="font-serif font-bold text-charcoal text-sm sm:text-lg">Skin Story Aesthetic Clinic</p>
                            <p className="text-xs sm:text-sm text-gray-500">80 Feet Road, Anna Nagar, Madurai</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 sm:py-16 bg-charcoal relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-5" />
                <div className="absolute top-0 left-0 w-48 sm:w-96 h-48 sm:h-96 bg-gold-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-48 sm:w-96 h-48 sm:h-96 bg-gold-primary/10 rounded-full blur-3xl" />

                <div className="container mx-auto px-4 sm:px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-2xl mx-auto"
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-4 sm:mb-6">Ready to Transform?</h2>
                        <p className="text-gray-400 mb-6 sm:mb-8 font-light text-sm sm:text-base px-2">
                            Book your consultation today and take the first step towards achieving your beauty goals.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
                            <a
                                href="tel:+917418623366"
                                className="bg-gold-gradient text-charcoal font-bold py-3.5 sm:py-4 px-6 sm:px-8 rounded-full text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest shadow-lg hover:shadow-xl hover:scale-105 transition-all inline-flex items-center justify-center gap-2"
                            >
                                <Phone size={16} className="sm:w-[18px] sm:h-[18px]" />
                                Call Now
                            </a>
                            <a
                                href="https://wa.me/917418623366"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white/10 text-white font-bold py-3.5 sm:py-4 px-6 sm:px-8 rounded-full text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest border border-white/20 hover:bg-white/20 transition-all inline-flex items-center justify-center gap-2"
                            >
                                WhatsApp Us
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />

            {/* Floating Contact Button */}
            <FloatingContact />
        </main>
    );
}
