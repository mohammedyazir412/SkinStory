import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import BlogCard from '../../components/BlogCard';
import CTA from '../../components/CTA';
import Faq from '../../components/Faq';
import FloatingContact from '../../components/FloatingContact';
import Footer from '../../components/Footer';
import InstagramMap from '../../components/InstagramMap';
import JsonLd from '../../components/JsonLd';
import LinkedText from '../../components/LinkedText';
import Navbar from '../../components/Navbar';
import Reveal from '../../components/Reveal';
import { formatDate, posts, readingTime } from '../../lib/blog';
import { imageAlt } from '../../lib/imageAlt';
import { baseUrl, pageMeta } from '../../lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const post = posts.find((item) => item.slug === slug);
    return post ? pageMeta(`/blog/${slug}/`, post.metaTitle, post.description, post.image.split('/').pop()?.replace('.webp', '')) : {};
}

const sectionId = (index: number) => `part-${index + 1}`;

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = posts.find((item) => item.slug === slug);
    if (!post) notFound();

    // Same category first, then the rest
    const others = posts.filter((item) => item.slug !== slug);
    const related = [...others.filter((item) => item.category === post.category), ...others.filter((item) => item.category !== post.category)].slice(0, 3);

    return (
        <main className="min-h-screen bg-cream">
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@type': 'BlogPosting',
                    headline: post.title,
                    description: post.description,
                    image: `${baseUrl}${post.image}`,
                    datePublished: post.date,
                    dateModified: post.updated ?? post.date,
                    mainEntityOfPage: `${baseUrl}/blog/${slug}/`,
                    author: post.author
                        ? { '@type': 'Person', name: post.author.name, jobTitle: post.author.role, url: `${baseUrl}/about/` }
                        : { '@type': 'Organization', '@id': `${baseUrl}/#clinic`, name: 'Skin Story Aesthetic Clinic', url: `${baseUrl}/` },
                    publisher: { '@id': `${baseUrl}/#clinic` },
                }}
            />
            <Navbar />

            <section className="relative overflow-hidden pt-32 pb-14 lg:pt-40 lg:pb-20">
                <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] bg-gold-light/40 rounded-full blur-3xl" />
                <div className="container mx-auto px-5 sm:px-6 relative z-10 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
                    <div className="hero-in">
                        <Link href="/blog" className="group inline-flex items-center gap-2 py-2 font-medium text-gold-dark hover:text-charcoal transition-colors">
                            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                            All articles
                        </Link>
                        <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.15]">{post.title}</h1>
                        <p className="mt-6 text-gray-600">
                            {post.category}, {readingTime(post)} min read. Updated <time dateTime={post.updated ?? post.date}>{formatDate(post.updated ?? post.date)}</time>
                        </p>
                        <p className="mt-1 text-gray-600">By {post.author ? `${post.author.name}, ${post.author.role}` : 'Skin Story Aesthetic Clinic'}</p>
                    </div>
                    <div className="relative w-full max-w-xl mx-auto aspect-[3/2] lg:aspect-[5/4]">
                        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl lg:rounded-l-[12rem] border border-gold-primary/50" />
                        <div className="relative h-full w-full overflow-hidden rounded-3xl lg:rounded-l-[12rem] border-8 border-white shadow-2xl">
                            <Image src={post.image} alt={imageAlt(post.image)} fill preload fetchPriority="high" className="object-cover slow-zoom" />
                        </div>
                    </div>
                </div>
            </section>

            <div className="bg-white py-14 lg:py-20">
                <div className="container mx-auto px-5 sm:px-6 grid lg:grid-cols-[17rem_minmax(0,44rem)] gap-10 lg:gap-20">
                    <aside className="hidden lg:block">
                        <nav aria-labelledby="in-this-article" className="sticky top-28">
                            <h2 id="in-this-article" className="text-xl text-charcoal">In this article</h2>
                            <ol className="mt-4 border-l border-gold-primary/40">
                                {post.sections.map(({ heading }, index) => (
                                    <li key={heading}>
                                        <a href={`#${sectionId(index)}`} className="block -ml-px border-l-2 border-transparent py-2 pl-5 text-gray-600 leading-snug hover:border-gold-dark hover:text-charcoal transition-colors">{heading}</a>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                    </aside>

                    <article className="text-lg leading-relaxed text-gray-600">
                        <div className="rounded-3xl bg-[#F6ECD8] p-6 sm:p-8">
                            <h2 className="text-2xl text-charcoal">The short answer</h2>
                            <p className="mt-3 text-charcoal">{post.summary}</p>
                        </div>

                        {post.sections.map(({ heading, paragraphs = [], points = [] }, index) => (
                            <section key={heading} id={sectionId(index)} className="mt-12">
                                <h2 className="text-3xl lg:text-4xl text-charcoal leading-tight">{heading}</h2>
                                {paragraphs.map((text) => <p key={text} className="mt-4"><LinkedText text={text} /></p>)}
                                {points.length > 0 && (
                                    <ul className="mt-5 space-y-3">
                                        {points.map((text) => (
                                            <li key={text} className="flex items-baseline gap-4">
                                                <span className="w-2 h-2 shrink-0 -translate-y-0.5 rounded-full bg-gold-primary" />
                                                <span><LinkedText text={text} /></span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        ))}

                        <p className="mt-12 border-t border-gold-primary/40 pt-6 text-base">
                            This article is general information and does not replace advice from a doctor who has seen your skin or hair.
                        </p>
                        <Link href={post.service.href} className="sheen group mt-8 inline-flex items-center gap-2 bg-gold-gradient text-charcoal px-8 py-4 rounded-full font-bold hover:-translate-y-0.5 hover:shadow-xl transition-all">
                            See {post.service.title}
                            <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" aria-hidden="true" />
                        </Link>
                    </article>
                </div>
            </div>

            <Faq items={post.faqs} />

            <section aria-labelledby="related" className="bg-white py-16 lg:py-24">
                <div className="container mx-auto px-5 sm:px-6">
                    <Reveal><h2 id="related" className="text-4xl lg:text-5xl text-charcoal leading-tight">Read next</h2></Reveal>
                    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {related.map((item, index) => (
                            <Reveal key={item.slug} delay={index * 0.1} className="h-full"><BlogCard post={item} /></Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <InstagramMap />
            <CTA />
            <Footer />
            <FloatingContact />
        </main>
    );
}
