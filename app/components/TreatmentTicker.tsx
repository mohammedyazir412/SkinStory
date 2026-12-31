import Image from 'next/image';
import Link from 'next/link';

const items = [
    { label: 'Tired of Pimples?', href: '/skin-care/pimple-treatment-madurai', photo: 'pimple-treatment' },
    { label: 'Worried About Hair Fall?', href: '/hair-care/hair-fall-treatment-madurai', photo: 'hair-fall-treatment' },
    { label: 'Getting Married Soon?', href: '/blog/wedding-skin-care-plan', photo: 'gold-glow-treatment' },
    { label: 'Sun Tan That Won’t Fade?', href: '/blog/sun-tan-removal-madurai', photo: 'detan-treatment' },
    { label: 'Dark Spots or Pigmentation?', href: '/laser-treatment/pigmentation-madurai', photo: 'advance-laser-pigmentation' },
    { label: 'Frizzy Hair Every Morning?', href: '/hair-care/keratin-treatment-madurai', photo: 'smoothening-straightening' },
    { label: 'Dull, Tired Skin?', href: '/skin-care/hydrafacial-madurai', photo: 'advance-clean-up' },
    { label: 'Dry or Dark Lips?', href: '/lip-care', photo: 'lip-pigmentation-treatment' },
    { label: 'Cracked Heels?', href: '/blog/cracked-heels-care', photo: 'heel-and-peel' },
    { label: 'Want a Career in Beauty?', href: '/k2-academy', photo: 'advance-manicure-treatment' },
];

/** A strip of common concerns, each linked to the page that answers it. It scrolls by itself and stops while someone points at it or tabs through it. */
export default function TreatmentTicker() {
    return (
        <nav aria-label="Common concerns" className="ticker relative z-10 mt-6 lg:mt-8 overflow-hidden border-y border-gold-primary/50 bg-charcoal">
            <div className="ticker-track flex w-max">
                {/* The second copy fills the gap as the first one leaves. Screen readers and the Tab key skip it. */}
                {[false, true].map((copy) => (
                    <ul key={String(copy)} aria-hidden={copy || undefined} className={`flex shrink-0 ${copy ? 'ticker-copy' : ''}`}>
                        {items.map(({ label, href, photo }) => (
                            <li key={href}>
                                <Link href={href} tabIndex={copy ? -1 : undefined} className="group flex items-center gap-3.5 px-5 lg:px-7 py-2 whitespace-nowrap font-serif text-lg lg:text-xl italic text-gold-light hover:text-white focus-visible:-outline-offset-4 focus-visible:outline-gold-light transition-colors">
                                    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-charcoal ring-1 ring-gold-primary">
                                        <Image src={`/images/opt/${photo}.webp`} alt="" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                    </span>
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </nav>
    );
}
