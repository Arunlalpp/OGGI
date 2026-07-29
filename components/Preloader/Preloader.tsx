'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LETTERS = ['O', 'G', 'G', 'I'];

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = previousOverflow;
          setDone(true);
        },
      });

      tl.fromTo(
        '.preloader-letter',
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: 'power4.out' }
      )
        .fromTo(
          fillRef.current,
          { width: '0%' },
          { width: '100%', duration: 0.9, ease: 'power2.inOut' },
          '-=0.25'
        )
        .to({}, { duration: 0.35 })
        .to('.preloader-letter', {
          yPercent: -100,
          opacity: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: 'power3.in',
        })
        .to(
          containerRef.current,
          { yPercent: -100, duration: 0.7, ease: 'power4.inOut' },
          '-=0.2'
        );
    }, containerRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-oggi-black"
      aria-hidden
    >
      <div className="flex overflow-hidden">
        {LETTERS.map((letter, i) => (
          <span
            key={i}
            className="preloader-letter inline-block font-display text-[clamp(3rem,10vw,6rem)] font-black leading-none tracking-tight text-oggi-white"
          >
            {letter}
          </span>
        ))}
      </div>
      <div className="relative h-px w-40 overflow-hidden bg-oggi-border">
        <span ref={fillRef} className="absolute inset-y-0 left-0 block w-0 bg-oggi-accent" />
      </div>
    </div>
  );
}
