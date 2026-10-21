import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-[#1a1816] border-t border-white/5 py-16">
            <div className="container mx-auto px-6 flex flex-col items-start md:items-center">

                <div className="mb-8 p-1 border border-gold-dark/30 rounded-full">
                    <div className="relative w-20 h-20 rounded-full overflow-hidden border border-gold-primary/50 bg-white">
                        <Image src="/images/logo.png" alt="Skin Story Logo" fill className="object-contain p-2" />
                    </div>
                </div>

                <p className="font-brand text-3xl text-white mb-2 tracking-wide">Skin Story</p>
                <p className="text-gold-light/60 text-xs uppercase tracking-[0.3em] mb-4">AESTHETIC CLINIC</p>
                <div className="flex items-center gap-4 text-gold-primary/80 text-[10px] uppercase tracking-widest mb-10">
                    <span className="h-px w-8 bg-gold-primary/30"></span>
                    <span>Skin - Hair - Laser - Academy</span>
                    <span className="h-px w-8 bg-gold-primary/30"></span>
                </div>

                <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 text-xs text-gray-400 uppercase tracking-widest mb-12">
                    <a href="/#services" className="hover:text-gold-primary transition-colors">Services</a>
                    <a href="/#about" className="hover:text-gold-primary transition-colors">About</a>
                    <Link href="/academy" className="hover:text-gold-primary transition-colors">Academy</Link>
                    <Link href="/contact" className="hover:text-gold-primary transition-colors">Contact Us</Link>
                </div>

                <div className="w-full max-w-xs h-px bg-white/10 mb-8 self-start md:self-center"></div>

                <p className="text-gray-600 text-xs text-left md:text-center">
                    © {new Date().getFullYear()} Skin Story Aesthetic Clinic. All rights reserved. <br />
                </p>
            </div>
        </footer>
    );
}
