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
 *  [data-reveal-group]   direct children slide in, alternating left/right
 *  [data-slide]          slides in from data-slide="left" | "right"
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

    // Replays every time an element enters, in either scroll direction, and
    // reverses as it leaves, so motion responds to scrolling continuously.
    const REPLAY = 'play reverse play reverse';
    const enter = (trigger, start = 'top 90%') => ({ trigger, start, end: 'bottom 6%', toggleActions: REPLAY });

    mm.add(MOTION_OK, () => {
      q('[data-split]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true, // re-split after webfonts load / on resize
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 110,
              rotate: 2,
              duration: 1.1,
              stagger: 0.08,
              ease: 'expo.out',
              scrollTrigger: enter(el, 'top 92%'),
            });
          },
        });
        // Headlines keep drifting sideways while they are on screen.
        gsap.fromTo(el, { xPercent: 2.5 }, {
          xPercent: -2.5,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        });
      });

      q('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 1,
          delay: Number(el.dataset.reveal) || 0,
          scrollTrigger: enter(el),
        });
      });

      // Cards: each one slides in on its own, alternating from left and right.
      q('[data-reveal-group]').forEach((el) => {
        Array.from(el.children).forEach((child, i) => {
          const fromLeft = i % 2 === 0;
          gsap.from(child, {
            x: fromLeft ? -70 : 70,
            y: 40,
            rotate: fromLeft ? -1.5 : 1.5,
            opacity: 0,
            duration: 1,
            delay: (i % 3) * 0.06,
            ease: 'expo.out',
            scrollTrigger: enter(child, 'top 94%'),
          });
        });
      });

      // Slide in from one side: data-slide="left" | "right".
      q('[data-slide]').forEach((el) => {
        const dir = el.dataset.slide === 'right' ? 1 : -1;
        gsap.from(el, { xPercent: 18 * dir, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: enter(el) });
      });

      q('[data-clip]').forEach((el) => {
        gsap.fromTo(el,
          { clipPath: 'polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)' },
          {
            clipPath: 'polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)',
            duration: 1.4,
            ease: 'expo.inOut',
            scrollTrigger: enter(el, 'top 88%'),
          });
        const img = el.querySelector('img, video');
        if (img) gsap.from(img, { scale: 1.3, duration: 1.8, ease: 'expo.out', scrollTrigger: enter(el, 'top 88%') });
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
          scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'restart none restart none' },
          onUpdate: () => { el.textContent = String(Math.round(obj.v)); },
        });
      });
    });
  }, scopeRef, deps);
}

export { gsap, ScrollTrigger, SplitText };
