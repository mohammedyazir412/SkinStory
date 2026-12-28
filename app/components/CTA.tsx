import { MessageCircle, Phone } from 'lucide-react';
import Reveal from './Reveal';
import { site } from '../lib/site';

const whatsappMessage = 'https://wa.me/917418623366?text=Welcome%20to%20SKIN%20STORY%20AESTHETICS%20CLINIC..%0A%0AWalk%20in%20stressed%2C%20walk%20out%20glowing%E2%80%94because%20your%20skin%20deserves%20nothing%20but%20the%20best.%22%0A%0ASkin%20Story%20%E2%80%94%20Your%20story%20of%20beauty%2C%20retold%0A%0AHave%20questions%20about%20our%20services%3F%20We%E2%80%99re%20just%20a%20call%20or%20message%20away.';

export default function CTA() {
    return (
        <section className="py-20 lg:py-28 bg-[#1a1816] relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-primary/15 rounded-full blur-[100px] pointer-events-none" />

            <Reveal className="container mx-auto px-5 sm:px-6 relative z-10 text-center">
                <h2 className="text-4xl md:text-6xl text-white leading-tight">
                    Ready to Rewrite <br />
                    <span className="text-gold-gradient italic">Your Skin Story?</span>
                </h2>
                <p className="mt-6 text-gray-300 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
                    Your beauty transformation starts with one simple appointment. Book now.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                    <a href={site.phoneHref} className="sheen inline-flex items-center justify-center gap-2 bg-gold-gradient text-charcoal px-10 py-4 rounded-full font-bold text-lg hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(212,175,55,0.35)] transition-all duration-300">
                        <Phone size={20} aria-hidden="true" />
                        Book Consultation
                    </a>
                    <a href={whatsappMessage} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-gold-primary/50 text-gold-light px-10 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors">
                        <MessageCircle size={20} aria-hidden="true" />
                        Enquire on WhatsApp
                    </a>
                </div>
            </Reveal>
        </section>
    );
}
