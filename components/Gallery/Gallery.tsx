'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  { id: 1, col: 'tall', gradient: 'from-stone-800 to-stone-600', label: 'Summer 2025' },
  { id: 2, col: 'wide', gradient: 'from-zinc-700 to-zinc-900', label: 'Campaign 01' },
  { id: 3, col: 'square', gradient: 'from-amber-900 to-amber-700', label: 'Editorial' },
  { id: 4, col: 'square', gradient: 'from-slate-800 to-slate-600', label: 'Lookbook' },
  { id: 5, col: 'tall', gradient: 'from-neutral-700 to-neutral-900', label: 'Crafts' },
  { id: 6, col: 'wide', gradient: 'from-stone-700 to-stone-500', label: 'Campaign 02' },
  { id: 7, col: 'square', gradient: 'from-zinc-800 to-zinc-600', label: 'Men\'s Edit' },
];

const heightMap: Record<string, string> = {
  tall: 'h-[500px]',
  wide: 'h-[280px]',
  square: 'h-[320px]',
};

const colMap: Record<string, string> = {
  tall: 'md:row-span-2',
  wide: 'md:col-span-2',
  square: '',
};

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Staggered reveal
      const items = sectionRef.current?.querySelectorAll('.gallery-item');
      items?.forEach((item, i) => {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            scale: 0.9,
            clipPath: 'inset(10% 10% 10% 10% round 16px)',
          },
          {
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            duration: 1,
            ease: 'power4.out',
            delay: i * 0.08,
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // Parallax on individual items
      items?.forEach((item) => {
        const inner = item.querySelector('.gallery-inner');
        if (!inner) return;
        gsap.to(inner, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-oggi-dark section-padding"
      aria-label="Campaign Gallery"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-6 h-px bg-oggi-gold" />
              <span className="font-body text-xs tracking-luxury uppercase text-oggi-gold">
                Campaign Gallery
              </span>
            </div>
            <h2 className="font-display font-light text-[clamp(2.5rem,6vw,5rem)] leading-display tracking-hero text-oggi-white">
              The OGGI
              <br />
              <span className="text-gradient-gold">Aesthetic</span>
            </h2>
          </div>
          <p className="font-body text-oggi-subtle text-sm max-w-xs leading-relaxed">
            Fashion is a visual language. Here&apos;s how OGGI speaks it.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[280px]">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`gallery-item relative overflow-hidden rounded-2xl cursor-pointer group ${colMap[item.col]} ${heightMap[item.col]}`}
            >
              {/* Inner for parallax */}
              <div
                className={`gallery-inner absolute inset-0 bg-gradient-to-br ${item.gradient} w-full h-[120%] -top-[10%]`}
              >
                {/* Abstract fashion visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-16 bg-white/10 rounded-sm" style={{ boxShadow: '0 0 60px rgba(201,169,110,0.1)' }} />
                </div>
                <div className="absolute inset-0 bg-black/20" />
              </div>

              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-black/50 z-10 flex flex-col justify-end p-6 transition-opacity duration-300"
              >
                <span className="font-body text-xs tracking-luxury uppercase text-oggi-gold block mb-2">
                  {item.label}
                </span>
                <span className="font-display text-2xl font-light text-oggi-white">
                  View →
                </span>
              </motion.div>

              {/* Default label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10 bg-gradient-to-t from-black/60 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                <span className="font-body text-xs tracking-luxury uppercase text-oggi-subtle">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="flex justify-center mt-12">
          <motion.a
            href="#"
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-4 glass px-8 py-4 rounded-full text-sm font-body tracking-luxury uppercase text-oggi-subtle hover:text-oggi-gold hover:border-oggi-gold/30 transition-all duration-300"
          >
            <span className="w-4 h-4 rounded-sm bg-gradient-to-br from-purple-500 to-orange-500 flex-shrink-0" />
            Follow @OGGIFashion on Instagram
          </motion.a>
        </div>
      </div>
    </section>
  );
}
