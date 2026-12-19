'use client';

import { useState } from 'react';

interface YouTubeEmbedProps {
  youtubeId: string;
  title: string;
  posterSrc: string;
  fallbackVideoSrc?: string;
  autoEmbed?: boolean;
  className?: string;
}

export function YouTubeEmbed({
  youtubeId,
  title,
  posterSrc,
  fallbackVideoSrc,
  autoEmbed = false,
  className = '',
}: YouTubeEmbedProps) {
  const [activated, setActivated] = useState(autoEmbed);
  const [useFallback, setUseFallback] = useState(false);

  const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
    youtubeId
  )}?rel=0&modestbranding=1${activated && !autoEmbed ? '&autoplay=1&mute=1' : ''}`;

  return (
    <div className={`yt-wrap ${className}`.trim()}>
      {useFallback && fallbackVideoSrc ? (
        <video
          controls
          playsInline
          preload="auto"
          poster={posterSrc}
          src={fallbackVideoSrc}
          aria-label={title}
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget;
            const hashIdx = fallbackVideoSrc.indexOf('#t=');
            if (hashIdx !== -1) {
              const offset = Number.parseFloat(fallbackVideoSrc.slice(hashIdx + 3)) || 0;
              if (offset > 0 && vid.currentTime < offset - 0.5) {
                try {
                  vid.currentTime = offset;
                } catch {
                  // Ignore seek errors
                }
              }
            }
          }}
        />
      ) : activated ? (
        <iframe
          src={embedUrl}
          title={title}
          loading={autoEmbed ? 'eager' : 'lazy'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          onError={() => {
            if (fallbackVideoSrc) setUseFallback(true);
          }}
        />
      ) : (
        <button
          type="button"
          className="yt-facade"
          onClick={() => setActivated(true)}
          aria-label={`Play official YouTube walkthrough: ${title}`}
        >
          <img src={posterSrc} alt={title} loading="lazy" decoding="async" />
          <span className="yt-play-btn" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>Play Walkthrough</span>
          </span>
        </button>
      )}
      {fallbackVideoSrc && (
        <div className="yt-bar">
          <span>Official Drushika YouTube Walkthrough</span>
          <button
            type="button"
            className="yt-toggle"
            onClick={() => {
              setUseFallback((prev) => !prev);
              setActivated(true);
            }}
          >
            {useFallback ? 'Watch YouTube player' : 'Switch to local HD player'}
          </button>
        </div>
      )}
    </div>
  );
}
