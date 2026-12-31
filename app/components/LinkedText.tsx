import Link from 'next/link';

/** Shows text in which a link is written as [words](/page) */
export default function LinkedText({ text }: { text: string }) {
    return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
        const link = part.match(/^\[(.+)\]\((.+)\)$/);
        return link
            ? <Link key={index} href={link[2]} className="font-medium text-gold-dark underline underline-offset-4 hover:text-charcoal transition-colors">{link[1]}</Link>
            : part;
    });
}
