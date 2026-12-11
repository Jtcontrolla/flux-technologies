import { useLayoutEffect, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'expo.out', duration: 1 });

// Avoid a refresh storm on mobile when the URL bar shows/hides.
ScrollTrigger.config({ ignoreMobileResize: true });

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/**
 * Lifecycle-safe GSAP hook. Everything created inside `setup` is scoped to
 * `scopeRef` and reverted on unmount / dependency change (gsap.context).
 * `setup` receives (ctx, mm) where mm is a gsap.matchMedia bound to the context,
 * so callers can gate animations on reduced motion and breakpoints.
 */
export function useGsap(setup, scopeRef, deps = []) {
  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context((self) => setup(self, mm), scopeRef?.current || undefined);
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, deps);
}

/**
 * Declarative scroll behaviours for a page/section scope.
 *  [data-split]          headline: lines rise out of a mask
 *  [data-reveal]         block fades/slides in   (value = stagger group delay)
 *  [data-reveal-group]   direct children stagger in
 *  [data-clip]           image wipes in along the 60deg slant
 *  [data-parallax="n"]   moves n% of its height across the viewport
 *  [data-count]          number counts up from 0
 *
 * Reveals tween opacity only, never visibility: content that has not been
 * revealed yet must stay focusable, so keyboard users can still tab into it
 * (focus scrolls it into view, which plays the reveal).
 */
export function useScrollReveals(scopeRef, deps = []) {
  useGsap((_, mm) => {
    const root = scopeRef.current;
    if (!root) return;
    // Scopes can nest (a page scope containing a component scope). Each element
    // is owned by its nearest scope only, so it is never animated twice.
    root.setAttribute('data-reveal-scope', '');
    const q = (s) => Array.from(root.querySelectorAll(s))
      .filter((el) => el.parentElement?.closest('[data-reveal-scope]') === root);

    // Counters must always end on their true value.
    q('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count);
      el.textContent = String(end);
    });

    mm.add(MOTION_OK, () => {
      q('[data-split]').forEach((el) => {
        let played = false;
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true, // re-split after webfonts load / on resize
          onSplit(self) {
            if (played) return undefined;
            return gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.15,
              stagger: 0.09,
              ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              onComplete: () => { played = true; },
            });
          },
        });
      });

      q('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 1.1,
          delay: Number(el.dataset.reveal) || 0,
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      q('[data-reveal-group]').forEach((el) => {
        gsap.from(el.children, {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });

      q('[data-clip]').forEach((el) => {
        gsap.fromTo(el,
          { clipPath: 'polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)' },
          {
            clipPath: 'polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)',
            duration: 1.5,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            onComplete: () => gsap.set(el, { clearProps: 'clipPath' }),
          });
        const img = el.querySelector('img, video');
        if (img) gsap.from(img, { scale: 1.25, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });

      q('[data-parallax]').forEach((el) => {
        const amt = Number(el.dataset.parallax) || 12;
        gsap.fromTo(el, { yPercent: -amt / 2 }, {
          yPercent: amt / 2,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      q('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count);
        const obj = { v: 0 };
        el.textContent = '0';
        gsap.to(obj, {
          v: end,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => { el.textContent = String(Math.round(obj.v)); },
        });
      });
    });
  }, scopeRef, deps);
}

export { gsap, ScrollTrigger, SplitText };
