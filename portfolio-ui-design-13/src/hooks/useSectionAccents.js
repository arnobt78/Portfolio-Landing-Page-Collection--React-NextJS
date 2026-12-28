import { useEffect } from "react";
import { gsap } from "gsap";

// Enhance static elements without hiding content if the animation library fails.
export default function useSectionAccents(reducedMotion) {
  useEffect(() => {
    if (reducedMotion) return;
    let context;
    let cancelled = false;
    import("gsap/ScrollTrigger").then((plugin) => {
      if (cancelled) return;
      gsap.registerPlugin(plugin.ScrollTrigger);
      context = gsap.context(() => {
        gsap.utils.toArray("#projects h2, #experience h2, #contact form > div").forEach((element, index) => {
          gsap.from(element, {
            y: 16,
            opacity: 0.78,
            duration: 0.65,
            delay: (index % 3) * 0.06,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 92%", once: true },
          });
        });
      });
    }).catch(() => {});
    return () => { cancelled = true; context?.revert(); };
  }, [reducedMotion]);
}
