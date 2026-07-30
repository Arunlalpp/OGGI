'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import VideoPlayer from '@/components/VideoPlayer/VideoPlayer';

gsap.registerPlugin(ScrollTrigger);

const materials = [
  { name: 'Egyptian Cotton', origin: 'Egypt', description: 'Ultra-fine 200 thread count weave' },
  { name: 'Italian Linen', origin: 'Italy', description: 'Breathable luxury for warm climates' },
  { name: 'Merino Wool', origin: 'Australia', description: 'Temperature-regulating natural fibre' },
  { name: 'Silk Blend', origin: 'India', description: 'Heritage craftsmanship meets modern design' },
];

export default function Craftsmanship() {
  const sectionRef = useRef<HTMLElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  // The full-bleed pinned video reveal is a desktop-mouse enhancement — on
  // touch devices it becomes a normal banner above the content instead, to
  // avoid cramming everything into one pinned viewport.
  const [simple, setSimple] = useState<boolean | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const isNarrow = window.matchMedia('(max-width: 1023px)').matches;
    setSimple(reduced || isTouch || isNarrow);
  }, []);

  useEffect(() => {
    if (simple === null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const craftLines = textBlockRef.current?.querySelectorAll('.craft-line');

      if (simple) {
        // Simple reveal, no pin: fade text and materials in as they scroll by.
        if (craftLines) {
          gsap.fromTo(
            craftLines,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.12,
              duration: 0.6,
              ease: 'power3.out',
              scrollTrigger: { trigger: textBlockRef.current, start: 'top 80%', once: true },
            }
          );
        }
      } else {
        // Pinned section with scroll-driven text (desktop)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=200%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              progressRef.current = self.progress;
            },
          },
        });

        if (craftLines) {
          tl.fromTo(craftLines, { opacity: 0.2, x: -30 }, { opacity: 1, x: 0, stagger: 0.2, ease: 'none' });
        }

        tl.fromTo(
          '.craft-video-mask',
          { clipPath: 'inset(30% 20% 30% 20% round 24px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' },
          0
        );
      }

      // Counter numbers
      const counters = sectionRef.current?.querySelectorAll('.craft-counter');
      counters?.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0');
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counter,
            start: 'top 80%',
            once: true,
          },
          onUpdate: () => {
            counter.textContent = Math.round(obj.val).toString();
          },
        });
      });

      // Material items stagger
      gsap.fromTo(
        '.material-item',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.material-list',
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [simple]);

  return (
    <section
      ref={sectionRef}
      id="craftsmanship"
      className="relative bg-oggi-charcoal overflow-hidden"
      aria-label="Craftsmanship"
    >
      <div className="relative w-full flex flex-col lg:h-screen lg:flex-row lg:items-center">
        {/* Video: normal banner on mobile/tablet, full-bleed pinned mask on desktop */}
        <div
          className="craft-video-mask relative w-full h-[45vh] min-h-[320px] lg:absolute lg:inset-0 lg:h-full lg:min-h-0"
          style={{ clipPath: simple ? undefined : 'inset(30% 20% 30% 20% round 24px)' }}
        >
          <VideoPlayer
            src="/videos/craftsmanship.mp4"
            poster="/images/craftsmanship-poster.jpg"
            className="w-full h-full"
            objectFit="cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 py-16 md:px-12 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div ref={textBlockRef}>
              <div className="flex items-center gap-4 mb-10">
                <span className="w-6 h-px bg-oggi-white/30" />
                <span className="font-body text-xs tracking-luxury uppercase text-oggi-subtle">
                  Craftsmanship
                </span>
              </div>

              <div className="mb-10">
                <div className="craft-line overflow-hidden mb-2">
                  <h2 className="font-display font-black text-[clamp(2.5rem,5vw,5rem)] leading-display tracking-hero uppercase text-oggi-white">
                    Every stitch
                  </h2>
                </div>
                <div className="craft-line overflow-hidden mb-2">
                  <h2 className="font-display font-black text-[clamp(2.5rem,5vw,5rem)] leading-display tracking-hero uppercase text-gradient-accent">
                    tells a story
                  </h2>
                </div>
                <div className="craft-line overflow-hidden">
                  <h2 className="font-display font-black text-[clamp(2.5rem,5vw,5rem)] leading-display tracking-hero uppercase text-oggi-white">
                    of mastery.
                  </h2>
                </div>
              </div>

              <p className="font-body text-oggi-subtle text-base md:text-lg leading-relaxed max-w-md mb-12">
                Our artisans spend decades perfecting their craft. Every OGGI garment passes through 48 quality checkpoints before it reaches you.
              </p>

              {/* Stats */}
              <div className="flex gap-10">
                <div>
                  <div className="flex items-end gap-1">
                    <span className="craft-counter font-display text-5xl font-black text-oggi-white" data-target="48">0</span>
                    <span className="font-display text-2xl font-black text-oggi-white mb-1">+</span>
                  </div>
                  <p className="font-body text-xs tracking-luxury uppercase text-oggi-muted">QC Points</p>
                </div>
                <div>
                  <div className="flex items-end gap-1">
                    <span className="craft-counter font-display text-5xl font-black text-oggi-white" data-target="30">0</span>
                    <span className="font-display text-2xl font-black text-oggi-white mb-1">+</span>
                  </div>
                  <p className="font-body text-xs tracking-luxury uppercase text-oggi-muted">Years Expertise</p>
                </div>
                <div>
                  <div className="flex items-end gap-1">
                    <span className="craft-counter font-display text-5xl font-black text-oggi-white" data-target="100">0</span>
                    <span className="font-display text-2xl font-black text-oggi-white mb-1">%</span>
                  </div>
                  <p className="font-body text-xs tracking-luxury uppercase text-oggi-muted">Premium Fabric</p>
                </div>
              </div>
            </div>

            {/* Right: Materials */}
            <div className="material-list">
              <h3 className="font-body text-xs tracking-luxury uppercase text-oggi-subtle mb-8">
                Our Materials
              </h3>
              <div className="flex flex-col gap-0">
                {materials.map((mat) => (
                  <motion.div
                    key={mat.name}
                    className="material-item flex flex-col gap-2 py-5 border-b border-oggi-border/50 group cursor-pointer md:flex-row md:items-center md:justify-between md:gap-0"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div>
                      <span className="font-body text-xs tracking-luxury uppercase text-oggi-muted block mb-1">
                        {mat.origin}
                      </span>
                      <h4 className="font-display text-xl font-black text-oggi-white group-hover:text-oggi-accent transition-colors duration-300">
                        {mat.name}
                      </h4>
                    </div>
                    <div className="md:text-right">
                      <p className="font-body text-sm text-oggi-subtle">{mat.description}</p>
                    </div>
                    <span className="hidden text-oggi-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-4 md:inline-block">
                      →
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
