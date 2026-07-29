'use client';

import { useEffect, useRef, DependencyList } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGSAPScrollTrigger(
  callback: (gsapInstance: typeof gsap) => gsap.core.Tween | gsap.core.Timeline | void,
  deps: DependencyList = []
) {
  const contextRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    contextRef.current = gsap.context(() => {
      callback(gsap);
    });

    return () => {
      contextRef.current?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function useScrollAnimation(
  containerRef: React.RefObject<HTMLElement | null>,
  callback: (container: HTMLElement, gsapInstance: typeof gsap) => void,
  deps: DependencyList = []
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      callback(container, gsap);
    }, container);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, ...deps]);
}
