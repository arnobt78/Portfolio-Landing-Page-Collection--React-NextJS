/**
 * Reusable section header: subtitle, large title (split by spaces into lines), and body text.
 * Optional scroll-triggered timeline (withScrollTrigger) so animation starts when section enters view.
 */
import { useRef } from "react";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const AnimatedHeaderSection = ({
  subTitle,
  title,
  text,
  textColor,
  withScrollTrigger = false,
}) => {
  const contextRef = useRef(null);
  const shouldSplitTitle = title.includes(" ");
  const titleParts = shouldSplitTitle ? title.split(" ") : [title];
  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".header-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power2.inOut",
        scrollTrigger: withScrollTrigger
          ? { trigger: contextRef.current, start: "top 85%" }
          : undefined,
      });
    });
    return () => motion.revert();
  }, { scope: contextRef, dependencies: [withScrollTrigger] });
  return (
    <div ref={contextRef}>
      {/* clipPath keeps overflow hidden for the sliding-up animation */}
      <div style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}>
        <div
          className="flex flex-col justify-center gap-12 pt-16 sm:gap-16"
        >
          <p
            className={`header-reveal text-xs sm:text-sm font-light tracking-[0.3em] uppercase px-6 sm:px-10 ${textColor}`}
          >
            {subTitle}
          </p>
          <div className="px-6 sm:px-10">
            <h1
              className={`flex flex-col gap-12 uppercase banner-text-responsive sm:gap-16 md:block ${textColor}`}
            >
              {titleParts.map((part, index) => (
                <span className="header-reveal inline-block" key={index}>
                  {part}{index < titleParts.length - 1 ? "\u00a0" : ""}
                </span>
              ))}
            </h1>
          </div>
        </div>
      </div>
      <div className={`relative px-6 sm:px-10 ${textColor}`}>
        <div className="absolute inset-x-0 border-t-2" />
        <div className="py-12 sm:py-16 text-end">
          <AnimatedTextLines
            text={text}
            className={`font-light uppercase value-text-responsive ${textColor}`}
          />
        </div>
      </div>
    </div>
  );
};

export default AnimatedHeaderSection;
