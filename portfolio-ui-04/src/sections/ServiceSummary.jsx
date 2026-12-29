/**
 * Service summary: large scrolling titles with parallax-style movement.
 * Each title block moves at different xPercent as user scrolls (scrub = tied to scroll position).
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);
const ServiceSummary = () => {
  const sectionRef = useRef(null);
  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add({
      desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
    }, (context) => {
      const distances = context.conditions.desktop ? [12, -12, 16, -16] : [3, -3, 3, -3];
      distances.forEach((distance, index) => {
        gsap.to(`#title-service-${index + 1}`, {
          xPercent: distance,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    });
    return () => motion.revert();
  }, { scope: sectionRef });
  return (
    <section ref={sectionRef} className="service-summary mt-20 overflow-hidden font-light leading-snug text-center mb-42">
      <div id="title-service-1" className="service-line">
        <p>Architecture</p>
      </div>
      <div
        id="title-service-2"
        className="service-line flex items-center justify-center gap-2 sm:gap-3"
      >
        <p className="font-normal">Development</p>
        <div className="w-4 h-1 sm:w-10 md:w-32 bg-gold" />
        <p>Deployment</p>
      </div>
      <div
        id="title-service-3"
        className="service-line flex items-center justify-center gap-2 sm:gap-3"
      >
        <p>APIs</p>
        <div className="w-4 h-1 sm:w-10 md:w-32 bg-gold" />
        <p className="italic">Frontends</p>
        <div className="w-4 h-1 sm:w-10 md:w-32 bg-gold" />
        <p>Scalability</p>
      </div>
      <div id="title-service-4" className="service-line">
        <p>Databases</p>
      </div>
    </section>
  );
};

export default ServiceSummary;
