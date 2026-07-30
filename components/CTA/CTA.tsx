'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { RiMapPinLine, RiMailLine, RiArrowRightLine } from 'react-icons/ri';
import VideoPlayer from '@/components/VideoPlayer/VideoPlayer';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Cinematic text reveal
      gsap.fromTo(
        '.cta-title span',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.cta-form',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cta-form',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative min-h-screen overflow-hidden"
      aria-label="Call to action"
    >
      {/* Background Video */}
      <div className="absolute inset-0">
        <VideoPlayer
          src="/videos/cta.mp4"
          poster="/images/cta-poster.jpg"
          className="w-full h-full"
          objectFit="cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-oggi-black via-black/70 to-oggi-black" />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen section-padding px-6">
        {/* Tag */}
        <div className="flex items-center gap-4 mb-10">
          <span className="w-12 h-px bg-oggi-white/30" />
          <span className="font-body text-xs tracking-luxury uppercase text-oggi-subtle">
            Join the OGGI World
          </span>
          <span className="w-12 h-px bg-oggi-white/30" />
        </div>

        {/* Headline */}
        <div className="cta-title text-center mb-8">
          <h2 className="font-display font-black text-[clamp(3rem,8vw,8rem)] leading-hero tracking-hero uppercase text-oggi-white">
            <span className="block">Dress Like</span>
            <span className="block text-gradient-accent">You Mean It.</span>
          </h2>
        </div>

        <p className="font-body text-oggi-subtle text-base md:text-lg text-center max-w-lg mb-16 leading-relaxed">
          Be the first to know about new collections, exclusive drops, and members-only offers.
        </p>

        {/* Newsletter Form */}
        <div className="cta-form w-full max-w-lg mb-16">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex gap-0 glass rounded-full overflow-hidden border border-oggi-border">
              <div className="flex items-center pl-6 text-oggi-muted">
                <RiMailLine size={18} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                aria-label="Email for newsletter"
                className="flex-1 bg-transparent px-4 py-4 text-sm font-body text-oggi-white placeholder:text-oggi-muted focus:outline-none"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-8 py-4 bg-oggi-accent text-oggi-white font-body text-sm tracking-luxury uppercase font-medium rounded-full m-1 hover:bg-oggi-accent-light transition-colors duration-200"
              >
                Subscribe
                <RiArrowRightLine size={14} />
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-accent rounded-full px-8 py-4 text-center"
            >
              <span className="text-oggi-accent font-body text-sm tracking-luxury">
                ✓ Welcome to the OGGI family. Look out for exclusives.
              </span>
            </motion.div>
          )}
          <p className="text-oggi-muted font-body text-xs text-center mt-3">
            No spam. Unsubscribe anytime. Your privacy is respected.
          </p>
        </div>

        {/* Store Locator */}
        <motion.button
          whileHover={{ y: -2 }}
          className="flex items-center gap-3 text-sm font-body tracking-luxury uppercase text-oggi-subtle hover:text-oggi-white transition-colors duration-300 group"
        >
          <RiMapPinLine size={16} className="text-oggi-white" />
          Find a Store Near You
          <span className="w-0 group-hover:w-6 h-px bg-oggi-white/40 transition-all duration-300" />
        </motion.button>
      </div>
    </section>
  );
}
