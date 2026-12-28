import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { readingTime, type BlogPost } from '../lib/blog';

export default function BlogCard({ post }: { post: BlogPost }) {
    return (
        <article className="group relative flex h-full flex-col rounded-3xl bg-white border border-gold-primary/25 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-gold-primary/20 hover:-translate-y-2 transition-all duration-500">
            <div className="relative aspect-[3/2] overflow-hidden">
                <Image src={post.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="flex flex-1 flex-col p-6 lg:p-7">
                <p className="text-sm font-medium text-gold-dark">{post.category}, {readingTime(post)} min read</p>
                <h3 className="mt-3 text-2xl text-charcoal leading-snug group-hover:text-gold-dark transition-colors">
                    {/* The link covers the whole card */}
                    <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link>
                </h3>
                <p className="mt-3 mb-6 text-gray-600 leading-relaxed">{post.description}</p>
                <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 font-semibold text-charcoal">
                    Read article
                    <ArrowRight size={18} className="text-gold-dark group-hover:translate-x-1.5 transition-transform" />
                </span>
            </div>
        </article>
    );
}
