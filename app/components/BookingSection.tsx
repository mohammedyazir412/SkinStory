import { Clock, MapPin, Phone } from 'lucide-react';
import AppointmentForm from './AppointmentForm';
import PhoneNumbers from './PhoneNumbers';
import Reveal from './Reveal';
import { site } from '../lib/site';

export default function BookingSection() {
    return (
        <section id="appointment" className="py-16 lg:py-24 bg-white overflow-clip">
            <div className="container mx-auto px-5 sm:px-6 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-20 items-start">
                <Reveal from="left" className="lg:sticky lg:top-28">
                    <h2 className="text-4xl lg:text-5xl text-charcoal leading-tight">Book your appointment</h2>
                    <p className="mt-4 text-gray-600 text-lg leading-relaxed max-w-md">Visit us in Anna Nagar, Madurai. Not sure which treatment suits you? Send your details and we&apos;ll help you choose.</p>
                    <ul className="mt-8 space-y-5 text-charcoal">
                        <li className="flex items-start gap-4"><Phone size={22} className="text-gold-dark shrink-0 mt-1" aria-hidden="true" /><div><PhoneNumbers className="hover:text-gold-dark" /></div></li>
                        <li className="flex items-start gap-4"><Clock size={22} className="text-gold-dark shrink-0 mt-0.5" aria-hidden="true" /><span>Mon - Sat: 10 AM - 7 PM<br />Sunday: By Appointment</span></li>
                        <li><a href={site.mapHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-4 hover:text-gold-dark transition-colors"><MapPin size={22} className="text-gold-dark shrink-0 mt-0.5" aria-hidden="true" /><span>80 Feet Road Anna Nagar,<br />Madurai, Tamil Nadu 625020</span></a></li>
                    </ul>
                </Reveal>
                <Reveal from="right">
                    <AppointmentForm />
                </Reveal>
            </div>
        </section>
    );
}
