'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VideoPlayer from '@/components/VideoPlayer/VideoPlayer';

gsap.registerPlugin(ScrollTrigger);

const storyPanels = [
  {
    label: '01',
    title: 'Born from\nVision',
    body: 'OGGI was founded with a singular vision — to bridge the gap between Indian craftsmanship and global fashion sensibilities. Every thread tells a story of passion and precision.',
  },
  {
    label: '02',
    title: 'Crafted for\nAuthenticity',
    body: 'We believe clothing is not just fabric — it is an expression of identity. Our designs celebrate the confident, contemporary Indian man who refuses to compromise on quality.',
  },
  {
    label: '03',
    title: 'Built to\nEndure',
    body: 'From the finest fabrics to the most intricate finishes, each OGGI piece is built to stand the test of time — both in durability and in style.',
  },
];

export default function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const panels = sectionRef.current?.querySelectorAll('.story-panel');

      // Sticky video fade between panels
      if (panels) {
        panels.forEach((panel, i) => {
          const label = panel.querySelector('.panel-label');
          const title = panel.querySelector('.panel-title');
          const body = panel.querySelector('.panel-body');
          const line = panel.querySelector('.panel-line');

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: panel,
              start: 'top 70%',
              end: 'bottom 30%',
              toggleActions: 'play reverse play reverse',
            },
          });

          tl.fromTo(label, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5 })
            .fromTo(
              title,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
              '-=0.3'
            )
            .fromTo(
              body,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
              '-=0.5'
            )
            .fromTo(
              line,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.6, ease: 'power2.out' },
              '-=0.5'
            );

          // Video clip path reveal per panel
          gsap.to('.story-video-clip', {
            clipPath: `inset(0% 0% ${30 - i * 10}% 0%)`,
            ease: 'none',
            scrollTrigger: {
              trigger: panel,
              start: 'top center',
              end: 'bottom center',
              scrub: 1,
            },
          });
        });
      }

      // Parallax for video container
      gsap.to(videoRef.current, {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative bg-oggi-black py-32"
      aria-label="Brand story"
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-20">
          <span className="font-body text-xs tracking-luxury uppercase text-oggi-accent">Our Story</span>
          <span className="flex-1 h-px bg-oggi-border" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Sticky Video */}
          <div className="lg:sticky lg:top-24 h-[60vh] lg:h-[80vh] overflow-hidden rounded-2xl" ref={videoRef}>
            <div className="story-video-clip w-full h-full" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
              <VideoPlayer
                src="/videos/brand-story.mp4"
                poster="/images/story-poster.jpg"
                className="w-full h-full"
                objectFit="cover"
              />
              {/* Gradient overlay on video */}
              <div className="absolute inset-0 bg-gradient-to-t from-oggi-black/60 to-transparent" />
            </div>
          </div>

          {/* Right: Story Panels */}
          <div className="flex flex-col gap-24 pt-8 lg:pt-0">
            {storyPanels.map((panel) => (
              <div key={panel.label} className="story-panel">
                <span className="panel-label font-body text-xs tracking-luxury uppercase text-oggi-accent block mb-6 opacity-0">
                  {panel.label}
                </span>
                <h2
                  className="panel-title font-display font-black text-[clamp(2.5rem,5vw,4.5rem)] leading-display tracking-hero uppercase text-oggi-white mb-8 opacity-0"
                  style={{ whiteSpace: 'pre-line' }}
                >
                  {panel.title}
                </h2>
                <div className="panel-line h-px bg-oggi-accent/30 mb-8 origin-left scale-x-0" />
                <p className="panel-body font-body text-oggi-subtle leading-relaxed text-base md:text-lg opacity-0">
                  {panel.body}
                </p>
              </div>
            ))}

            {/* Brand since tag */}
            <div className="flex items-center gap-6 pt-8">
              <div className="text-center">
                <span className="font-display text-5xl font-black text-gradient-accent">1995</span>
                <p className="font-body text-xs tracking-luxury uppercase text-oggi-muted mt-1">Founded</p>
              </div>
              <div className="w-px h-16 bg-oggi-border" />
              <div className="text-center">
                <span className="font-display text-5xl font-black text-gradient-accent">200+</span>
                <p className="font-body text-xs tracking-luxury uppercase text-oggi-muted mt-1">Stores</p>
              </div>
              <div className="w-px h-16 bg-oggi-border" />
              <div className="text-center">
                <span className="font-display text-5xl font-black text-gradient-accent">30+</span>
                <p className="font-body text-xs tracking-luxury uppercase text-oggi-muted mt-1">Cities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
