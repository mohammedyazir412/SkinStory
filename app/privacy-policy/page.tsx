import FloatingContact from '../components/FloatingContact';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { pageMeta } from '../lib/seo';
import { site } from '../lib/site';

export const metadata = pageMeta(
    '/privacy-policy/',
    'Privacy Policy | Skin Story Aesthetic Clinic',
    'What details Skin Story Aesthetic Clinic asks for on this website, how we use them, and how to ask us to correct or delete them.',
);

const sections: { heading: string; text: string }[] = [
    { heading: 'What we collect', text: 'Our forms ask for your name, phone number and what you need help with. Email is optional.' },
    { heading: 'How it reaches us', text: 'This website does not store your details. The form opens WhatsApp with your message ready, and we receive it only when you press Send.' },
    { heading: 'How we use it', text: 'Only to reply to you and arrange your visit. We never sell your details.' },
    {
        heading: 'Other services',
        // The analytics line shows only once it is switched on in lib/site.ts
        text: `WhatsApp, Google Maps and our hosting company may process technical details, such as your IP address, under their own policies.${site.gaId ? ' We also use Google Analytics cookies to count visits and button taps.' : ''}`,
    },
    { heading: 'Your choices', text: 'Call or email us any time to see, correct or delete the details we hold about you.' },
];

export default function PrivacyPolicyPage() {
    return (
        <main className="min-h-screen bg-cream">
            <Navbar />
            <article className="container mx-auto px-5 sm:px-6 pt-32 pb-20 lg:pt-40 lg:pb-28 max-w-3xl text-lg leading-relaxed text-gray-600">
                <h1 className="text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.15]">Privacy Policy</h1>
                <p className="mt-6">Last updated: <time dateTime="2026-12-31">31 December 2026</time></p>
                {sections.map(({ heading, text }) => (
                    <section key={heading} className="mt-8">
                        <h2 className="text-2xl lg:text-3xl text-charcoal leading-tight">{heading}</h2>
                        <p className="mt-2">{text}</p>
                    </section>
                ))}
                <section className="mt-8">
                    <h2 className="text-2xl lg:text-3xl text-charcoal leading-tight">Contact us</h2>
                    <p className="mt-4">
                        Phone: <a href={site.phoneHref} className="text-gold-dark underline underline-offset-4">{site.phoneLabel}</a>
                        <br />
                        Email: <a href={`mailto:${site.email}`} className="break-all text-gold-dark underline underline-offset-4">{site.email}</a>
                    </p>
                </section>
            </article>
            <Footer />
            <FloatingContact />
        </main>
    );
}
