/**
 * About section: header + image with clip-path reveal + AnimatedTextLines for bio.
 * Section scales slightly on scroll; image animates from “closed” clip to full visibility.
 */
import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const About = () => {
  const text = `Passionate about clean architecture
    I build scalable, high-performance solutions
    from prototype to production`;
  const aboutText = `I enjoy turning ideas into approachable, responsive web experiences.
    My focus is thoughtful interaction, readable code and performance.
    I explore frontend development, creative animation and accessible design through practical projects.`;
  const imgRef = useRef(null);
  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to("#about", {
        scale: 0.95,
        scrollTrigger: {
          trigger: "#about",
          start: "bottom 80%",
          end: "bottom 20%",
          scrub: true,
          markers: false,
        },
        ease: "power1.inOut",
      });

      gsap.from(imgRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        scrollTrigger: { trigger: imgRef.current, start: "top 88%" },
      });
    });
    return () => motion.revert();
  });
  return (
    <section id="about" className="min-h-screen bg-black rounded-b-4xl">
      <AnimatedHeaderSection
        subTitle={"Code with purpose, built to scale"}
        title={"About"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      <div className="flex flex-col items-center justify-between gap-12 px-6 pb-16 text-base font-light tracking-wide sm:px-10 lg:flex-row md:text-xl lg:text-2xl text-white/70">
        <img
          ref={imgRef}
          src="images/man.jpg"
          alt="Portrait of a developer"
          className="w-md rounded-3xl"
        />
        <AnimatedTextLines text={aboutText} className={"w-full"} />
      </div>
    </section>
  );
};

export default About;
