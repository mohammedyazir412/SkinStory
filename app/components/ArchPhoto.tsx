import Image from 'next/image';

/** A clinic photo in an arch with a fine gold line around it, like the one at the top of the home page */
export default function ArchPhoto({ src, alt, priority = false, className = 'aspect-[4/5]' }: { src: string; alt: string; priority?: boolean; className?: string }) {
    return (
        <div className={`relative w-full max-w-md mx-auto rounded-t-[16rem] rounded-b-[2rem] border border-gold-primary p-2.5 sm:p-3 ${className}`}>
            <div className="relative h-full w-full overflow-hidden rounded-t-[16rem] rounded-b-3xl shadow-2xl shadow-gold-dark/25">
                <Image src={src} alt={alt} fill {...(priority ? { preload: true, fetchPriority: 'high' as const } : {})} className="object-cover slow-zoom" />
            </div>
        </div>
    );
}
