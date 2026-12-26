import { useEffect } from 'react';

// Animate on entry without hiding content when JavaScript or observers are unavailable.
export default function ScrollMotion() {
  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations = new Map();
    const parallax = [...document.querySelectorAll('[data-parallax]')];
    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      if (preference.matches) return;
      parallax.forEach((element) => {
        const bounds = element.parentElement.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
        const progress = (window.innerHeight / 2 - (bounds.top + bounds.height / 2)) / window.innerHeight;
        element.style.translate = `0 ${Math.max(-12, Math.min(12, progress * 18))}px`;
      });
    };
    const scheduleParallax = () => {
      if (!frame && !preference.matches) frame = requestAnimationFrame(updateParallax);
    };
    window.addEventListener('scroll', scheduleParallax, { passive: true });
    window.addEventListener('resize', scheduleParallax);
    scheduleParallax();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
        if (!isIntersecting || intersectionRatio < 0.12 || preference.matches) return;
        const index = Number(target.dataset.revealIndex) || 0;
        const direction = index % 2 ? 18 : -18;
        animations.get(target)?.cancel();
        const animation = target.animate(
          [{ opacity: 0, transform: `translate3d(${direction}px, 24px, 0) scale(.98)` },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }],
          { duration: 650, delay: Math.min(index * 70, 280), easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' },
        );
        animations.set(target, animation);
        animation.onfinish = () => { if (animations.get(target) === animation) animations.delete(target); };
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    const stop = () => {
      if (preference.matches) {
        animations.forEach((animation) => animation.cancel());
        cancelAnimationFrame(frame);
        frame = 0;
        parallax.forEach((element) => { element.style.translate = ''; });
      } else scheduleParallax();
    };
    preference.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', stop);
      window.removeEventListener('scroll', scheduleParallax);
      window.removeEventListener('resize', scheduleParallax);
      cancelAnimationFrame(frame);
      parallax.forEach((element) => { element.style.translate = ''; });
      animations.forEach((animation) => animation.cancel());
    };
  }, []);
  return null;
}
