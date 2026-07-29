'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useVideoPlayback } from '@/hooks/useVideoPlayback';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  className?: string;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  objectFit?: 'cover' | 'contain';
  overlay?: React.ReactNode;
  onLoad?: () => void;
  /** Skip the IntersectionObserver visibility gate and just keep playing —
   * for cards inside a transform-scrubbed track where visibility can read
   * as transiently false during the scrub's settle. */
  alwaysPlay?: boolean;
}

export default function VideoPlayer({
  src,
  poster,
  className = '',
  autoplay = true,
  loop = true,
  muted = true,
  controls = false,
  objectFit = 'cover',
  overlay,
  onLoad,
  alwaysPlay = false,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useVideoPlayback(videoRef, { alwaysPlay });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoaded = () => {
      setIsLoaded(true);
      onLoad?.();
    };

    // Data may already be available (cache/fast load) before this listener
    // attaches, in which case 'loadeddata' has already fired and would
    // otherwise never be caught.
    if (video.readyState >= 2) {
      handleLoaded();
    }

    video.addEventListener('loadeddata', handleLoaded);
    return () => video.removeEventListener('loadeddata', handleLoaded);
  }, [onLoad]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay={autoplay}
          loop={loop}
          muted={muted}
          playsInline
          controls={controls}
          preload="metadata"
          className="w-full h-full"
          style={{ objectFit }}
        />
      </motion.div>

      {/* Loading shimmer */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-oggi-charcoal animate-pulse" />
      )}

      {overlay && (
        <div className="absolute inset-0 z-10">{overlay}</div>
      )}
    </div>
  );
}
