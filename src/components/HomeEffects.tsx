'use client';

import { useEffect } from 'react';
import { CONTACT, HERO_CLIPS, PROJECTS } from '@/data/site';

export default function HomeEffects() {
  useEffect(() => {
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s);
    const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [
      ...document.querySelectorAll<T>(s),
    ];
    const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const body = document.body;
    const cleanups: Array<() => void> = [];

    const on = (
      target: EventTarget | null,
      event: string,
      handler: EventListenerOrEventListenerObject,
      opts?: boolean | AddEventListenerOptions
    ) => {
      if (!target) return;
      target.addEventListener(event, handler, opts);
      cleanups.push(() => target.removeEventListener(event, handler, opts));
    };

    const after = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      cleanups.push(() => window.clearTimeout(id));
    };

    const every = (fn: () => void, ms: number) => {
      const id = window.setInterval(fn, ms);
      cleanups.push(() => window.clearInterval(id));
    };

    const nav = $('#nav');
    body.classList.remove('go', 'ready');
    nav?.classList.add('hide');
    let ready = false;

    /* ---------- Loader (progress line + 000 -> 100 counter, then split-door) ---------- */
    const loader = $('#loader');
    const cnt = $('#cnt');
    const lbf = $('#lbf');
    loader?.classList.remove('done');

    let rafId = 0;
    let alive = true;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !cnt || !lbf || !loader) {
      body.classList.add('go', 'ready');
      ready = true;
      nav?.classList.remove('hide');
      loader?.classList.add('done');
    } else {
      const t0 = performance.now();
      const stepLoader = (now: number) => {
        if (!alive) return;
        const v = clamp((now - t0) / 1500);
        cnt.textContent = String(Math.round(v * 100)).padStart(3, '0');
        lbf.style.width = `${v * 100}%`;
        if (v < 1) {
          rafId = requestAnimationFrame(stepLoader);
        } else {
          body.classList.add('go');
          after(() => {
            body.classList.add('ready');
            ready = true;
            nav?.classList.remove('hide');
          }, 650);
          after(() => {
            loader.classList.add('done');
          }, 1600);
        }
      };
      rafId = requestAnimationFrame(stepLoader);
      cleanups.push(() => {
        alive = false;
        cancelAnimationFrame(rafId);
      });
    }

    /* ---------- Adaptive video policy ---------- */
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection || {};
    const canVid = !prefersReducedMotion && !conn.saveData;

    const ensureSrc = (video: HTMLVideoElement, preloadMode: 'metadata' | 'auto' = 'auto') => {
      const dataSrc = video.dataset.src;
      if (!dataSrc) return;
      if (video.getAttribute('src') !== dataSrc) {
        video.preload = preloadMode;
        video.src = dataSrc;
        const hashIdx = dataSrc.indexOf('#t=');
        if (hashIdx !== -1) {
          const offset = Number.parseFloat(dataSrc.slice(hashIdx + 3)) || 0;
          if (offset > 0) {
            video.addEventListener(
              'loadedmetadata',
              () => {
                if (video.currentTime < offset - 0.5) {
                  try {
                    video.currentTime = offset;
                  } catch {
                    // Ignore seek errors
                  }
                }
              },
              { once: true }
            );
          }
        }
      } else if (preloadMode === 'auto' && video.preload !== 'auto') {
        video.preload = 'auto';
      }
    };

    const canPlayHandlers = new WeakMap<HTMLVideoElement, () => void>();

    const vplay = (video: HTMLVideoElement | null, want: boolean) => {
      if (!canVid || !video) return;
      video.dataset.wantPlay = want ? '1' : '0';
      if (want && !document.hidden) {
        video.muted = true;
        video.defaultMuted = true;
        video.playsInline = true;
        ensureSrc(video, 'auto');
        if (video.readyState >= 2) {
          if (video.paused) {
            const p = video.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          }
        } else if (!canPlayHandlers.has(video)) {
          const onReady = () => {
            if (video.dataset.wantPlay === '1' && !document.hidden && video.paused) {
              video.muted = true;
              const p = video.play();
              if (p && typeof p.catch === 'function') p.catch(() => {});
            }
            if (video.readyState >= 2) {
              video.removeEventListener('loadeddata', onReady);
              video.removeEventListener('canplay', onReady);
              canPlayHandlers.delete(video);
            }
          };
          canPlayHandlers.set(video, onReady);
          video.addEventListener('loadeddata', onReady);
          video.addEventListener('canplay', onReady);
        }
      } else if (!video.paused) {
        video.pause();
      }
    };

    /* ---------- Elements ---------- */
    const N = PROJECTS.length;
    const stm = $('#statement');
    const wk = $('#projects');
    const proc = $('#trust');
    const svc = $('#amenities');
    const words = $$('#xw .wd');
    const cards = $$('.x-card');
    const track = $('#track');
    const tabs = $$('#tabs span');
    const copies = $$('.x-copy');
    const pcs = $$('.x-pc');
    const its = $$('.x-it');
    const dd = $('.dd');
    const dialog = $<HTMLDialogElement>('#wt');
    const wtv = $<HTMLVideoElement>('#wtv');
    const wtb = $<HTMLButtonElement>('#wtb');

    let ai = -1;
    let pi = -1;
    let si = -1;

    /* ---------- Hero 3-clip cycle ---------- */
    const hvs = $$<HTMLVideoElement>('.hv');
    const heroBg = $('#heroBg');
    const heroEl = $('.hero');
    const heroH = $('.hero .h1');
    const plT = $('#plT');
    const plN = $('#plN');
    const plB = $('#plB');
    const ROM = ['I', 'II', 'III'];
    let hi = 0;
    let heroVis = true;

    // Preload first hero clip immediately during loader curtain
    if (canVid && hvs[0]) {
      ensureSrc(hvs[0], 'auto');
    }

    const showHero = (i: number) => {
      const v = hvs[i];
      if (!v) return;
      hvs.forEach((o, k) => {
        o.style.zIndex = String(k === i ? 3 : k === hi ? 2 : 1);
      });
      vplay(v, true);
      v.classList.add('on');
      hi = i;
      if (plN) plN.textContent = ROM[i];
      if (plT) plT.textContent = HERO_CLIPS[i].title;
      if (plB) {
        plB.style.transition = 'none';
        plB.style.width = '0';
        requestAnimationFrame(() => {
          plB.style.transition = 'width 7s linear';
          plB.style.width = '100%';
        });
      }
      after(() => {
        hvs.forEach((o, k) => {
          if (k !== i) {
            o.classList.remove('on');
            vplay(o, false);
          }
        });
      }, 1500);
    };

    if (canVid && hvs.length > 0) {
      after(() => showHero(0), 1800);
      every(() => {
        if (heroVis && !document.hidden) showHero((hi + 1) % hvs.length);
      }, 7000);
    }

    /* ---------- Scroll scenes ---------- */
    const prog = (el: HTMLElement | null) => {
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      const denom = Math.max(1, r.height - window.innerHeight);
      return clamp(-r.top / denom);
    };

    const dark = [proc, $('.tm'), $('#visit')].filter((el): el is HTMLElement => Boolean(el));
    const secs = $$('[data-name]');
    const sheet = $('#sheet');
    const sheetB = sheet?.querySelector('b') || null;
    const sheetS = sheet?.querySelector('span') || null;

    const infoEl = {
      num: $('#num'),
      pn: $('#pn'),
      pl: $('#pl'),
      pd: $('#pd'),
      pa: $<HTMLAnchorElement>('#pa'),
      pe: $<HTMLAnchorElement>('#pe'),
      wkB: $('#wkB'),
      procB: $('#procB'),
    };

    const tick = () => {
      const sy = window.scrollY;
      const ih = window.innerHeight || 900;
      const iw = window.innerWidth || 1440;

      if (heroEl) {
        const hr = heroEl.getBoundingClientRect();
        const hy = clamp(sy / ih);
        if (heroBg) heroBg.style.transform = `translateY(${hy * 90}px)`;
        if (heroH) heroH.style.transform = `translateY(${-hy * 70}px)`;
        const vis = hr.bottom > 80;
        if (vis !== heroVis) {
          heroVis = vis;
          hvs.forEach((v, k) => vplay(v, vis && k === hi));
        }
      }

      // Statement: word-by-word highlight + floating tags
      if (stm) {
        const p = prog(stm);
        const nw = Math.round(p * 1.25 * words.length);
        words.forEach((w, i) => w.classList.toggle('on', i < nw));
        $('#xt1')?.classList.toggle('show', p > 0.2);
        $('#xt2')?.classList.toggle('show', p > 0.55);
      }

      // Projects: pinned horizontal track
      if (wk && track) {
        const p = prog(wk);
        const pos = p * (N - 1);
        const a = Math.round(pos);
        const r = wk.getBoundingClientRect();
        const inV = r.top < ih && r.bottom > 0;
        const approaching = r.top < ih + 1200 && r.bottom > -400;
        const sw = (iw > 900 ? Math.min(ih * 0.28, iw * 0.32) : ih * 0.18) * (16 / 9);
        const aw = (iw > 900 ? Math.min(ih * 0.4, iw * 0.44) : ih * 0.23) * (16 / 9);
        const gap = iw * 0.016;
        track.style.transform = `translateX(${
          iw / 2 - pos * (sw + gap) - (sw + (aw - sw) * 0.7) / 2
        }px)`;

        cards.forEach((c, i) => {
          c.classList.toggle('act', i === a);
          const v = c.querySelector<HTMLVideoElement>('video');
          if (v) {
            if (approaching && Math.abs(i - a) <= 2) {
              ensureSrc(v, Math.abs(i - a) <= 1 ? 'auto' : 'metadata');
            }
            vplay(v, inV && i === a);
          }
        });
        if (infoEl.wkB) infoEl.wkB.style.width = `${p * 100}%`;

        if (a !== ai && PROJECTS[a]) {
          ai = a;
          const P = PROJECTS[a];
          if (infoEl.num) infoEl.num.textContent = `0${a + 1} / 0${N}`;
          if (infoEl.pn) infoEl.pn.textContent = P.name;
          if (infoEl.pl) infoEl.pl.textContent = P.location;
          if (infoEl.pd) infoEl.pd.textContent = P.overview;
          if (infoEl.pa) infoEl.pa.href = P.href;
          if (infoEl.pe) {
            infoEl.pe.href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
              `Hello Drushika Real Estate, I would like to enquire about ${P.name}.`
            )}`;
            infoEl.pe.target = '_blank';
            infoEl.pe.rel = 'noopener noreferrer';
          }
          if (wtb) wtb.hidden = !P.videoSrc;
        }
      }

      // Trust: dark tabbed scene
      if (proc && tabs.length > 0) {
        const p = prog(proc);
        const ti = Math.min(tabs.length - 1, Math.floor(p * tabs.length));
        if (ti !== pi) {
          pi = ti;
          tabs.forEach((t, k) => t.classList.toggle('on', k === ti));
          copies.forEach((c, k) => c.classList.toggle('on', k === ti));
          pcs.forEach((c) => c.classList.toggle('on', Number(c.dataset.s) === ti));
        }
        if (infoEl.procB) infoEl.procB.style.width = `${p * 100}%`;
      }

      // Amenities: expanding accordion
      if (svc && its.length > 0) {
        const p = prog(svc);
        const k2 = Math.min(its.length - 1, Math.floor(p * its.length));
        if (k2 !== si) {
          si = k2;
          its.forEach((c, k) => c.classList.toggle('on', k === k2));
        }
      }

      // Navbar contrast + sheet indicator
      nav?.classList.toggle('bg', sy > 30);
      const isDark =
        Boolean(nav) &&
        !nav!.classList.contains('open') &&
        dark.some((d) => {
          const q = d.getBoundingClientRect();
          return q.top < 30 && q.bottom > 30;
        });
      nav?.classList.toggle('dk', isDark);

      if (secs.length > 0 && sheet && sheetB && sheetS) {
        const mid = ih * 0.45;
        let activeSec = 0;
        secs.forEach((s, i) => {
          const q = s.getBoundingClientRect();
          if (q.top < mid && q.bottom > mid) activeSec = i;
        });
        sheetB.textContent = `0${activeSec}`;
        sheetS.textContent = secs[activeSec].dataset.name || '';
        sheet.classList.toggle('dk', isDark);
      }
    };

    let tk = false;
    const onScroll = () => {
      if (!tk) {
        tk = true;
        requestAnimationFrame(() => {
          tick();
          tk = false;
        });
      }
    };
    on(window, 'scroll', onScroll, { passive: true });
    on(window, 'resize', tick);
    tick();

    /* ---------- Smart navbar: hide on scroll down, return on scroll up ---------- */
    let lastY = window.scrollY;
    let nt = false;
    const TH = 10;
    const navScroll = () => {
      nt = false;
      if (!ready || nav?.classList.contains('open')) return;
      const y = window.scrollY;
      if (y <= 12) {
        nav?.classList.remove('hide');
        lastY = y;
        return;
      }
      const d = y - lastY;
      if (Math.abs(d) < TH) return;
      if (d > 0 && y > 90) {
        nav?.classList.add('hide');
        dd?.classList.remove('open');
      } else if (d < 0) {
        nav?.classList.remove('hide');
      }
      lastY = y;
    };
    on(
      window,
      'scroll',
      () => {
        if (!nt) {
          nt = true;
          requestAnimationFrame(navScroll);
        }
      },
      { passive: true }
    );
    on(nav, 'focusin', () => nav?.classList.remove('hide'));

    /* ---------- Mobile menu + project jump links ---------- */
    const burger = $('#burger');
    const setMenu = (open: boolean) => {
      nav?.classList.toggle('open', open);
      burger?.setAttribute('aria-expanded', String(open));
      burger?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      body.style.overflow = open ? 'hidden' : '';
      if (open) nav?.classList.remove('hide');
    };
    on(burger, 'click', () => setMenu(!nav?.classList.contains('open')));
    on($('#ddb'), 'click', (e) => {
      dd?.classList.toggle('open');
      (e.currentTarget as HTMLElement).setAttribute(
        'aria-expanded',
        String(Boolean(dd?.classList.contains('open')))
      );
    });
    $$('.menu a').forEach((a) =>
      on(a, 'click', () => {
        if (nav?.classList.contains('open')) setMenu(false);
      })
    );

    const goProject = (i: number) => {
      if (!wk) return;
      const top = wk.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: top + (i / Math.max(1, N - 1)) * (wk.offsetHeight - window.innerHeight) + 4,
        behavior: 'smooth',
      });
    };
    cards.forEach((c, i) => on(c, 'click', () => goProject(i)));
    $$('[data-pj]').forEach((b) =>
      on(b, 'click', () => {
        setMenu(false);
        dd?.classList.remove('open');
        goProject(Number(b.dataset.pj || 0));
      })
    );
    on(window, 'keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Escape') {
        setMenu(false);
        dd?.classList.remove('open');
      }
    });
    on(window, 'resize', () => {
      if (window.innerWidth > 900) setMenu(false);
    });

    /* ---------- Clean anchor scrolling without #hash in URL ---------- */
    const scrollToSectionId = (id: string, smooth = true) => {
      if (!id || id === 'top') {
        window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
      }
    };

    const params = new URLSearchParams(window.location.search);
    const sectionParam = params.get('section');
    if (sectionParam) {
      after(() => scrollToSectionId(sectionParam, true), 120);
      window.history.replaceState(null, '', window.location.pathname);
    } else if (window.location.hash) {
      const hashId = window.location.hash.slice(1);
      after(() => scrollToSectionId(hashId, true), 120);
      window.history.replaceState(null, '', window.location.pathname);
    }

    on(document, 'click', (e) => {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('#') || href.length < 2) return;
      e.preventDefault();
      setMenu(false);
      dd?.classList.remove('open');
      scrollToSectionId(href.slice(1), true);
    });

    /* ---------- Full walkthrough dialog ---------- */
    on(wtb, 'click', () => {
      const P = PROJECTS[Math.max(0, ai)];
      if (!P?.videoSrc || !wtv || !dialog) return;
      wtv.src = P.videoSrc;
      dialog.showModal();
      const pr = wtv.play();
      if (pr && typeof pr.catch === 'function') pr.catch(() => {});
    });
    const closeWt = () => {
      if (!wtv) return;
      wtv.pause();
      wtv.removeAttribute('src');
      wtv.load();
    };
    on($('#wtc'), 'click', () => dialog?.close());
    on(dialog, 'close', closeWt);
    on(dialog, 'click', (e) => {
      if (e.target === dialog) dialog?.close();
    });

    /* ---------- Observers: About video autoplay + replayable reveals ---------- */
    const seen = new Map<HTMLVideoElement, boolean>();
    const vio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target as HTMLVideoElement;
          seen.set(vid, entry.isIntersecting);
          vplay(vid, entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    $$<HTMLVideoElement>('video[data-auto]').forEach((v) => vio.observe(v));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          } else {
            entry.target.classList.remove('in');
          }
        });
      },
      { threshold: 0.15 }
    );
    $$('[data-split], .rv, .clip').forEach((el) => io.observe(el));

    on(document, 'visibilitychange', () => {
      if (document.hidden) {
        $$<HTMLVideoElement>('video').forEach((v) => {
          if (!v.paused && v !== wtv) v.pause();
        });
      } else {
        seen.forEach((vis, v) => vplay(v, vis));
        if (hvs[hi]) vplay(hvs[hi], heroVis);
        tick();
      }
    });

    return () => {
      cleanups.forEach((fn) => fn());
      vio.disconnect();
      io.disconnect();
      $$<HTMLVideoElement>('video').forEach((v) => {
        if (!v.paused) v.pause();
      });
      body.style.overflow = '';
      body.classList.remove('go', 'ready');
    };
  }, []);

  return null;
}
