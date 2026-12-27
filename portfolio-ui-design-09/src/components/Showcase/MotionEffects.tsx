'use client';

import { useEffect } from 'react';

export default function MotionEffects() {
  useEffect(() => {
    let cleanup = () => {};
    let disposed = false;
    let generation = 0;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const start = async () => {
      const current = ++generation;
      cleanup();
      if (media.matches) return;
      const modules = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).catch(() => null);
      if (!modules) return;
      const [{ gsap }, { ScrollTrigger }] = modules;
      if (disposed || current !== generation || media.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      const context = gsap.context(() => {
        reveals.forEach((element, index) => {
          const delay = Math.min(Number(element.dataset.delay || 0), 4) * .075;
          const reveal = () => {
            if (document.activeElement instanceof HTMLElement && element.contains(document.activeElement)) return;
            gsap.fromTo(element, { y: 22, x: index % 2 ? 10 : -10, rotation: index % 2 ? .4 : -.4, opacity: .35 },
              { y: 0, x: 0, rotation: 0, opacity: 1, duration: .7, delay, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform,opacity' });
          };
          ScrollTrigger.create({ trigger: element, start: 'top 90%', onEnter: reveal, onEnterBack: reveal });
        });
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
          gsap.fromTo(element, { y: -18 }, { y: 18, ease: 'none', scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
      });
      const revealFocus = (event: FocusEvent) => {
        if (!(event.target instanceof HTMLElement)) return;
        let element: HTMLElement | null = event.target;
        while (element) {
          if (element.hasAttribute('data-reveal')) { gsap.killTweensOf(element); gsap.set(element, { clearProps: 'opacity,transform' }); }
          element = element.parentElement;
        }
      };
      document.addEventListener('focusin', revealFocus);
      cleanup = () => {
        document.removeEventListener('focusin', revealFocus);
        reveals.forEach((element) => { gsap.killTweensOf(element); gsap.set(element, { clearProps: 'opacity,transform' }); });
        context.revert();
      };
    };
    const update = () => { void start(); };
    update();
    media.addEventListener('change', update);
    return () => { disposed = true; media.removeEventListener('change', update); cleanup(); };
  }, []);
  return null;
}
