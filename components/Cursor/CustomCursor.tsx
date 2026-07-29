'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    // Check touch device
    if (window.matchMedia('(hover: none)').matches) return;

    let mouseX = 0;
    let mouseY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: 'power2.out',
      });
      gsap.to(follower, {
        x: mouseX,
        y: mouseY,
        duration: 0.4,
        ease: 'power2.out',
      });
    };

    const onEnterLink = () => {
      gsap.to(cursor, { scale: 2.5, opacity: 0.5, duration: 0.3 });
      gsap.to(follower, { scale: 0.4, duration: 0.3 });
    };

    const onLeaveLink = () => {
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 });
      gsap.to(follower, { scale: 1, duration: 0.3 });
    };

    const onMouseDown = () => {
      gsap.to(cursor, { scale: 0.8, duration: 0.15 });
    };

    const onMouseUp = () => {
      gsap.to(cursor, { scale: 1, duration: 0.15 });
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);

    const links = document.querySelectorAll('a, button, [data-cursor="hover"]');
    links.forEach((el) => {
      el.addEventListener('mouseenter', onEnterLink);
      el.addEventListener('mouseleave', onLeaveLink);
    });

    // MutationObserver for dynamic elements
    const observer = new MutationObserver(() => {
      const newLinks = document.querySelectorAll('a, button, [data-cursor="hover"]');
      newLinks.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink);
        el.removeEventListener('mouseleave', onLeaveLink);
        el.addEventListener('mouseenter', onEnterLink);
        el.addEventListener('mouseleave', onLeaveLink);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor fixed top-0 left-0 w-3 h-3 rounded-full bg-oggi-accent -translate-x-1/2 -translate-y-1/2 z-[9999]"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={followerRef}
        className="custom-cursor fixed top-0 left-0 w-8 h-8 rounded-full border border-oggi-accent/40 -translate-x-1/2 -translate-y-1/2 z-[9998]"
        style={{ willChange: 'transform' }}
      />
    </>
  );
}
