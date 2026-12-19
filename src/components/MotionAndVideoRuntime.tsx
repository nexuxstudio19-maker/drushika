'use client';

import { useEffect } from 'react';

export function MotionAndVideoRuntime() {
  useEffect(() => {
    const body = document.body;
    const nav = document.getElementById('nav');
    const cnt = document.getElementById('cnt');
    const loader = document.querySelector<HTMLElement>('.loader');
    const heroTitle = document.querySelector<HTMLElement>('.hero h1');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection || {};

    let ready = false;
    let rafLoaderId = 0;
    let readyTimer = 0;
    let removeLoaderTimer = 0;

    const hideLoader = () => {
      if (!loader) return;
      loader.style.display = 'none';
      loader.setAttribute('aria-hidden', 'true');
    };

    // 1. Split word animation setup (exact 0.07s stagger from original ZIP)
    const splitOriginalHtml = new Map<HTMLElement, string>();
    document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      if (el.dataset.splitDone === '1') return;
      splitOriginalHtml.set(el, el.innerHTML);
      el.dataset.splitDone = '1';
      let wordIndex = 0;
      const wrapNode = (node: ChildNode): string => {
        if (node.nodeType === Node.TEXT_NODE) {
          return (node.textContent || '')
            .split(/(\s+)/)
            .map((part) => {
              if (/^\s*$/.test(part)) return part;
              const delay = (wordIndex++ * 0.07).toFixed(2);
              return `<span class="w"><i style="transition-delay:${delay}s">${part}</i></span>`;
            })
            .join('');
        }
        if (node.nodeType === Node.ELEMENT_NODE) {
          const elem = node as HTMLElement;
          const tag = elem.tagName.toLowerCase();
          if (tag === 'br') return '<br />';
          return `<${tag}>${[...elem.childNodes].map(wrapNode).join('')}</${tag}>`;
        }
        return '';
      };
      el.innerHTML = [...el.childNodes].map(wrapNode).join('');
    });

    // 2. Two-stage video engine (preload ahead, play up to 2 visible, retry on canplay)
    const videos = [...document.querySelectorAll<HTMLVideoElement>('video[data-src]')];
    const heroVideo = document.querySelector<HTMLVideoElement>('video[data-hero]');
    const visibleVideos = new Set<HTMLVideoElement>();
    const canPlayHandlers = new WeakMap<HTMLVideoElement, () => void>();

    const shouldPlayVideos = () => !prefersReducedMotion && !conn.saveData;

    const ensureVideoSource = (video: HTMLVideoElement, preloadMode: 'metadata' | 'auto') => {
      const targetSrc = video.dataset.src;
      if (!targetSrc) return;
      if (video.getAttribute('src') !== targetSrc) {
        video.preload = preloadMode;
        video.src = targetSrc;
      }
    };

    const attemptPlay = (video: HTMLVideoElement) => {
      if (!shouldPlayVideos()) return;
      ensureVideoSource(video, 'auto');
      if (video.readyState < 2) {
        if (!canPlayHandlers.has(video)) {
          const onCanPlay = () => {
            canPlayHandlers.delete(video);
            if (visibleVideos.has(video) && video.paused) {
              const p = video.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            }
          };
          canPlayHandlers.set(video, onCanPlay);
          video.addEventListener('canplay', onCanPlay, { once: true });
        }
      }
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    };

    const pauseVideo = (video: HTMLVideoElement) => {
      if (!video.paused) video.pause();
    };

    const syncVideoPlayback = () => {
      if (!ready || !shouldPlayVideos()) {
        videos.forEach(pauseVideo);
        return;
      }
      const vhCenter = window.innerHeight / 2;
      const prioritized = [...visibleVideos].sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        const da = Math.abs(ra.top + ra.height / 2 - vhCenter);
        const db = Math.abs(rb.top + rb.height / 2 - vhCenter);
        return da - db;
      });
      const toPlay = new Set(prioritized.slice(0, 2));
      videos.forEach((video) => {
        if (toPlay.has(video)) {
          attemptPlay(video);
        } else {
          pauseVideo(video);
        }
      });
    };

    // Preload next approaching video 600px before viewport (without loading all simultaneously)
    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (!ready || !shouldPlayVideos()) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const vid = entry.target as HTMLVideoElement;
            ensureVideoSource(vid, 'metadata');
            preloadObserver.unobserve(vid);
          }
        });
      },
      { rootMargin: '600px 0px', threshold: 0 }
    );

    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            visibleVideos.add(vid);
          } else {
            visibleVideos.delete(vid);
          }
        });
        syncVideoPlayback();
      },
      { rootMargin: '0px', threshold: 0.05 }
    );

    if (heroVideo && shouldPlayVideos()) {
      ensureVideoSource(heroVideo, 'auto');
    }

    videos.forEach((vid) => {
      preloadObserver.observe(vid);
      videoObserver.observe(vid);
    });

    // 3. Original 000 -> 100 curtain loader -> text-before-video hero reveal
    if (prefersReducedMotion || !cnt) {
      body.classList.add('go', 'ready');
      ready = true;
      nav?.classList.remove('hide');
      heroTitle?.classList.add('in');
      hideLoader();
      syncVideoPlayback();
    } else {
      const t0 = performance.now();
      const stepLoader = (now: number) => {
        const v = Math.min(1, Math.max(0, (now - t0) / 1500));
        cnt.textContent = String(Math.round(v * 100)).padStart(3, '0');
        if (v < 1) {
          rafLoaderId = requestAnimationFrame(stepLoader);
        } else {
          body.classList.add('go');
          readyTimer = window.setTimeout(() => {
            body.classList.add('ready');
            ready = true;
            nav?.classList.remove('hide');
            heroTitle?.classList.add('in');
            syncVideoPlayback();
          }, 650);
          removeLoaderTimer = window.setTimeout(() => {
            hideLoader();
          }, 1600);
        }
      };
      rafLoaderId = requestAnimationFrame(stepLoader);
    }

    // 4. Unified passive scroll handler (navbar + batched parallax + dark contrast + hero video)
    const parallaxItems = [...document.querySelectorAll<HTMLElement>('.pi[data-s]')];
    const heroParallax = document.getElementById('heroPi');
    const darkSections = ['#trust', '.tm', '#visit']
      .map((sel) => document.querySelector<HTMLElement>(sel))
      .filter((el): el is HTMLElement => Boolean(el));

    let lastY = window.scrollY;
    let scrollTicking = false;
    const SCROLL_THRESHOLD = 10;

    const onScrollFrame = () => {
      scrollTicking = false;
      const currentY = window.scrollY;
      const vh = Math.max(window.innerHeight, 1);
      const hy = Math.min(1, Math.max(0, currentY / vh));

      if (heroVideo) {
        if (hy < 0.9) {
          visibleVideos.add(heroVideo);
        } else {
          visibleVideos.delete(heroVideo);
        }
        syncVideoPlayback();
      }

      const isDarkNav =
        nav &&
        !nav.classList.contains('open') &&
        darkSections.some((section) => {
          const rect = section.getBoundingClientRect();
          return rect.top < 30 && rect.bottom > 30;
        });

      const parallaxTransforms: Array<[HTMLElement, number]> = [];
      if (!prefersReducedMotion) {
        parallaxItems.forEach((el) => {
          const parent = el.parentElement;
          if (!parent) return;
          const rect = parent.getBoundingClientRect();
          if (rect.bottom < -200 || rect.top > vh + 200) return;
          const offset = -((rect.top + rect.height / 2 - vh / 2) / vh) * Number(el.dataset.s);
          parallaxTransforms.push([el, offset]);
        });
      }

      if (heroParallax && !prefersReducedMotion) {
        heroParallax.style.transform = `translateY(${hy * 40}px)`;
      }

      for (let i = 0; i < parallaxTransforms.length; i += 1) {
        parallaxTransforms[i][0].style.transform = `translateY(${parallaxTransforms[i][1]}px)`;
      }

      if (nav) {
        nav.classList.toggle('bg', currentY > 30);
        nav.classList.toggle('dk', Boolean(isDarkNav));

        if (ready && !nav.classList.contains('open')) {
          if (currentY <= 12) {
            nav.classList.remove('hide');
            lastY = currentY;
          } else {
            const delta = currentY - lastY;
            if (Math.abs(delta) >= SCROLL_THRESHOLD) {
              if (delta > 0 && currentY > 90) {
                nav.classList.add('hide');
                const openDd = document.querySelector('.dd.open');
                if (openDd) openDd.classList.remove('open');
              } else if (delta < 0) {
                nav.classList.remove('hide');
              }
              lastY = currentY;
            }
          }
        }
      }
    };

    const scheduleScrollFrame = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(onScrollFrame);
      }
    };

    window.addEventListener('scroll', scheduleScrollFrame, { passive: true });
    window.addEventListener('resize', scheduleScrollFrame, { passive: true });
    const handleNavFocusIn = () => nav?.classList.remove('hide');
    nav?.addEventListener('focusin', handleNavFocusIn);

    onScrollFrame();

    // 5. Replayable scroll reveals
    const revealTargets = [
      ...document.querySelectorAll<HTMLElement>('[data-split], .rv, .clip'),
    ];

    let revealObserver: IntersectionObserver | null = null;
    if (prefersReducedMotion) {
      revealTargets.forEach((el) => el.classList.add('in'));
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === heroTitle && !ready) return;
            if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
              entry.target.classList.add('in');
            } else if (!entry.isIntersecting) {
              entry.target.classList.remove('in');
            }
          });
        },
        { threshold: [0, 0.15] }
      );
      revealTargets.forEach((el) => revealObserver?.observe(el));
    }

    return () => {
      cancelAnimationFrame(rafLoaderId);
      clearTimeout(readyTimer);
      clearTimeout(removeLoaderTimer);
      preloadObserver.disconnect();
      videoObserver.disconnect();
      revealObserver?.disconnect();
      window.removeEventListener('scroll', scheduleScrollFrame);
      window.removeEventListener('resize', scheduleScrollFrame);
      nav?.removeEventListener('focusin', handleNavFocusIn);
      splitOriginalHtml.forEach((html, el) => {
        el.innerHTML = html;
        delete el.dataset.splitDone;
      });
    };
  }, []);

  return null;
}
