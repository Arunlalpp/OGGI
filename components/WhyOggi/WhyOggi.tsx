'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  RiLeafLine,
  RiShieldCheckLine,
  RiTruckLine,
  RiCustomerService2Line,
  RiMedalLine,
  RiGlobalLine,
} from 'react-icons/ri';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: RiMedalLine,
    title: 'Premium Quality',
    description: 'Sourced from the finest mills across Europe and Asia, our fabrics meet exacting international standards.',
    metric: '200+',
    metricLabel: 'Fabric suppliers',
  },
  {
    icon: RiLeafLine,
    title: 'Sustainable Fashion',
    description: 'OGGI is committed to reducing our environmental footprint through responsible sourcing and production.',
    metric: '60%',
    metricLabel: 'Eco materials',
  },
  {
    icon: RiShieldCheckLine,
    title: 'Quality Guaranteed',
    description: 'Every garment undergoes rigorous quality testing. Our 30-day quality assurance promise is our commitment to you.',
    metric: '30 Day',
    metricLabel: 'Quality guarantee',
  },
  {
    icon: RiTruckLine,
    title: 'Express Delivery',
    description: 'Fast delivery across 1000+ cities in India. Same-day delivery available in select metro cities.',
    metric: '1000+',
    metricLabel: 'Cities served',
  },
  {
    icon: RiCustomerService2Line,
    title: '24/7 Support',
    description: 'Our dedicated style consultants are available round the clock to assist you with fit, style, and care.',
    metric: '24/7',
    metricLabel: 'Expert support',
  },
  {
    icon: RiGlobalLine,
    title: 'Global Craftsmanship',
    description: 'Inspired by global fashion capitals — designed for the Indian man who moves with confidence.',
    metric: '15+',
    metricLabel: 'Design awards',
  },
];

export default function WhyOggi() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Stagger cards
      gsap.fromTo(
        '.feature-card',
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: { amount: 0.6, from: 'start' },
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.features-grid',
            start: 'top 75%',
            once: true,
          },
        }
      );

      // Marquee animation for the strip
      gsap.to('.marquee-inner', {
        x: '-50%',
        duration: 20,
        ease: 'none',
        repeat: -1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-oggi-black section-padding overflow-hidden"
      aria-label="Why OGGI"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-oggi-accent" />
            <span className="font-body text-xs tracking-luxury uppercase text-oggi-accent">
              The OGGI Difference
            </span>
            <span className="w-12 h-px bg-oggi-accent" />
          </div>
          <h2 className="font-display font-black text-[clamp(2.5rem,6vw,5.5rem)] leading-display tracking-hero uppercase text-oggi-white mb-6">
            Why Choose
            <br />
            <span className="text-gradient-accent">OGGI</span>
          </h2>
          <p className="font-body text-oggi-subtle text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            We don&apos;t just make clothes. We craft experiences that elevate how you carry yourself every day.
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="feature-card glass rounded-2xl p-8 group hover:border-oggi-accent/30 transition-all duration-500 cursor-default"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              {/* Icon */}
              <div className="w-12 h-12 glass-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon size={22} className="text-oggi-accent" />
              </div>

              {/* Metric */}
              <div className="mb-4">
                <span className="font-display text-3xl font-black text-gradient-accent">
                  {feature.metric}
                </span>
                <span className="font-body text-xs tracking-luxury uppercase text-oggi-muted ml-2">
                  {feature.metricLabel}
                </span>
              </div>

              <h3 className="font-body font-medium text-oggi-white text-lg mb-3">
                {feature.title}
              </h3>
              <p className="font-body text-oggi-subtle text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Hover line */}
              <div className="mt-6 h-px bg-gradient-to-r from-oggi-accent/0 via-oggi-accent/30 to-oggi-accent/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee Strip */}
      <div className="mt-24 border-y border-oggi-border overflow-hidden py-4">
        <div className="marquee-inner flex gap-12 whitespace-nowrap" style={{ width: 'max-content' }}>
          {Array(4)
            .fill(null)
            .flatMap(() => [
              'Premium Quality',
              '·',
              'Expert Craftsmanship',
              '·',
              'Sustainable Fashion',
              '·',
              'Global Inspiration',
              '·',
              'Indian Heritage',
              '·',
              'Modern Design',
              '·',
            ])
            .map((item, i) => (
              <span
                key={i}
                className={`font-body text-sm tracking-luxury uppercase ${
                  item === '·' ? 'text-oggi-accent' : 'text-oggi-muted'
                }`}
              >
                {item}
              </span>
            ))}
        </div>
      </div>
    </section>
  );
}
