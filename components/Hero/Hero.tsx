'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RiArrowDownLine } from 'react-icons/ri';
import { useScrollScrub } from '@/hooks/useScrollScrub';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const fillRef = useRef<HTMLSpanElement>(null);
    const headlineRef = useRef<HTMLDivElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    // Scroll-scrubbing a 400vh pinned video is a desktop-mouse enhancement —
    // on touch devices (phones, tablets) and reduced-motion it's replaced by
    // a normal lightweight autoplay hero. This also means only one video
    // variant is ever mounted, instead of downloading both.
    const [simpleMode, setSimpleMode] = useState<boolean | null>(null);

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        const isNarrow = window.matchMedia('(max-width: 767px)').matches;
        setSimpleMode(reduced || isTouch || isNarrow);
    }, []);

    // Content fades out over the first 16% of scroll so the video takes over.
    const onProgress = useCallback((p: number) => {
        const fade = 1 - Math.min(Math.max(p / 0.16, 0), 1);
        if (overlayRef.current) {
            overlayRef.current.style.opacity = String(fade);
            overlayRef.current.style.transform = `translateY(${-(1 - fade) * 24}px)`;
            overlayRef.current.style.pointerEvents = fade < 0.05 ? 'none' : 'auto';
        }
        if (fillRef.current) fillRef.current.style.width = `${(p * 100).toFixed(2)}%`;
    }, []);

    useScrollScrub({
        trigger: sectionRef,
        video: videoRef,
        enabled: simpleMode === false,
        ease: 1,
        onProgress,
    });

    // Simple mode: quiet autoplay loop instead of scroll-scrubbing.
    useEffect(() => {
        if (!simpleMode) return;
        const v = videoRef.current;
        if (!v) return;
        v.loop = true;
        v.muted = true;
        v.play().catch(() => undefined);
    }, [simpleMode]);

    // Intro reveal: plays once on mount, independent of scroll.
    useEffect(() => {
        if (simpleMode === null) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 0.3 });

            const lines = headlineRef.current?.querySelectorAll('.hero-line');
            if (lines) {
                tl.fromTo(
                    lines,
                    { yPercent: 120, opacity: 0 },
                    { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out' }
                );
            }

            tl.fromTo(
                subtitleRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
                '-=0.6'
            );

            tl.fromTo(
                ctaRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
                '-=0.5'
            );
        }, sectionRef);

        return () => ctx.revert();
    }, [simpleMode]);

    // Avoid a hydration flash: render the simple layout on the server/first
    // paint, then switch once the client has measured the real viewport.
    const useScrub = simpleMode === false;

    return (
        <section
            ref={sectionRef}
            id="top"
            aria-label="Watch the OGGI story come together"
            className={useScrub ? 'relative w-full h-[400vh]' : 'relative w-full h-screen min-h-[600px]'}
        >
            <div
                className={
                    useScrub
                        ? 'sticky top-0 w-full h-screen overflow-hidden'
                        : 'relative w-full h-screen min-h-[600px] overflow-hidden'
                }
            >
                {/* Hero video — desktop gets the scroll-scrubbed cinematic cut,
                    touch/mobile gets a normal lightweight autoplay loop. */}
                <video
                    ref={videoRef}
                    poster={useScrub ? '/images/hero-poster.jpg' : '/images/hero-poster-mobile.jpg'}
                    muted
                    playsInline
                    preload={simpleMode === null ? 'none' : 'auto'}
                    disablePictureInPicture
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    {simpleMode !== null && (
                        <source src={useScrub ? '/videos/hero-desktop.mp4' : '/videos/hero-mobile.mp4'} type="video/mp4" />
                    )}
                </video>

                {/* Gradient overlays */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80 z-10" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent z-10" />

                {/* Hero Content — fades out early as the scrub takes over */}
                <div
                    ref={overlayRef}
                    className="absolute inset-0 z-20 flex flex-col justify-end h-full pb-14 md:pb-32 px-6 md:px-16 lg:px-24 max-w-[1600px] mx-auto"
                >
                    {/* Tag line */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="flex items-center gap-3 mb-4 md:mb-8"
                    >
                        <span className="w-10 h-px bg-oggi-white/30" />
                        <span className="text-oggi-subtle font-body text-xs tracking-luxury uppercase">
                            New Collection 2025
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <div ref={headlineRef} className="mb-4 md:mb-8 overflow-hidden">
                        <div className="hero-line overflow-hidden">
                            <h1 className="font-display font-black text-[clamp(2.5rem,11vw,10rem)] leading-hero tracking-hero uppercase text-oggi-white">
                                Crafted for
                            </h1>
                        </div>
                        <div className="hero-line overflow-hidden">
                            <h1 className="font-display font-black text-[clamp(2.5rem,11vw,10rem)] leading-hero tracking-hero uppercase text-gradient-accent">
                                the Modern
                            </h1>
                        </div>
                        <div className="hero-line overflow-hidden">
                            <h1 className="font-display font-black text-[clamp(2.5rem,11vw,10rem)] leading-hero tracking-hero uppercase text-oggi-white">
                                Man.
                            </h1>
                        </div>
                    </div>

                    {/* Subtitle */}
                    <p
                        ref={subtitleRef}
                        className="font-body text-sm md:text-base text-oggi-subtle tracking-luxury uppercase max-w-md mb-6 md:mb-12 opacity-0"
                    >
                        Premium Menswear · Timeless Elegance · Indian Craftsmanship
                    </p>

                    {/* CTA */}
                    <div ref={ctaRef} className="flex flex-wrap items-center gap-4 md:gap-6 opacity-0">
                        <button className="group relative px-10 py-4 bg-oggi-accent text-oggi-white font-body text-sm tracking-luxury uppercase font-medium overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(65,105,225,0.4)]">
                            <span className="relative z-10">Explore Collection</span>
                            <span className="absolute inset-0 bg-oggi-accent-light transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out" />
                        </button>
                        <button className="group flex items-center gap-3 text-sm font-body tracking-luxury uppercase text-oggi-subtle hover:text-oggi-white transition-colors duration-300">
                            <span className="w-8 h-px bg-oggi-white/40 group-hover:w-12 transition-all duration-300" />
                            Watch Story
                        </button>
                    </div>

                    {/* Side text decoration */}
                    <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-4">
                        <span
                            className="font-body text-[10px] tracking-luxury uppercase text-oggi-muted"
                            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
                        >
                            oggi.in
                        </span>
                        <span className="w-px h-16 bg-gradient-to-b from-oggi-white/30 to-transparent" />
                    </div>
                </div>

                {/* Scrub HUD — communicates that scrolling drives the video */}
                {useScrub && (
                    <div
                        aria-hidden
                        className="absolute inset-x-6 bottom-8 z-20 mx-auto flex max-w-[1600px] items-center gap-3 font-body text-[10px] uppercase tracking-luxury text-oggi-subtle md:inset-x-16 lg:inset-x-24"
                    >
                        <span className="relative h-px flex-1 overflow-hidden bg-oggi-border">
                            <span ref={fillRef} className="absolute inset-y-0 left-0 w-0 bg-oggi-white" />
                        </span>
                        <span className="whitespace-nowrap">Scroll to reveal</span>
                    </div>
                )}

                {!useScrub && simpleMode !== null && (
                    <motion.div
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-oggi-subtle/60"
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        aria-hidden
                    >
                        <RiArrowDownLine size={22} />
                    </motion.div>
                )}
            </div>
        </section>
    );
}
