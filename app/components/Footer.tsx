import Image from 'next/image';
import Link from 'next/link';
import PhoneNumbers from './PhoneNumbers';
import Reveal from './Reveal';
import SocialLinks from './SocialLinks';
import { serviceLinks, site } from '../lib/site';

const clinicLinks = [
    { title: 'Home', path: '/' },
    { title: 'About', path: '/about' },
    { title: 'Services', path: '/services' },
    { title: 'K² Academy', path: '/k2-academy' },
    { title: 'Blog', path: '/blog' },
    { title: 'Contact Us', path: '/contact' },
];

const linkClass = 'inline-block py-2 text-[#EDE6DA] hover:text-gold-light hover:translate-x-1 transition-all duration-300';
const headingClass = 'text-2xl text-gold-light mb-3';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-[#38332e] via-[#171513] to-black text-[#EDE6DA]">
            <div className="h-1 bg-gold-gradient" />
            <div className="lg:grid lg:grid-cols-[2fr_3fr]">
                <div className="flex items-center justify-center px-5 py-14 lg:py-20 border-b lg:border-b-0 lg:border-r border-gold-primary/25">
                    <Reveal from="scale" className="flex flex-col items-center text-center">
                        <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-gold-primary bg-white shadow-xl">
                            <Image src="/images/logo-small.webp" alt="" fill className="object-contain p-3" />
                        </div>
                        <p className="mt-6 font-brand text-4xl sm:text-5xl leading-tight text-gold-gradient">Skin Story</p>
                        <p className="mt-2 flex items-center gap-3 text-lg text-gold-light">
                            <span className="w-8 h-0.5 bg-gold-gradient" />
                            Aesthetic Clinic
                            <span className="w-8 h-0.5 bg-gold-gradient" />
                        </p>
                        <div className="mt-8"><SocialLinks dark /></div>
                    </Reveal>
                </div>

                <div className="px-5 sm:px-10 lg:px-16 py-14 lg:py-20 max-w-4xl">
                    <div className="grid sm:grid-cols-2 gap-10">
                        <nav aria-labelledby="footer-services">
                            <h2 id="footer-services" className={headingClass}>Our Services</h2>
                            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-6">
                                {serviceLinks.map(({ title, path }) => (
                                    <li key={path}><Link href={path} className={linkClass}>{title}</Link></li>
                                ))}
                            </ul>
                        </nav>
                        <nav aria-labelledby="footer-clinic">
                            <h2 id="footer-clinic" className={headingClass}>Our Clinic</h2>
                            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-6">
                                {clinicLinks.map(({ title, path }) => (
                                    <li key={path}><Link href={path} className={linkClass}>{title}</Link></li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    <div className="mt-10 pt-10 border-t border-gold-primary/25 grid sm:grid-cols-2 gap-10">
                        <div>
                            <h2 className={headingClass}>Visit Us</h2>
                            <a href={site.mapHref} target="_blank" rel="noopener noreferrer" className="inline-block leading-relaxed text-[#EDE6DA] hover:text-gold-light transition-colors">
                                80 Feet Road Anna Nagar,<br />Madurai, Tamil Nadu 625020
                            </a>
                            <div className="mt-3"><PhoneNumbers className="hover:text-gold-light" /></div>
                            <a href={`mailto:${site.email}`} className="mt-1 block w-fit py-1 break-all text-[#EDE6DA] hover:text-gold-light transition-colors">{site.email}</a>
                        </div>
                        <div>
                            <h2 className={headingClass}>Hours</h2>
                            <p className="leading-relaxed text-[#EDE6DA]">Mon - Sat<br />10 AM - 7 PM</p>
                            <p className="mt-3 leading-relaxed text-[#EDE6DA]">Sunday<br />By Appointment</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-gold-gradient">
                <p className="px-20 sm:px-24 py-5 text-center text-sm text-charcoal">
                    © {Math.max(2027, new Date().getFullYear())} Skin Story Aesthetic Clinic. All rights reserved.{' '}
                    <Link href="/privacy-policy" className="inline-block font-semibold underline underline-offset-4 sm:ml-3">Privacy Policy</Link>
                </p>
            </div>
        </footer>
    );
}
