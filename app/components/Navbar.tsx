'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { serviceLinks, site } from '../lib/site';

const links = [
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'K² Academy', href: '/k2-academy' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
];

/** Pass overDark on pages whose first section is a dark photo, so the menu starts out white. */
export default function Navbar({ overDark = false }: { overDark?: boolean }) {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const closeOnEscape = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [isOpen]);

    const currentPath = pathname.replace(/\/$/, '');
    const onServicePage = serviceLinks.some(({ path }) => path === currentPath);

    const solid = scrolled || isOpen;
    const light = overDark && !solid;
    const text = light ? 'text-white' : 'text-charcoal';

    return (
        <nav aria-label="Main" className={`fixed top-0 w-full z-50 transition-all duration-300 ${solid ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-4 lg:py-5'}`}>
            <div className="container mx-auto px-5 sm:px-6 flex justify-between items-center gap-4">
                <Link href="/" aria-label="Skin Story Aesthetic Clinic, home" className="flex items-center gap-3">
                    <span className="relative block w-12 h-12 rounded-full overflow-hidden border border-gold-primary bg-white shrink-0">
                        <Image src="/images/logo-small.webp" alt="" fill className="object-contain p-1" />
                    </span>
                    <span className="block">
                        <span className={`block font-brand text-xl sm:text-2xl leading-tight tracking-wide transition-colors ${text}`}>Skin Story</span>
                        <span className={`block text-[10px] tracking-[0.18em] uppercase font-medium transition-colors ${light ? 'text-gold-light' : 'text-gold-dark'}`}>Aesthetic Clinic</span>
                    </span>
                </Link>

                {/* Desktop menu */}
                <div className="hidden lg:flex items-center gap-7 xl:gap-9">
                    {links.map(({ label, href }) => {
                        const active = currentPath === href || (href === '/services' && onServicePage) || (href === '/blog' && currentPath.startsWith('/blog/'));
                        return (
                            <Link
                                key={href}
                                href={href}
                                aria-current={active ? 'page' : undefined}
                                className={`relative py-2 font-medium transition-colors after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:bg-gold-primary after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100 ${active ? 'after:scale-x-100' : 'after:scale-x-0'} ${text}`}
                            >
                                {label}
                            </Link>
                        );
                    })}
                    <a href={site.phoneHref} className="sheen bg-gold-gradient text-charcoal px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                        Book Consultation
                    </a>
                </div>

                {/* Phone and tablet menu button */}
                <button
                    type="button"
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    className={`lg:hidden -mr-2 p-2 transition-colors ${text}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            <div
                id="mobile-menu"
                inert={!isOpen}
                className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <div className="container mx-auto px-5 sm:px-6 pt-4 pb-5 flex flex-col">
                        {links.map(({ label, href }) => (
                            <Link key={href} href={href} onClick={() => setIsOpen(false)} className="py-4 border-b border-gold-primary/20 text-charcoal text-lg font-medium">
                                {label}
                            </Link>
                        ))}
                        <a href={site.phoneHref} className="mt-6 inline-flex items-center justify-center gap-2 bg-gold-gradient text-charcoal px-8 py-4 rounded-full font-bold">
                            <Phone size={18} aria-hidden="true" />
                            Book Consultation
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
