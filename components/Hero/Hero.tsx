'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { RiArrowDownLine } from 'react-icons/ri';
import VideoPlayer from '@/components/VideoPlayer/VideoPlayer';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const videoOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Video overlay reveal
      tl.fromTo(
        videoOverlayRef.current,
        { opacity: 1 },
        { opacity: 0.55, duration: 2, ease: 'power2.out' }
      );

      // Headline lines
      const lines = headlineRef.current?.querySelectorAll('.hero-line');
      if (lines) {
        tl.fromTo(
          lines,
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: 'power4.out' },
          '-=1.5'
        );
      }

      // Subtitle
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      );

      // CTA
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      );

      // Scroll indicator
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.3'
      );

      // Scroll-driven parallax on hero content
      gsap.to(headlineRef.current, {
        yPercent: 30,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Scale video on scroll
      gsap.to('.hero-video-wrap', {
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToNext = () => {
    const next = sectionRef.current?.nextElementSibling;
    if (next) {
      const lenis = (window as typeof window & { lenis?: { scrollTo: (el: Element, options: object) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(next, { duration: 1.5 });
      } else {
        next.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[600px] overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Video */}
      <div className="hero-video-wrap absolute inset-0 w-full h-full">
        <VideoPlayer
          src="/videos/hero.mp4"
          poster="/images/hero-poster.jpg"
          className="w-full h-full"
          objectFit="cover"
        />
      </div>

      {/* Gradient overlays */}
      <div
        ref={videoOverlayRef}
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80 z-10"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent z-10" />

      {/* Hero Content */}
      <div className="relative z-20 flex flex-col justify-end h-full pb-24 md:pb-32 px-6 md:px-16 lg:px-24 max-w-[1600px] mx-auto">
        {/* Tag line */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-10 h-px bg-oggi-gold" />
          <span className="text-oggi-gold font-body text-xs tracking-luxury uppercase">
            New Collection 2025
          </span>
        </motion.div>

        {/* Headline */}
        <div ref={headlineRef} className="mb-8 overflow-hidden">
          <div className="hero-line overflow-hidden">
            <h1 className="font-display font-light text-[clamp(3.5rem,10vw,10rem)] leading-hero tracking-hero text-oggi-white">
              Crafted for
            </h1>
          </div>
          <div className="hero-line overflow-hidden">
            <h1 className="font-display font-light text-[clamp(3.5rem,10vw,10rem)] leading-hero tracking-hero text-gradient-gold">
              the Modern
            </h1>
          </div>
          <div className="hero-line overflow-hidden">
            <h1 className="font-display font-light text-[clamp(3.5rem,10vw,10rem)] leading-hero tracking-hero text-oggi-white">
              Man.
            </h1>
          </div>
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-body text-sm md:text-base text-oggi-subtle tracking-luxury uppercase max-w-md mb-12 opacity-0"
        >
          Premium Menswear · Timeless Elegance · Indian Craftsmanship
        </p>

        {/* CTA */}
        <div ref={ctaRef} className="flex flex-wrap items-center gap-6 opacity-0">
          <button className="group relative px-10 py-4 bg-oggi-gold text-oggi-black font-body text-sm tracking-luxury uppercase font-medium overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,169,110,0.4)]">
            <span className="relative z-10">Explore Collection</span>
            <span className="absolute inset-0 bg-oggi-gold-light transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out" />
          </button>
          <button className="group flex items-center gap-3 text-sm font-body tracking-luxury uppercase text-oggi-subtle hover:text-oggi-white transition-colors duration-300">
            <span className="w-8 h-px bg-oggi-gold group-hover:w-12 transition-all duration-300" />
            Watch Story
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-0"
      >
        <button
          onClick={scrollToNext}
          aria-label="Scroll down"
          className="flex flex-col items-center gap-2 text-oggi-subtle hover:text-oggi-gold transition-colors duration-300"
        >
          <span className="text-[10px] font-body tracking-luxury uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <RiArrowDownLine size={16} />
          </motion.div>
        </button>
      </div>

      {/* Side text decoration */}
      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-4">
        <span
          className="font-body text-[10px] tracking-luxury uppercase text-oggi-muted"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          oggi.in
        </span>
        <span className="w-px h-16 bg-gradient-to-b from-oggi-gold/50 to-transparent" />
      </div>
    </section>
  );
}
