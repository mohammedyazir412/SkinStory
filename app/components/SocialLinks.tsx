import { Facebook, Instagram } from 'lucide-react';
import GmailIcon from './icons/GmailIcon';
import { site } from '../lib/site';

const links = [
    { label: 'Instagram', href: site.instagram, Icon: Instagram },
    { label: 'Facebook', href: site.facebook, Icon: Facebook },
    { label: 'Email us', href: `mailto:${site.email}`, Icon: GmailIcon },
];

export default function SocialLinks({ dark = false }: { dark?: boolean }) {
    return (
        <div className="flex gap-3">
            {links.map(({ label, href, Icon }) => (
                <a
                    key={label}
                    href={href}
                    aria-label={label}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`w-12 h-12 rounded-full border flex items-center justify-center hover:bg-gold-gradient hover:text-charcoal hover:border-transparent hover:-translate-y-1 transition-all duration-300 ${dark ? 'border-gold-primary/60 text-gold-light' : 'border-gold-primary/30 bg-white text-gold-dark shadow-sm'}`}
                >
                    <Icon size={20} />
                </a>
            ))}
        </div>
    );
}
