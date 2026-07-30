'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { RiMenuLine, RiCloseLine, RiSearchLine, RiShoppingBagLine } from 'react-icons/ri';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Collections', href: '#collection' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Our Story', href: '#story' },
  { label: 'Stores', href: '#cta' },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.fromTo(
        navRef.current,
        { yPercent: -100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.2, ease: 'power4.out', delay: 0.5 }
      );
    }, navRef);

    // Scroll detection
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const lenis = (window as typeof window & { lenis?: { scrollTo: (el: Element, options: object) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(el, { offset: -80, duration: 1.5 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <motion.nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div
          className={`relative mx-auto flex items-center justify-between transition-all duration-500 ${
            isScrolled
              ? 'my-3 max-w-[1552px] px-6 md:px-10 py-3 rounded-full border border-white/10 bg-oggi-black/70 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.4)]'
              : 'max-w-[1600px] px-6 md:px-12 py-6 bg-gradient-to-b from-black/60 to-transparent'
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-2xl md:text-3xl font-black tracking-tight text-oggi-white hover:text-oggi-subtle transition-colors duration-300"
          >
            OGGI
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-sm font-body tracking-luxury text-oggi-subtle hover:text-oggi-white transition-colors duration-300 uppercase relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-oggi-accent transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button
              aria-label="Search"
              className="p-2 text-oggi-subtle hover:text-oggi-white transition-colors duration-200"
            >
              <RiSearchLine size={20} />
            </button>
            <button
              aria-label="Shopping Bag"
              className="p-2 text-oggi-subtle hover:text-oggi-white transition-colors duration-200 relative"
            >
              <RiShoppingBagLine size={20} />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-oggi-accent" />
            </button>
            <button
              aria-label="Menu"
              className="md:hidden p-2 text-oggi-subtle hover:text-oggi-white transition-colors duration-200"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <RiCloseLine size={22} /> : <RiMenuLine size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-40 bg-oggi-black/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
                  onClick={() => scrollToSection(link.href)}
                  className="font-display text-4xl font-black tracking-display text-oggi-white hover:text-oggi-subtle transition-colors duration-300"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-16 flex items-center gap-2"
            >
              <span className="w-8 h-px bg-oggi-white/30" />
              <span className="text-oggi-subtle font-body text-xs tracking-luxury uppercase">Since 1995</span>
              <span className="w-8 h-px bg-oggi-white/30" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
