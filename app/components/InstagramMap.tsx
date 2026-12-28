import { Instagram } from 'lucide-react';
import ClinicMap from './ClinicMap';
import InstagramPosts from './InstagramPosts';
import Reveal from './Reveal';
import { site } from '../lib/site';

export default function InstagramMap() {
    return (
        <section className="py-20 lg:py-28 bg-white overflow-hidden">
            <div className="container mx-auto px-5 sm:px-6">
                <Reveal>
                    <h2 className="text-4xl lg:text-5xl text-charcoal leading-tight">Follow us, find us</h2>
                </Reveal>
                <div className="mt-10 lg:mt-14 grid lg:grid-cols-2 gap-8 items-stretch">
                    <Reveal from="left" className="h-full">
                        <div className="flex flex-col h-full overflow-hidden rounded-3xl border-4 sm:border-8 border-white bg-cream shadow-2xl">
                            <div className="flex items-center gap-4 px-5 sm:px-7 py-5">
                                <span className="flex w-14 h-14 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-charcoal">
                                    <Instagram size={26} aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                    <span className="block text-lg sm:text-xl font-semibold text-charcoal break-words">@skinstoryaesthetic</span>
                                    <span className="block text-gray-600">Skin Story on Instagram</span>
                                </span>
                            </div>
                            <InstagramPosts />
                            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-gold-gradient text-charcoal font-bold px-6 py-4 hover:brightness-105 transition">
                                <Instagram size={18} aria-hidden="true" />
                                Follow on Instagram
                            </a>
                        </div>
                    </Reveal>
                    <Reveal from="right" className="h-full">
                        <ClinicMap className="h-[400px] sm:h-[460px] lg:h-full lg:min-h-[500px]" />
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
