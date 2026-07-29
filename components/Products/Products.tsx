'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { RiHeartLine, RiHeartFill } from 'react-icons/ri';
import { useState } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  badge?: string;
  gradient: string;
  featured?: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Milano Linen Blazer',
    category: 'Formal Wear',
    price: '₹8,990',
    originalPrice: '₹12,990',
    badge: 'New',
    gradient: 'from-stone-700 via-stone-600 to-stone-800',
    featured: true,
  },
  {
    id: 2,
    name: 'Executive Slim Chinos',
    category: 'Trousers',
    price: '₹3,490',
    gradient: 'from-zinc-700 via-zinc-600 to-zinc-800',
  },
  {
    id: 3,
    name: 'Merino Polo Classic',
    category: 'Casual',
    price: '₹2,990',
    badge: 'Bestseller',
    gradient: 'from-slate-700 via-slate-600 to-slate-800',
  },
  {
    id: 4,
    name: 'Heritage Kurta Set',
    category: 'Ethnic Fusion',
    price: '₹5,990',
    originalPrice: '₹7,990',
    gradient: 'from-amber-800 via-amber-700 to-amber-900',
    featured: true,
  },
  {
    id: 5,
    name: 'The Oxford Shirt',
    category: 'Formal',
    price: '₹2,490',
    gradient: 'from-blue-900 via-blue-800 to-blue-950',
  },
  {
    id: 6,
    name: 'Weekend Cargo Pants',
    category: 'Casual',
    price: '₹3,990',
    badge: 'Trending',
    gradient: 'from-neutral-700 via-neutral-600 to-neutral-800',
  },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`group relative ${product.featured ? 'row-span-2' : ''}`}
    >
      <div className="relative overflow-hidden rounded-2xl bg-oggi-charcoal cursor-pointer">
        {/* Product Image Placeholder with gradient */}
        <div
          className={`w-full bg-gradient-to-br ${product.gradient} transition-transform duration-700 group-hover:scale-105`}
          style={{ height: product.featured ? '520px' : '360px' }}
        >
          {/* Simulated product visual */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-32 md:w-32 md:h-44 bg-white/10 rounded-lg backdrop-blur-sm border border-white/10" />
          </div>
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-4 left-4 glass-accent px-3 py-1 text-oggi-accent font-body text-xs tracking-luxury uppercase rounded-full z-10">
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-4 right-4 z-10 p-2 glass rounded-full text-oggi-white hover:text-oggi-accent transition-colors duration-200"
        >
          {wishlisted ? (
            <RiHeartFill size={16} className="text-oggi-accent" />
          ) : (
            <RiHeartLine size={16} />
          )}
        </button>

        {/* Quick add overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute bottom-0 left-0 right-0 p-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <button className="w-full py-3 bg-oggi-accent text-oggi-white font-body text-xs tracking-luxury uppercase font-medium rounded-xl hover:bg-oggi-accent-light transition-colors duration-200">
            Quick Add
          </button>
        </motion.div>
      </div>

      {/* Info */}
      <div className="pt-4 pb-2">
        <span className="font-body text-xs tracking-luxury uppercase text-oggi-muted block mb-1">
          {product.category}
        </span>
        <h3 className="font-body font-medium text-oggi-white text-sm md:text-base mb-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-3">
          <span className="font-body font-medium text-oggi-white">{product.price}</span>
          {product.originalPrice && (
            <span className="font-body text-sm text-oggi-muted line-through">{product.originalPrice}</span>
          )}
          {product.originalPrice && (
            <span className="font-body text-xs text-green-400">
              {Math.round(
                (1 - parseInt(product.price.replace(/[₹,]/g, '')) / parseInt(product.originalPrice.replace(/[₹,]/g, ''))) * 100
              )}% off
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.products-title',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.products-title',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-oggi-black section-padding"
      aria-label="Featured Products"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="products-title">
            <div className="flex items-center gap-4 mb-6">
              <span className="w-6 h-px bg-oggi-accent" />
              <span className="font-body text-xs tracking-luxury uppercase text-oggi-accent">
                Featured
              </span>
            </div>
            <h2 className="font-display font-black text-[clamp(2.5rem,6vw,5rem)] leading-display tracking-hero uppercase text-oggi-white">
              Curated
              <br />
              <span className="text-gradient-accent">Picks</span>
            </h2>
          </div>
          <div className="flex gap-3">
            {['All', 'Formal', 'Casual', 'Ethnic'].map((filter) => (
              <button
                key={filter}
                className={`px-5 py-2 text-xs font-body tracking-luxury uppercase rounded-full border transition-all duration-200 ${
                  filter === 'All'
                    ? 'bg-oggi-accent text-oggi-white border-oggi-accent'
                    : 'border-oggi-border text-oggi-muted hover:border-oggi-accent hover:text-oggi-accent'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid - Editorial Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-16">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-4 px-12 py-4 border border-oggi-border text-oggi-subtle hover:border-oggi-accent hover:text-oggi-accent font-body text-sm tracking-luxury uppercase transition-all duration-300 rounded-full"
          >
            View All Products
            <span className="w-0 h-px bg-oggi-accent group-hover:w-8 transition-all duration-300" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
