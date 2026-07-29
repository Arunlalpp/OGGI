import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugins once at the module level
gsap.registerPlugin(ScrollTrigger);

// Configure defaults
gsap.defaults({
  ease: 'power3.out',
  duration: 1,
});

// ScrollTrigger defaults
ScrollTrigger.defaults({
  markers: false,
});

export { gsap, ScrollTrigger };
