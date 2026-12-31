import { site } from '../lib/site';

/** Every clinic number, each one tappable. The main number comes first. */
export default function PhoneNumbers({ className = '' }: { className?: string }) {
    const linkClass = `block w-fit py-1 whitespace-nowrap transition-colors ${className}`;
    return (
        <>
            <a href={site.phoneHref} className={linkClass}>{site.phoneLabel}</a>
            {site.otherPhones.map(({ label, href }) => (
                <a key={href} href={href} className={linkClass}>{label}</a>
            ))}
        </>
    );
}
