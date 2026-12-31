import type { ReactNode } from 'react';
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import ClinicMap from '../components/ClinicMap';
import ContactForm from '../components/ContactForm';
import Faq from '../components/Faq';
import FloatingContact from '../components/FloatingContact';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import PhoneNumbers from '../components/PhoneNumbers';
import Reveal from '../components/Reveal';
import SocialLinks from '../components/SocialLinks';
import WhyUs from '../components/WhyUs';
import { pageMeta } from '../lib/seo';
import { site } from '../lib/site';

export const metadata = pageMeta(
    "/contact/",
    "Contact Skin Story Aesthetic Clinic | Anna Nagar, Madurai",
    "Call, WhatsApp or visit Skin Story Aesthetic Clinic at 80 Feet Road, Anna Nagar, Madurai. Open Monday to Saturday, 10 AM to 7 PM.",
);

const details: { title: string; text: ReactNode; Icon: typeof Phone; action?: { label: string; href: string } }[] = [
    { title: 'Visit Us', text: <>80 Feet Road Anna Nagar,<br />Madurai, Tamil Nadu 625020</>, Icon: MapPin, action: { label: 'Get directions', href: site.mapHref } },
    { title: 'Call Us', text: <PhoneNumbers className="hover:text-gold-dark" />, Icon: Phone },
    { title: 'Email Us', text: site.email, Icon: Mail, action: { label: 'Send email', href: `mailto:${site.email}` } },
    { title: 'Working Hours', text: <>Mon - Sat: 10 AM - 7 PM<br />Sunday: By Appointment</>, Icon: Clock },
];

const external = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

const faqs = [
    {
        question: "Can I book through WhatsApp?",
        answer: "Yes. Message us on +91 74186 23366 with your name, your concern and the day you would like to come.",
    },
    {
        question: "Is the clinic open on Sunday?",
        answer: "Sunday visits are by appointment only, so please call before you come. From Monday to Saturday we are open 10 AM to 7 PM.",
    },
    {
        question: "How do I find the clinic in Anna Nagar?",
        answer: "We are on 80 Feet Road, Anna Nagar, Madurai 625020. Tap Open in Google Maps on this page for directions, or call us if you need help.",
    },
    {
        question: "What if I need to change my appointment?",
        answer: "Call or WhatsApp us as early as you can, and we will find another time.",
    },
];

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            <section className="relative overflow-hidden pt-32 pb-12 lg:pt-44 lg:pb-16">
                <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] bg-gold-light/40 rounded-full blur-3xl" />
                <div className="container mx-auto px-5 sm:px-6 relative z-10">
                    <h1 className="hero-in text-5xl md:text-6xl lg:text-6xl text-charcoal leading-[1.12]">
                        Contact Skin Story{' '}
                        <span className="block text-gold-gradient-deep italic pb-2">Aesthetic Clinic, Anna Nagar</span>
                    </h1>
                    <p className="hero-in mt-5 text-gray-600 text-lg lg:text-xl leading-relaxed max-w-xl" style={{ animationDelay: '0.15s' }}>
                        Let&apos;s start your beauty journey. Have a question or want to book a visit to our Anna Nagar clinic in Madurai? Call, WhatsApp or send us a message.
                    </p>
                </div>
            </section>

            <section id="contact-form" className="pb-20 lg:pb-28 overflow-hidden">
                <div className="container mx-auto px-5 sm:px-6 grid lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-20 items-start">
                    <Reveal>
                        <ContactForm />
                    </Reveal>

                    <Reveal delay={0.15}>
                        <h2 className="text-3xl lg:text-4xl text-charcoal">Get In Touch</h2>
                        <ul className="mt-6 border-t border-gold-primary/30">
                            {details.map(({ title, text, Icon, action }) => (
                                <li key={title} className="flex items-start gap-5 py-6 border-b border-gold-primary/30">
                                    <span className="w-12 h-12 shrink-0 bg-white border border-gold-primary/30 rounded-full flex items-center justify-center text-gold-dark">
                                        <Icon size={22} aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0">
                                        <h3 className="text-xl text-charcoal">{title}</h3>
                                        <div className="mt-1 text-gray-600 leading-relaxed break-words">{text}</div>
                                        {action && (
                                            <a href={action.href} {...external(action.href)} className="group mt-1 inline-flex items-center gap-2 py-1.5 font-semibold text-gold-dark hover:text-charcoal transition-colors">
                                                {action.label}
                                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                                            </a>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <h3 className="mt-8 mb-4 text-xl text-charcoal">Follow Us</h3>
                        <SocialLinks />
                    </Reveal>
                </div>
            </section>

            <WhyUs />

            <section className="py-20 lg:py-24">
                <div className="container mx-auto px-5 sm:px-6">
                    <Reveal>
                        <h2 className="text-4xl md:text-5xl text-charcoal">Our Location</h2>
                    </Reveal>
                    <Reveal from="scale" className="mt-10">
                        <ClinicMap className="h-[340px] sm:h-[420px] lg:h-[500px]" />
                    </Reveal>
                </div>
            </section>

            <Faq title="Before you visit" items={faqs} className="bg-white" />

            <section className="py-20 bg-charcoal relative overflow-hidden">
                <div className="absolute -top-20 left-0 w-96 h-96 bg-gold-primary/15 rounded-full blur-3xl" />
                <Reveal className="container mx-auto px-5 sm:px-6 relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="max-w-xl">
                        <h2 className="text-4xl md:text-5xl text-white">Ready to Transform?</h2>
                        <p className="mt-4 text-gray-300 text-lg leading-relaxed">Book your consultation today and take the first step towards achieving your beauty goals.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href={site.phoneHref} className="sheen inline-flex items-center justify-center gap-2 bg-gold-gradient text-charcoal font-bold px-8 py-4 rounded-full hover:-translate-y-0.5 transition-all">
                            <Phone size={18} aria-hidden="true" />
                            Call Now
                        </a>
                        <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 text-white font-semibold px-8 py-4 rounded-full border border-white/40 hover:bg-white/10 transition-colors">
                            <MessageCircle size={18} aria-hidden="true" />
                            WhatsApp Us
                        </a>
                    </div>
                </Reveal>
            </section>

            <FloatingContact />
            <Footer />
        </main>
    );
}
