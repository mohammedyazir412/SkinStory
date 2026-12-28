'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { site } from '../lib/site';

interface Post {
    id: string;
    permalink: string;
    mediaUrl?: string | null;
    thumbnailUrl?: string;
    altText?: string | null;
    prunedCaption?: string;
    sizes?: Record<string, { mediaUrl?: string | null } | undefined>;
}

const clinicPhotos = [
    '/images/clinic-reception.webp',
    '/images/opt/advance-clean-up.webp',
    '/images/opt/keratin-treatment.webp',
    '/images/opt/spa-manicure-treatment.webp',
    '/images/opt/carbon-laser-treatment.webp',
    '/images/peeling-tile.webp',
];

const tileClass = 'group/tile relative block aspect-square lg:aspect-auto lg:min-h-40 overflow-hidden';
const imageClass = 'object-cover group-hover/tile:scale-105 transition-transform duration-700';
const storageKey = 'instagram-posts';

const photoOf = (post: Post) => post.sizes?.medium?.mediaUrl || post.thumbnailUrl || post.mediaUrl || '';

/** Shows the six newest Instagram posts. Clinic photos stay in place until a feed is connected, or if it can't load. */
export default function InstagramPosts() {
    const ref = useRef<HTMLDivElement>(null);
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        const el = ref.current;
        if (!site.instagramFeed || !el) return;

        const load = async () => {
            try {
                let found: Post[] = JSON.parse(sessionStorage.getItem(storageKey) || '[]');
                if (!found.length) {
                    const response = await fetch(site.instagramFeed);
                    if (!response.ok) return;
                    const data = await response.json();
                    found = (data.posts as Post[]).filter((post) => post.permalink && photoOf(post)).slice(0, 6);
                    sessionStorage.setItem(storageKey, JSON.stringify(found));
                }
                if (found.length === 6) setPosts(found);
            } catch {
                // Keep the clinic photos
            }
        };

        // The free feed plan counts every request, so only ask for posts when a visitor gets close to them
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();
                load();
            },
            { rootMargin: '400px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className="grid grid-cols-3 gap-1 flex-1">
            {posts.length
                ? posts.map((post) => (
                      <a key={post.id} href={post.permalink} target="_blank" rel="noopener noreferrer" className={tileClass}>
                          <Image src={photoOf(post)} alt={post.altText || post.prunedCaption?.slice(0, 120) || 'Instagram post by Skin Story'} fill className={imageClass} />
                      </a>
                  ))
                : clinicPhotos.map((src) => (
                      <span key={src} className={tileClass}>
                          <Image src={src} alt="" fill className={imageClass} />
                      </span>
                  ))}
        </div>
    );
}
