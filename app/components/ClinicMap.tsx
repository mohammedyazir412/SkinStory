import { MapPin } from 'lucide-react';
import { site } from '../lib/site';

/** The link sits below the map itself, so visitors can still get directions if the map can't load. */
export default function ClinicMap({ className = '' }: { className?: string }) {
    return (
        <div className={`flex flex-col rounded-3xl overflow-hidden shadow-2xl border-4 sm:border-8 border-white bg-gold-light/30 ${className}`}>
            <iframe
                title="Map showing Skin Story Clinic in Madurai"
                src={site.mapEmbed}
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full flex-1 min-h-0"
            ></iframe>
            <a href={site.mapHref} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-gold-gradient text-charcoal font-bold px-6 py-4 hover:brightness-105 transition">
                <MapPin size={18} aria-hidden="true" />
                Open in Google Maps
            </a>
        </div>
    );
}
