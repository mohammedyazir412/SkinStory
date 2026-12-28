import { site } from '../lib/site';

/** Every clinic number, each one tappable. The main number comes first and stands out. */
export default function PhoneNumbers({ className = '', mainClassName = '' }: { className?: string; mainClassName?: string }) {
    const linkClass = `block w-fit py-1 whitespace-nowrap transition-colors ${className}`;
    return (
        <>
            <a href={site.phoneHref} className={`${linkClass} font-semibold ${mainClassName}`}>{site.phoneLabel}</a>
            {site.otherPhones.map(({ label, href }) => (
                <a key={href} href={href} className={linkClass}>{label}</a>
            ))}
        </>
    );
}
