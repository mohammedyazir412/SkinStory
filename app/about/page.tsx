import Image from 'next/image';
import Link from 'next/link';
import CTA from '../components/CTA';
import InstagramMap from '../components/InstagramMap';
import Faq from '../components/Faq';
import FloatingContact from '../components/FloatingContact';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Reveal from '../components/Reveal';
import WhyUs from '../components/WhyUs';
import { pageMeta } from '../lib/seo';

export const metadata = pageMeta(
    "/about/",
    "About Skin Story Aesthetic Clinic | Anna Nagar, Madurai",
    "Meet Skin Story Aesthetic Clinic on 80 Feet Road, Anna Nagar, Madurai. Skin, hair and laser care planned around you, in a clean and comfortable clinic.",
);

const faqs = [
    {
        question: "What does Skin Story Aesthetic Clinic offer?",
        answer: "Skin care, hair care, manicure and pedicure, lip care, laser treatments and chemical peels, all at one clinic in Anna Nagar, Madurai.",
    },
    {
        question: "What happens on my first visit?",
        answer: "We talk about your concern, look at your skin or hair and ask about your routine and any health conditions. Then we explain the options, so you can decide without pressure.",
    },
    {
        question: "What should I tell you before a treatment?",
        answer: "Tell us about allergies, medicines, pregnancy, recent treatments and any skin or health condition. It helps us choose what is safe for you.",
    },
    {
        question: "Is K² Academy part of Skin Story?",
        answer: "K² Academy is powered by Skin Story Aesthetic Clinic and Surabi Beauty Cosmetics. It offers beautician and cosmetology courses in Madurai.",
    },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
                <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] bg-gold-light/40 rounded-full blur-3xl" />
                <div className="container mx-auto px-5 sm:px-6 relative z-10 grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-20 items-center">
                    <div className="hero-in">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl text-charcoal leading-[1.12]">
                            Your Story of
                            <span className="block text-gold-gradient-deep italic pb-2">Beauty, Retold</span>
                        </h1>
                        <p className="mt-6 text-gray-600 text-lg lg:text-xl leading-relaxed max-w-xl">
                            <span className="font-semibold text-charcoal">Skin Story Aesthetic Clinic</span> is a skin, hair and laser clinic on 80 Feet Road, Anna Nagar, Madurai. We listen to your concern first, then plan care that suits your skin and your routine.
                        </p>
                        <div className="mt-9 flex flex-col sm:flex-row gap-4">
                            <Link href="/contact#contact-form" className="sheen inline-block text-center bg-gold-gradient text-charcoal px-8 py-4 rounded-full font-bold hover:-translate-y-0.5 hover:shadow-xl transition-all">
                                Book Appointment
                            </Link>
                            <Link href="/services" className="inline-block text-center border border-charcoal text-charcoal px-8 py-4 rounded-full font-semibold hover:bg-white transition-colors">
                                See Our Services
                            </Link>
                        </div>
                    </div>

                    <div className="relative w-full max-w-md mx-auto lg:mr-0 aspect-[4/5]">
                        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[10rem] rounded-b-[2.5rem] border border-gold-primary/50" />
                        <div className="relative h-full w-full rounded-t-[10rem] rounded-b-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                            <Image src="/images/clinic-reception.webp" alt="Reception at Skin Story Aesthetic Clinic in Madurai" fill preload fetchPriority="high" className="object-cover slow-zoom" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="wood-slats py-16 lg:py-20">
                <Reveal className="container mx-auto px-5 sm:px-6">
                    <p className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-white text-center leading-snug max-w-4xl mx-auto text-balance [text-shadow:0_2px_12px_rgb(0_0_0/0.5)]">
                        &ldquo;Walk in stressed, walk out glowing—because your skin deserves nothing but the best.&rdquo;
                    </p>
                </Reveal>
            </section>

            <section className="py-20 lg:py-28 overflow-hidden">
                <div className="container mx-auto px-5 sm:px-6 grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 items-center">
                    <Reveal from="left">
                        <div className="relative w-full max-w-md mx-auto aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border-8 border-white">
                            <Image src="/images/clinic-consultation-room.webp" alt="Consultation room at Skin Story Aesthetic Clinic" fill className="object-cover hover:scale-105 transition-transform duration-1000" />
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h2 className="text-4xl lg:text-5xl text-charcoal leading-tight">Where Your Beauty Journey Begins</h2>
                        <p className="mt-3 font-serif text-xl lg:text-2xl text-gold-dark italic">Step into a world where science meets beauty.</p>
                        <div className="mt-7 space-y-5 text-gray-600 text-lg leading-relaxed">
                            <p>
                                Pimples, sun tan, pigmentation, hair fall, dark lips, cracked heels: we bring care for all of these together in one clean, comfortable place in Madurai. You are welcome from Theni, Dindigul, Sivaganga, Virudhunagar and Ramanathapuram too.
                            </p>
                            <p>
                                Every visit starts with a conversation. We look at your skin or hair, ask what you have tried before, and explain what a treatment can and cannot do before you decide.
                            </p>
                            <p>
                                We also teach. K² Academy, powered by Skin Story Aesthetic Clinic and Surabi Beauty Cosmetics, trains students in cosmetology and aesthetics here in Madurai.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            <WhyUs />
            <Faq items={faqs} className="bg-cream" />

            <InstagramMap />
            <CTA />
            <Footer />
            <FloatingContact />
        </main>
    );
}
