'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ServiceSidebarProps {
    currentPath: string;
}

const services = [
    { title: 'Skin Care Treatment', path: '/skin-care' },
    { title: 'Hair Solutions', path: '/hair-care' },
    { title: 'Body Treatment', path: '/body-care' },
    { title: 'Lip Treatment', path: '/lip-care' },
    { title: 'Laser & Peeling', path: '/laser-treatment' }
];

export default function ServiceSidebar({ currentPath }: ServiceSidebarProps) {
    const otherServices = services.filter(s => s.path !== currentPath);

    return (
        <div className="bg-white p-8 rounded-2xl border border-gold-primary/20 sticky top-24">
            <h3 className="text-3xl font-serif text-charcoal mb-8">Other Services</h3>
            <div className="flex flex-col space-y-4">
                {otherServices.map((service) => (
                    <Link
                        key={service.path}
                        href={service.path}
                        className="group flex items-center justify-between p-4 border-b border-gray-100 hover:border-gold-primary transition-all duration-300"
                    >
                        <span className="font-medium text-charcoal group-hover:text-gold-dark transition-colors font-serif italic text-lg">
                            {service.title}
                        </span>
                        <ArrowRight
                            size={20}
                            className="text-gold-primary transform group-hover:translate-x-2 transition-transform duration-300"
                        />
                    </Link>
                ))}
            </div>
            <div className="mt-10 p-6 bg-charcoal text-white rounded-xl text-center">
                <h4 className="font-serif text-xl mb-2 text-gold-primary">Need Help?</h4>
                <p className="text-sm text-gray-300 mb-4">Book a consultation with our experts today.</p>
                <a href="tel:+917418623366" className="inline-block px-6 py-2 border border-gold-primary text-gold-primary text-sm uppercase tracking-wider hover:bg-gold-primary hover:text-charcoal transition-colors font-bold">
                    Book Now
                </a>
            </div>
        </div>
    );
}
