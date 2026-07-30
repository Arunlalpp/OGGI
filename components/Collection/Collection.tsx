'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import VideoPlayer from '@/components/VideoPlayer/VideoPlayer';

gsap.registerPlugin(ScrollTrigger);

const collections = [
    {
        id: 'summer',
        label: 'SS 2025',
        name: 'Summer\nElegance',
        desc: 'Light fabrics meet bold silhouettes in our summer masterpiece collection.',
        video: '/videos/collection-1.mp4',
        poster: '/images/collection-1.jpg',
        tag: 'New Arrivals',
    },
    {
        id: 'formal',
        label: 'Core Line',
        name: 'Power\nSuiting',
        desc: 'Command every boardroom with precision-cut formal wear redefining the modern professional.',
        video: '/videos/collection-2.mp4',
        poster: '/images/collection-2.jpg',
        tag: 'Bestseller',
    },
    {
        id: 'casual',
        label: 'Lifestyle',
        name: 'Weekend\nEditorial',
        desc: 'Premium casuals that move with you — from brunch to street to evening.',
        video: '/videos/collection-3.mp4',
        poster: '/images/collection-3.jpg',
        tag: 'Trending',
    },
    {
        id: 'essentials',
        label: 'Core Line',
        name: 'Studio\nEssentials',
        desc: 'Clean, considered basics built on quality fabric — the foundation of every wardrobe.',
        video: '/videos/collection-4.mp4',
        poster: '/images/collection-4.jpg',
        tag: 'New Arrivals',
    },
];

export default function Collection() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const ctx = gsap.context(() => {
            const cards = sectionRef.current?.querySelectorAll('.collection-card');

            cards?.forEach((card, i) => {
                // Card entrance
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 80, clipPath: 'inset(20% 5% 0% 5%)' },
                    {
                        opacity: 1,
                        y: 0,
                        clipPath: 'inset(0% 0% 0% 0%)',
                        duration: 1.2,
                        ease: 'power4.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 80%',
                            once: true,
                        },
                        delay: i * 0.15,
                    }
                );
            });

            // Horizontal scroll feel — pin the section and scrub the track
            // across it on every breakpoint (not desktop-only), driven by the
            // same vertical scroll used everywhere else on the page.
            const track = sectionRef.current?.querySelector('.collection-track') as HTMLElement;
            if (track) {
                const totalWidth = track.scrollWidth - track.parentElement!.clientWidth;
                gsap.to(track, {
                    x: -totalWidth,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top top',
                        end: `+=${totalWidth + 200}`,
                        pin: true,
                        scrub: 1,
                        anticipatePin: 1,
                    },
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="collection"
            className="relative bg-oggi-dark overflow-hidden"
            aria-label="Collections"
        >
            {/* Header */}
            <div className="max-w-[1600px] mx-auto px-6 md:px-12 pt-24 pb-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <span className="w-6 h-px bg-oggi-white/30" />
                            <span className="font-body text-xs tracking-luxury uppercase text-oggi-subtle">
                                Collections 2025
                            </span>
                        </div>
                        <h2 className="font-display font-black text-[clamp(3rem,7vw,6rem)] leading-display tracking-hero uppercase text-oggi-white">
                            Latest
                            <br />
                            <span className="text-gradient-accent">Drops</span>
                        </h2>
                    </div>
                    <p className="font-body text-oggi-subtle text-sm md:text-base max-w-xs leading-relaxed">
                        Each collection is a chapter in the OGGI story — crafted for moments that matter.
                    </p>
                </div>
            </div>

            {/* Cards Track — GSAP pin+scrub drives horizontal movement on every breakpoint */}
            <div className="overflow-hidden">
                <div className="collection-track flex gap-6 px-6 md:px-12 pb-24" style={{ width: 'max-content' }}>
                    {collections.map((col) => (
                        <div
                            key={col.id}
                            className="collection-card relative flex-shrink-0 w-[85vw] md:w-[55vw] lg:w-[40vw] h-[70vh] min-h-[500px] overflow-hidden rounded-2xl group"
                        >
                            {/* Video */}
                            <VideoPlayer
                                src={col.video}
                                poster={col.poster}
                                className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                                objectFit="cover"
                                alwaysPlay
                            />

                            {/* Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />

                            {/* Tag */}
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="absolute top-6 left-6 z-20"
                            >
                                <span className="glass px-4 py-1.5 text-oggi-white font-body text-xs tracking-luxury uppercase rounded-full">
                                    {col.tag}
                                </span>
                            </motion.div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                                <span className="font-body text-xs tracking-luxury uppercase text-oggi-subtle block mb-3">
                                    {col.label}
                                </span>
                                <h3
                                    className="font-display font-black text-[clamp(2rem,4vw,3.5rem)] leading-display tracking-hero uppercase text-oggi-white mb-4"
                                    style={{ whiteSpace: 'pre-line' }}
                                >
                                    {col.name}
                                </h3>
                                <p className="font-body text-oggi-subtle text-sm leading-relaxed mb-6 max-w-xs">
                                    {col.desc}
                                </p>
                                <motion.button
                                    whileHover={{ x: 6 }}
                                    className="flex items-center gap-3 text-sm font-body tracking-luxury uppercase text-oggi-white group"
                                >
                                    <span>Shop Collection</span>
                                    <span className="w-6 h-px bg-oggi-white/40 group-hover:w-10 transition-all duration-300" />
                                </motion.button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
