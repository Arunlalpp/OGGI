'use client';

import { useRef, useEffect, ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
  trigger?: 'scroll' | 'immediate';
  once?: boolean;
}

export default function AnimatedText({
  children,
  as: Tag = 'p',
  className = '',
  delay = 0,
  trigger = 'scroll',
  once = true,
}: AnimatedTextProps) {
  const wrapRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    const animProps = {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power4.out',
      delay,
    };

    gsap.set(el, { opacity: 0, y: 40 });

    if (trigger === 'immediate') {
      gsap.to(el, animProps);
    } else {
      gsap.to(el, {
        ...animProps,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once,
        },
      });
    }
  }, [delay, trigger, once]);

  return (
    <Tag ref={wrapRef as React.RefObject<never>} className={className}>
      {children}
    </Tag>
  );
}
