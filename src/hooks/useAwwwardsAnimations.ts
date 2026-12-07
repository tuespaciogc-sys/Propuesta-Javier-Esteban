import { useEffect, useRef, useCallback } from 'react';

interface LenisInstance {
  raf: (time: number) => void;
  on: (event: string, callback: () => void) => void;
  scrollTo: (
    target: HTMLElement | string | number,
    options?: { offset?: number; duration?: number; immediate?: boolean },
  ) => void;
  stop?: () => void;
  start?: () => void;
  destroy: () => void;
}

interface GsapContext {
  revert: () => void;
}

interface GsapGlobal {
  registerPlugin: (...plugins: unknown[]) => void;
  fromTo: (
    targets: Element | Element[] | NodeListOf<Element> | string | Record<string, unknown>,
    fromVars: Record<string, unknown>,
    toVars: Record<string, unknown>,
  ) => unknown;
  to: (
    targets: Element | Element[] | NodeListOf<Element> | string | Record<string, unknown>,
    vars: Record<string, unknown>,
  ) => unknown;
  context: (fn: () => void, scope?: Element | null) => GsapContext;
  ticker: {
    add: (fn: (time: number) => void) => void;
    remove: (fn: (time: number) => void) => void;
    lagSmoothing: (threshold: number) => void;
  };
}

interface ScrollTriggerGlobal {
  update: () => void;
  refresh: () => void;
}

declare global {
  interface Window {
    gsap?: GsapGlobal;
    ScrollTrigger?: ScrollTriggerGlobal;
    Lenis?: new (options?: {
      duration?: number;
      easing?: (t: number) => number;
      smoothWheel?: boolean;
      wheelMultiplier?: number;
      touchMultiplier?: number;
    }) => LenisInstance;
  }
}

/**
 * Integrates CDN-loaded GSAP 3, ScrollTrigger, and Lenis smooth scroll.
 * Uses gsap.fromTo() exclusively so no element can remain stuck invisible.
 * Includes editorial clip-path heading reveals, scroll-driven counters,
 * curtain reveals, subtle desktop parallax, magnetic CTA microinteractions,
 * and self-drawing SVG anatomy arrows.
 */
export function useAwwwardsAnimations(rootRef: React.RefObject<HTMLDivElement | null>) {
  const lenisRef = useRef<LenisInstance | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isFineDesktop =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    const LenisCtor = window.Lenis;

    if (!gsap || !ScrollTrigger) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // 1. Initialize Lenis Smooth Scroll synced to GSAP Ticker & ScrollTrigger
    let tickerFn: ((time: number) => void) | null = null;
    if (LenisCtor && !prefersReduced) {
      const lenis = new LenisCtor({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      tickerFn = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    if (prefersReduced) {
      return () => {
        if (tickerFn) gsap.ticker.remove(tickerFn);
        lenisRef.current?.destroy();
        lenisRef.current = null;
      };
    }

    const cleanupListeners: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const scope = rootRef.current ?? document;

      // 2. Hero Portada Staggered Entrance (power4.out with gsap.fromTo)
      const heroItems = scope.querySelectorAll('[data-hero-stagger]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.08,
            ease: 'power4.out',
            clearProps: 'transform',
          },
        );
      }

      const heroEmblem = scope.querySelector('[data-hero-emblem]');
      if (heroEmblem) {
        gsap.fromTo(
          heroEmblem,
          { scale: 0.86, opacity: 0, rotate: -4 },
          {
            scale: 1,
            opacity: 1,
            rotate: 0,
            duration: 1.15,
            delay: 0.1,
            ease: 'power4.out',
            clearProps: 'transform',
          },
        );
      }

      // 3. Top Scroll Progress Hairline driven by ScrollTrigger scrub
      const progressBar = scope.querySelector('[data-gsap-progress]');
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2,
            },
          },
        );
      }

      // 4. Editorial Mask / Clip-Path Headline Reveals via gsap.fromTo
      const headings = scope.querySelectorAll<HTMLElement>('[data-gsap-heading]');
      headings.forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 26, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' },
          {
            y: 0,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.95,
            ease: 'power4.out',
            clearProps: 'transform,clipPath',
            scrollTrigger: {
              trigger: heading,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });

      // 5. Curtain Reveal on Logo Showcase Stages & Key Visuals via gsap.fromTo
      const curtains = scope.querySelectorAll<HTMLElement>('[data-gsap-curtain]');
      curtains.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.96, clipPath: 'inset(6% 0% 6% 0%)' },
          {
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.95,
            ease: 'power4.out',
            clearProps: 'transform,clipPath',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });

      // 6. ScrollTrigger Section & Block Reveals via gsap.fromTo
      const revealEls = scope.querySelectorAll<HTMLElement>('[data-gsap-reveal]');
      revealEls.forEach((el) => {
        const delay = Number(el.dataset.gsapDelay ?? '0');
        const yOffset = Number(el.dataset.gsapY ?? '24');
        gsap.fromTo(
          el,
          { y: yOffset, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.88,
            delay,
            ease: 'power4.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });

      // 7. ScrollTrigger Card & Row Group Staggers
      const staggerGroups = scope.querySelectorAll<HTMLElement>('[data-gsap-stagger-group]');
      staggerGroups.forEach((group) => {
        const children = group.querySelectorAll<HTMLElement>('[data-gsap-stagger-item]');
        if (children.length === 0) return;
        gsap.fromTo(
          children,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.82,
            stagger: 0.085,
            ease: 'power4.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });

      // 8. Animated Numeric Counters via gsap.fromTo (Agency Metrics & Pricing)
      const counters = scope.querySelectorAll<HTMLElement>('[data-gsap-counter]');
      counters.forEach((el) => {
        const target = Number(el.dataset.gsapCounter ?? '0');
        const prefix = el.dataset.gsapPrefix ?? '';
        const suffix = el.dataset.gsapSuffix ?? '';
        const decimals = Number(el.dataset.gsapDecimals ?? '0');
        const formatCommas = el.dataset.gsapCommas === 'true';

        if (!Number.isFinite(target) || target === 0) return;

        const counterObj = { val: 0 };
        gsap.fromTo(
          counterObj,
          { val: 0 },
          {
            val: target,
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
            onUpdate: () => {
              const formatted =
                decimals > 0
                  ? counterObj.val.toFixed(decimals)
                  : formatCommas
                    ? Math.round(counterObj.val).toLocaleString('en-US')
                    : String(Math.round(counterObj.val));
              el.textContent = `${prefix}${formatted}${suffix}`;
            },
            onComplete: () => {
              const finalFormatted =
                decimals > 0
                  ? target.toFixed(decimals)
                  : formatCommas
                    ? Math.round(target).toLocaleString('en-US')
                    : String(Math.round(target));
              el.textContent = `${prefix}${finalFormatted}${suffix}`;
            },
          },
        );
      });

      // 9. Expanding 1px Hairline Dividers via gsap.fromTo
      const lines = scope.querySelectorAll<HTMLElement>('[data-gsap-line]');
      lines.forEach((line) => {
        const delay = Number(line.dataset.gsapDelay ?? '0');
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            delay,
            ease: 'power3.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: line,
              start: 'top 92%',
              once: true,
            },
          },
        );
      });

      // 10. Minimalist Animated Data Bars via gsap.fromTo
      const bars = scope.querySelectorAll<HTMLElement>('[data-gsap-bar]');
      bars.forEach((bar) => {
        const target = Number(bar.dataset.gsapTarget ?? '1');
        const delay = Number(bar.dataset.gsapDelay ?? '0');
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: target,
            duration: 1.0,
            delay,
            ease: 'power4.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: bar,
              start: 'top 92%',
              once: true,
            },
          },
        );
      });

      // 11. Self-Drawing SVG Anatomy Arrows via gsap.fromTo
      const arrowContainers = scope.querySelectorAll<HTMLElement>('[data-gsap-anatomy]');
      arrowContainers.forEach((container) => {
        const paths = container.querySelectorAll<SVGPathElement>('[data-gsap-arrow-path]');
        const dots = container.querySelectorAll<SVGCircleElement>('[data-gsap-arrow-dot]');
        const labels = container.querySelectorAll<HTMLElement>('[data-gsap-arrow-label]');

        paths.forEach((path, idx) => {
          const length = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 260;
          gsap.fromTo(
            path,
            { strokeDasharray: length, strokeDashoffset: length, opacity: 0 },
            {
              strokeDashoffset: 0,
              opacity: 1,
              duration: 0.85,
              delay: 0.14 + idx * 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: container,
                start: 'top 84%',
                once: true,
              },
            },
          );
        });

        if (dots.length > 0) {
          gsap.fromTo(
            dots,
            { opacity: 0, scale: 0 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.45,
              stagger: 0.1,
              delay: 0.1,
              transformOrigin: 'center center',
              ease: 'power3.out',
              scrollTrigger: {
                trigger: container,
                start: 'top 84%',
                once: true,
              },
            },
          );
        }

        if (labels.length > 0) {
          gsap.fromTo(
            labels,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.1,
              delay: 0.2,
              ease: 'power4.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: container,
                start: 'top 84%',
                once: true,
              },
            },
          );
        }
      });

      // 12. Subtle Desktop Scrub Parallax (Fine-Pointer Desktop Only)
      if (isFineDesktop) {
        const parallaxEls = scope.querySelectorAll<HTMLElement>('[data-gsap-parallax]');
        parallaxEls.forEach((el) => {
          const speed = Number(el.dataset.gsapParallax ?? '18');
          gsap.fromTo(
            el,
            { y: speed },
            {
              y: -speed,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          );
        });

        // 13. Subtle Magnetic Pull on Primary CTA Buttons (Desktop Only)
        const magneticEls = scope.querySelectorAll<HTMLElement>('[data-gsap-magnetic]');
        magneticEls.forEach((el) => {
          const onMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect();
            const relX = (e.clientX - rect.left - rect.width / 2) * 0.16;
            const relY = (e.clientY - rect.top - rect.height / 2) * 0.16;
            gsap.to(el, {
              x: relX,
              y: relY,
              duration: 0.35,
              ease: 'power3.out',
            });
          };
          const onLeave = () => {
            gsap.to(el, {
              x: 0,
              y: 0,
              duration: 0.5,
              ease: 'elastic.out(1, 0.5)',
            });
          };
          el.addEventListener('mousemove', onMove);
          el.addEventListener('mouseleave', onLeave);
          cleanupListeners.push(() => {
            el.removeEventListener('mousemove', onMove);
            el.removeEventListener('mouseleave', onLeave);
          });
        });

        // 14. Smooth Microinteractions on Interactive Buttons & Links
        const buttons = scope.querySelectorAll<HTMLElement>('[data-gsap-btn]');
        buttons.forEach((btn) => {
          const onEnter = () => {
            gsap.to(btn, {
              y: -2,
              scale: 1.02,
              duration: 0.26,
              ease: 'power3.out',
            });
          };
          const onLeave = () => {
            gsap.to(btn, {
              y: 0,
              scale: 1,
              duration: 0.34,
              ease: 'power3.out',
            });
          };
          const onDown = () => {
            gsap.to(btn, {
              y: 0,
              scale: 0.985,
              duration: 0.12,
              ease: 'power2.out',
            });
          };
          const onUp = () => {
            gsap.to(btn, {
              y: -2,
              scale: 1.02,
              duration: 0.2,
              ease: 'power3.out',
            });
          };

          btn.addEventListener('mouseenter', onEnter);
          btn.addEventListener('mouseleave', onLeave);
          btn.addEventListener('mousedown', onDown);
          btn.addEventListener('mouseup', onUp);

          cleanupListeners.push(() => {
            btn.removeEventListener('mouseenter', onEnter);
            btn.removeEventListener('mouseleave', onLeave);
            btn.removeEventListener('mousedown', onDown);
            btn.removeEventListener('mouseup', onUp);
          });
        });
      }

      ScrollTrigger.refresh();
    }, rootRef.current);

    const refreshTimeout = window.setTimeout(() => {
      window.ScrollTrigger?.refresh();
    }, 550);

    return () => {
      window.clearTimeout(refreshTimeout);
      cleanupListeners.forEach((fn) => fn());
      ctx.revert();
      if (tickerFn && window.gsap) {
        window.gsap.ticker.remove(tickerFn);
      }
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, [rootRef]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -56, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const refreshScrollTrigger = useCallback(() => {
    window.setTimeout(() => {
      window.ScrollTrigger?.refresh();
    }, 120);
  }, []);

  return { scrollToSection, refreshScrollTrigger };
}
