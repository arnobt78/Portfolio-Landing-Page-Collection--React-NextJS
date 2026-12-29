/**
 * Services section: dark block with sticky service cards. Each card animates in on scroll;
 * on desktop, sticky top and margin create a stacked “stack” effect as you scroll.
 */
import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { servicesData } from "../constants";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Services = () => {
  const text = `I build secure, high-performance full-stack apps
    with smooth UX to drive growth 
    not headaches.`;
  const serviceRefs = useRef([]);
  const isDesktop = useMediaQuery({ minWidth: "48rem" }); //768px
  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      serviceRefs.current.forEach((el) => {
        if (!el) return;

        const reveal = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
        reveal.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.7,
          ease: "power2.inOut",
        }).from(el.querySelectorAll("h2, p, h3"), {
          y: 12,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.inOut",
        }, "<0.12");
      });
    });
    return () => motion.revert();
  }, []);
  return (
    <section id="services" className="min-h-screen bg-black rounded-t-4xl">
      <AnimatedHeaderSection
        subTitle={"Behind the scene, Beyond the screen"}
        title={"Service"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      {servicesData.map((service, index) => (
        <div
          ref={(el) => (serviceRefs.current[index] = el)}
          key={index}
          className="sticky px-6 sm:px-10 pt-6 pb-12 text-white bg-black border-t-2 border-white/30"
          style={
            isDesktop
              ? {
                  // Sticky offset increases per card so they stack visually as you scroll
                  top: `calc(10vh + ${index * 5}em)`,
                  marginBottom: `${(servicesData.length - index - 1) * 5}rem`,
                }
              : { top: 0 }
          }
        >
          <div className="flex items-center justify-between gap-4 font-light">
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl lg:text-4xl">{service.title}</h2>
              <p className="text-base leading-relaxed tracking-wide lg:text-xl text-white/70 text-pretty">
                {service.description}
              </p>
              <div className="flex flex-col gap-2 text-lg sm:gap-4 lg:text-2xl text-white/80">
                {service.items.map((item, itemIndex) => (
                  <div key={`item-${index}-${itemIndex}`}>
                    <h3 className="flex">
                      <span className="mr-12 text-lg text-white/30">
                        0{itemIndex + 1}
                      </span>
                      {item.title}
                    </h3>
                    {itemIndex < service.items.length - 1 && (
                      <div className="w-full h-px my-2 bg-white/30" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Services;
