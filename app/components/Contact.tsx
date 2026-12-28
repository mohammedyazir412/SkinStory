import { Mail, MapPin, Phone } from 'lucide-react';
import PhoneNumbers from './PhoneNumbers';
import Reveal from './Reveal';
import SocialLinks from './SocialLinks';
import { site } from '../lib/site';

const details = [
    { title: 'Address', text: <>80 Feet Road Anna Nagar,<br />Madurai, Tamil Nadu 625020</>, href: site.mapHref, Icon: MapPin },
    { title: 'Phone', text: null, href: null, Icon: Phone },
    { title: 'Email', text: site.email, href: `mailto:${site.email}`, Icon: Mail },
];

export default function Contact() {
    return (
        <section id="contact" className="py-20 lg:py-28 bg-white overflow-hidden">
            <div className="container mx-auto px-5 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <Reveal from="left">
                    <h2 className="text-4xl md:text-5xl text-charcoal">Visit Our Clinic</h2>
                    <p className="mt-4 text-gray-600 text-lg leading-relaxed max-w-lg">
                        Find us on 80 Feet Road in Anna Nagar, Madurai, easy to reach from Theni, Dindigul, Sivaganga and Virudhunagar.
                    </p>

                    <h3 className="mt-8 mb-4 text-2xl text-charcoal">Connect With Us</h3>
                    <SocialLinks />
                </Reveal>

                <Reveal from="right">
                    <ul className="border-t border-gold-primary/25">
                        {details.map(({ title, text, href, Icon }) => (
                            <li key={title} className="relative group flex items-center gap-5 py-5 border-b border-gold-primary/25">
                                <span className="w-12 h-12 shrink-0 border border-gold-primary/30 rounded-full flex items-center justify-center text-gold-dark group-hover:bg-gold-gradient group-hover:text-charcoal group-hover:border-transparent transition-all duration-300">
                                    <Icon size={22} aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                    <p className="font-semibold text-charcoal">{title}</p>
                                    <div className="text-gray-600 mt-0.5 break-words">
                                        {href ? (
                                            <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="after:absolute after:inset-0 group-hover:text-gold-dark transition-colors">{text}</a>
                                        ) : (
                                            <PhoneNumbers className="hover:text-gold-dark" mainClassName="text-lg text-charcoal" />
                                        )}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}
