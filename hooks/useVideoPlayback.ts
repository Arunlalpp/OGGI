'use client';

import { useEffect, useRef, RefObject } from 'react';

export function useVideoPlayback(
    videoRef: RefObject<HTMLVideoElement | null>,
    options?: { alwaysPlay?: boolean }
) {
    const alwaysPlay = options?.alwaysPlay ?? false;

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // Cards inside a GSAP scrub-pinned horizontal track move via a smoothed
        // transform that keeps settling for a moment after scrolling stops —
        // IntersectionObserver can catch a transient "not intersecting" read
        // during that settle and pause the video with nothing left to resume
        // it, even though the card ends up fully on-screen. Skip the
        // visibility gate there and just keep it playing.
        if (alwaysPlay) {
            video.play().catch(() => { });
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        video.play().catch(() => { });
                    } else {
                        video.pause();
                    }
                });
            },
            { threshold: 0.25 }
        );

        observer.observe(video);
        return () => observer.disconnect();
    }, [videoRef, alwaysPlay]);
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
