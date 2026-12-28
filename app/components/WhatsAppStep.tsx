'use client';

import { useEffect, useRef } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';

const sparkles = [
    { className: 'top-0 -left-5 w-4 h-4', delay: '0s' },
    { className: '-top-2 -right-4 w-5 h-5', delay: '0.8s' },
    { className: '-bottom-1 -right-6 w-3 h-3', delay: '1.5s' },
];

/** Covers a form once its message is ready. Nothing reaches the clinic until Send is pressed in WhatsApp, so the wording says so. */
export default function WhatsAppStep({ title, text, href, onBack }: { title: string; text: string; href: string; onBack: () => void }) {
    const heading = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        heading.current?.focus({ preventScroll: true });
        // The booking form is taller than a phone screen, so bring the message into view
        heading.current?.scrollIntoView({ block: 'center' });
    }, []);

    return (
        <div className="step-in absolute inset-0 z-20 flex flex-col items-center justify-center bg-gradient-to-b from-white via-cream to-[#F6ECD8] p-6 text-center">
            <div aria-hidden="true" className="relative w-24 h-24">
                <span className="ripple absolute inset-0 rounded-full border-2 border-gold-primary" />
                <span className="ripple absolute inset-0 rounded-full border-2 border-gold-primary" style={{ animationDelay: '1.2s' }} />
                {sparkles.map(({ className, delay }) => (
                    <svg key={delay} viewBox="0 0 24 24" className={`twinkle absolute fill-gold-primary ${className}`} style={{ animationDelay: delay }}>
                        <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12Z" />
                    </svg>
                ))}
                <span className="relative flex w-full h-full items-center justify-center rounded-full bg-gold-gradient shadow-xl shadow-gold-primary/30">
                    <svg viewBox="0 0 24 24" className="w-11 h-11 fill-none stroke-charcoal" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} className="draw-tick" />
                    </svg>
                </span>
            </div>
            <h3 ref={heading} tabIndex={-1} className="mt-8 text-3xl text-charcoal outline-none">{title}</h3>
            <p className="mt-3 max-w-xs text-gray-600 text-lg leading-relaxed">{text}</p>
            <a href={href} target="_blank" rel="noopener noreferrer" className="sheen mt-7 inline-flex items-center justify-center gap-2 bg-gold-gradient text-charcoal px-8 py-4 rounded-full font-bold hover:-translate-y-0.5 hover:shadow-xl transition-all">
                <MessageCircle size={20} aria-hidden="true" />
                Open WhatsApp
            </a>
            <button type="button" onClick={onBack} className="mt-3 inline-flex items-center gap-2 px-4 py-2 font-medium text-gold-dark hover:text-charcoal transition-colors cursor-pointer">
                <ArrowLeft size={18} aria-hidden="true" />
                Back to the form
            </button>
        </div>
    );
}
