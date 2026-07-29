'use client';

import { useEffect, useRef, RefObject } from 'react';

export function useVideoPlayback(videoRef: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [videoRef]);
}

export function useScrollVideoControl(
  videoRef: RefObject<HTMLVideoElement | null>,
  progressRef: RefObject<number>
) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => {
      if (video.duration && progressRef.current !== undefined) {
        video.currentTime = progressRef.current * video.duration;
      }
    };

    video.addEventListener('loadedmetadata', updateTime);
    return () => video.removeEventListener('loadedmetadata', updateTime);
  }, [videoRef, progressRef]);
}
