import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BlogCard from '../components/BlogCard';
import CTA from '../components/CTA';
import Faq from '../components/Faq';
import FloatingContact from '../components/FloatingContact';
import Footer from '../components/Footer';
import InstagramMap from '../components/InstagramMap';
import Navbar from '../components/Navbar';
import Reveal from '../components/Reveal';
import { posts, readingTime } from '../lib/blog';
import { pageMeta } from '../lib/seo';

export const metadata = pageMeta(
    '/blog/',
    'Skin & Hair Care Blog | Skin Story, Madurai',
    'Simple, honest skin and hair care advice from Skin Story Aesthetic Clinic, Madurai: sun tan, pimples, hair fall, peels, wedding care and more.',
);

const faqs = [
    {
        question: 'Can I follow this advice instead of seeing a doctor?',
        answer: 'These articles are general information. If a problem is painful, spreading or not improving, please see a dermatologist.',
    },
    {
        question: 'How do I know which treatment is right for me?',
        answer: 'Book a consultation. We look at your skin or hair, ask about your health and routine, and then suggest what suits you.',
    },
    {
        question: 'Can I ask a question about an article?',
        answer: 'Yes. Call or WhatsApp +91 74186 23366, or send the form on our contact page.',
    },
];

export default function BlogPage() {
    const [featured, ...rest] = posts;

    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-20">
                <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] bg-gold-light/40 rounded-full blur-3xl" />
                <div className="container mx-auto px-5 sm:px-6 relative z-10">
                    <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5 lg:gap-16 lg:items-end">
                        <h1 className="hero-in text-5xl md:text-6xl lg:text-6xl text-charcoal leading-[1.12]">
                            Skin &amp; Hair Care Tips{' '}
                            <span className="block text-gold-gradient-deep italic pb-2">from Skin Story</span>
                        </h1>
                        <p className="hero-in text-gray-600 text-lg lg:text-xl leading-relaxed max-w-xl lg:pb-4" style={{ animationDelay: '0.15s' }}>
                            Simple advice from our clinic in Madurai, for our sun, our water and our skin.
                        </p>
                    </div>

                    <article className="hero-in group relative mt-10 lg:mt-14 grid lg:grid-cols-2 overflow-hidden rounded-3xl lg:rounded-l-[12rem] bg-white border border-gold-primary/25 shadow-xl" style={{ animationDelay: '0.25s' }}>
                        <div className="relative aspect-[3/2] lg:aspect-auto lg:min-h-[26rem] overflow-hidden">
                            <Image src={featured.image} alt="" fill preload className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                        </div>
                        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                            <p className="font-medium text-gold-dark">{featured.category}, {readingTime(featured)} min read</p>
                            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight">
                                <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0">{featured.title}</Link>
                            </h2>
                            <p className="mt-5 text-gray-600 text-lg leading-relaxed">{featured.description}</p>
                            <span aria-hidden="true" className="mt-8 inline-flex w-fit items-center gap-2 bg-gold-gradient text-charcoal px-7 py-3.5 rounded-full font-bold">
                                Read article
                                <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
                            </span>
                        </div>
                    </article>
                </div>
            </section>

            <section aria-labelledby="more-articles" className="bg-white py-16 lg:py-24">
                <div className="container mx-auto px-5 sm:px-6">
                    <Reveal><h2 id="more-articles" className="text-4xl lg:text-5xl text-charcoal leading-tight">More to read</h2></Reveal>
                    <div className="mt-10 lg:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {rest.map((post, index) => (
                            <Reveal key={post.slug} delay={(index % 3) * 0.1} className="h-full"><BlogCard post={post} /></Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <Faq items={faqs} />
            <InstagramMap />
            <CTA />
            <Footer />
            <FloatingContact />
        </main>
    );
}
