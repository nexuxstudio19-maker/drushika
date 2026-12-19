'use client';

import { useEffect, useRef, useState } from 'react';

interface ScrollMediaFrameProps {
  className?: string;
  mediaType: 'video' | 'image';
  src: string;
  posterSrc?: string;
  alt: string;
  parallaxSpeed?: number;
}

export function ScrollMediaFrame({
  className = '',
  mediaType,
  src,
  posterSrc,
  alt,
  parallaxSpeed,
}: ScrollMediaFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldMount, setShouldMount] = useState(false);
  const [shouldBuffer, setShouldBuffer] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setShouldMount(true);
      setShouldBuffer(true);
      setIsActive(true);
      return;
    }

    // Immediate viewport check on mount so frames already in/near view activate without waiting
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    if (rect.top < vh + 1400 && rect.bottom > -1400) {
      setShouldMount(true);
    }
    if (rect.top < vh + 650 && rect.bottom > -650) {
      setShouldBuffer(true);
    }
    if (rect.top < vh && rect.bottom > 0) {
      setIsActive(true);
    }

    // Stage 1: Mount well ahead (1400px) with metadata preload so headers are ready before scroll arrives
    const mountObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldMount(true);
            mountObserver.disconnect();
            break;
          }
        }
      },
      { rootMargin: '1400px 0px', threshold: 0 }
    );

    // Stage 2: Start buffering video keyframes shortly before entering viewport (650px)
    const bufferObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldMount(true);
            setShouldBuffer(true);
            bufferObserver.disconnect();
            break;
          }
        }
      },
      { rootMargin: '650px 0px', threshold: 0 }
    );

    // Stage 3: Activate smooth appearance and playback when entering viewport
    const activationObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.01) {
            setShouldMount(true);
            setShouldBuffer(true);
            setIsActive(true);
          } else if (!entry.isIntersecting) {
            setIsActive(false);
          }
        }
      },
      { rootMargin: '0px', threshold: [0, 0.01] }
    );

    mountObserver.observe(el);
    bufferObserver.observe(el);
    activationObserver.observe(el);

    return () => {
      mountObserver.disconnect();
      bufferObserver.disconnect();
      activationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (mediaType !== 'video') return;
    const video = videoRef.current;
    if (!video || !shouldMount) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection || {};
    const allowPlayback = !prefersReducedMotion && !conn.saveData;

    const targetHashIndex = src.indexOf('#t=');
    const startOffset =
      targetHashIndex !== -1 ? Number.parseFloat(src.slice(targetHashIndex + 3)) || 0 : 0;

    if (shouldBuffer && video.preload !== 'auto') {
      video.preload = 'auto';
    }

    const syncPlayback = () => {
      if (isActive && allowPlayback) {
        if (startOffset > 0 && video.readyState >= 1 && video.currentTime < startOffset - 0.5) {
          try {
            video.currentTime = startOffset;
          } catch {
            // Ignore seek errors while metadata is still initializing
          }
        }
        if (video.readyState >= 2) {
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } else if (!video.paused) {
        video.pause();
      }
    };

    const onLoadedMetadata = () => {
      if (startOffset > 0 && video.currentTime < startOffset - 0.5) {
        try {
          video.currentTime = startOffset;
        } catch {
          // Ignore seek errors
        }
      }
    };

    const onCanPlay = () => {
      syncPlayback();
      if (!video.seeking && (startOffset === 0 || video.currentTime >= startOffset - 0.5)) {
        setVideoReady(true);
      }
    };

    const onPlaying = () => {
      if (!video.seeking && (startOffset === 0 || video.currentTime >= startOffset - 0.5)) {
        setVideoReady(true);
      }
    };

    const onTimeUpdate = () => {
      if (!video.seeking && (startOffset === 0 || video.currentTime >= startOffset - 0.5)) {
        setVideoReady(true);
      }
    };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('timeupdate', onTimeUpdate);

    if (video.readyState >= 2) {
      onCanPlay();
    }
    syncPlayback();

    return () => {
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('timeupdate', onTimeUpdate);
      if (!video.paused) video.pause();
    };
  }, [mediaType, shouldMount, shouldBuffer, isActive, src]);

  return (
    <div ref={frameRef} className={`ph clip ${isActive ? 'in' : ''} ${className}`.trim()}>
      <div className="pi" {...(parallaxSpeed !== undefined ? { 'data-s': parallaxSpeed } : {})}>
        {shouldMount && mediaType === 'video' && (
          <>
            {posterSrc && (
              <img
                src={posterSrc}
                alt=""
                aria-hidden="true"
                className={`smf-poster ${videoReady ? 'ready' : ''}`}
                loading="eager"
                decoding="async"
              />
            )}
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload={shouldBuffer ? 'auto' : 'metadata'}
              poster={posterSrc}
              src={src}
              aria-label={alt}
            />
          </>
        )}
        {shouldMount && mediaType === 'image' && (
          <img src={src} alt={alt} loading="eager" decoding="async" />
        )}
      </div>
    </div>
  );
}
