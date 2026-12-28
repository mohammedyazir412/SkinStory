import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import FloatingContact from './components/FloatingContact';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { serviceLinks } from './lib/site';

export const metadata: Metadata = {
    title: 'Page Not Found | Skin Story Aesthetic Clinic',
    description: 'This page could not be found. Go back to the Skin Story Aesthetic Clinic home page or see our services.',
};

const digit = 'font-serif lining-nums text-gold-gradient-deep leading-none text-[7.5rem] sm:text-[11rem] lg:text-[13rem]';

const sparkles = [
    { className: 'top-2 left-[8%] w-4 h-4', delay: '0s' },
    { className: 'top-[18%] right-[4%] w-6 h-6', delay: '0.7s' },
    { className: '-bottom-6 left-[24%] w-5 h-5', delay: '1.3s' },
    { className: '-bottom-3 right-[22%] w-3 h-3', delay: '1.9s' },
];

export default function NotFound() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            <section className="relative overflow-hidden min-h-[92vh] flex items-center pt-32 pb-20">
                <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] bg-gold-light/40 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-[30rem] h-[30rem] bg-gold-light/40 rounded-full blur-3xl" />

                <div className="container mx-auto px-5 sm:px-6 relative z-10 text-center">
                    {/* 404, with the clinic logo as the zero */}
                    <div aria-hidden="true" className="relative mx-auto w-fit px-6 sm:px-12 flex items-center justify-center gap-2 sm:gap-5">
                        {sparkles.map(({ className, delay }) => (
                            <svg key={delay} viewBox="0 0 24 24" className={`twinkle absolute fill-gold-primary ${className}`} style={{ animationDelay: delay }}>
                                <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12Z" />
                            </svg>
                        ))}
                        <span className="float"><span className={`${digit} block`}>4</span></span>
                        <span className="relative block shrink-0 w-28 h-28 sm:w-40 sm:h-40 lg:w-48 lg:h-48">
                            <span className="spin-ring absolute inset-0" />
                            <span className="absolute inset-3 sm:inset-4 rounded-full overflow-hidden bg-white shadow-xl">
                                <Image src="/images/logo.png" alt="" fill sizes="192px" className="object-contain p-4 sm:p-6" />
                            </span>
                        </span>
                        <span className="float" style={{ animationDelay: '-3s' }}><span className={`${digit} block`}>4</span></span>
                    </div>

                    <h1 className="hero-in mt-10 text-4xl md:text-5xl text-charcoal leading-tight">We can&apos;t find that page</h1>
                    <p className="hero-in mt-5 text-gray-600 text-lg leading-relaxed max-w-xl mx-auto" style={{ animationDelay: '0.1s' }}>
                        The link may be old or typed wrongly. Go back to the home page, or choose a treatment below.
                    </p>

                    <div className="hero-in mt-9 flex flex-col sm:flex-row justify-center gap-4" style={{ animationDelay: '0.2s' }}>
                        <Link href="/" className="sheen bg-gold-gradient text-charcoal px-8 py-4 rounded-full font-bold hover:-translate-y-0.5 hover:shadow-xl transition-all">
                            Back to Home
                        </Link>
                        <Link href="/contact" className="border border-charcoal text-charcoal px-8 py-4 rounded-full font-semibold hover:bg-white transition-colors">
                            Contact Us
                        </Link>
                    </div>

                    <ul className="hero-in mt-12 flex flex-wrap justify-center gap-3 max-w-3xl mx-auto" style={{ animationDelay: '0.3s' }}>
                        {serviceLinks.map(({ title, path }) => (
                            <li key={path}>
                                <Link href={path} className="block px-5 py-2.5 rounded-full bg-white border border-gold-primary/40 text-charcoal font-medium hover:border-gold-dark hover:-translate-y-0.5 hover:shadow-md transition-all">
                                    {title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <Footer />
            <FloatingContact />
        </main>
    );
}
