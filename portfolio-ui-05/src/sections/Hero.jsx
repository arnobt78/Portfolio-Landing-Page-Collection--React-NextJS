import { Button } from "@/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Twitter,
  Download,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { useEffect, useRef } from "react";

const DOT_COUNT = 30;
/* Precomputed at module load so we don't call Math.random during render (keeps React render pure for lint) */
const dotStyles = [...Array(DOT_COUNT)].map(() => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
  animationDelay: `${Math.random() * 5}s`,
}));

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "GraphQL",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Prisma",
  "Jest",
  "Cypress",
  "Figma",
  "Git",
  "GitHub Actions",
];

/** Full-viewport hero: headline, CTAs, profile image, skills marquee. Scroll hint links to #about. */
export const Hero = () => {
  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof preference.addEventListener !== "function") return;
    let frame;
    let heroVisible = true;
    const update = () => {
      frame = undefined;
      const section = sectionRef.current;
      const background = backgroundRef.current;
      if (!section || !background) return;
      const bounds = section.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      const offset = Math.min(20, Math.max(0, -bounds.top * 0.06));
      background.style.setProperty("--hero-shift", `${offset}px`);
    };
    const schedule = () => {
      if (!preference.matches && heroVisible && frame === undefined)
        frame = requestAnimationFrame(update);
    };
    const updatePreference = () => {
      if (preference.matches) {
        if (frame !== undefined) cancelAnimationFrame(frame);
        frame = undefined;
        backgroundRef.current?.style.removeProperty("--hero-shift");
      } else {
        schedule();
      }
    };
    const observer =
      typeof window.IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => {
            heroVisible = entry.isIntersecting;
            if (heroVisible) schedule();
          })
        : null;
    if (sectionRef.current) observer?.observe(sectionRef.current);
    window.addEventListener("scroll", schedule, { passive: true });
    preference.addEventListener("change", updatePreference);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      preference.removeEventListener("change", updatePreference);
      observer?.disconnect();
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          ref={backgroundRef}
          src="/hero-bg.jpg"
          alt=""
          className="hero-background w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {dotStyles.map((style, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              ...style,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="reveal-on-scroll">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Engineer • React Specialist
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block reveal-on-scroll animation-delay-100">
                  Crafting{" "}
                  <span className="text-primary glow-text">digital</span>
                </span>{" "}
                <span className="block reveal-on-scroll animation-delay-200">
                  experiences with
                </span>{" "}
                <span className="block font-serif italic font-normal text-white reveal-on-scroll animation-delay-300">
                  precision.
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg reveal-on-scroll animation-delay-400">
                Hi, I'm John Doe — a software engineer specializing in React,
                Next.js, and TypeScript. I build scalable, performant web
                applications that users love.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 reveal-on-scroll animation-delay-500">
              <Button size="lg" href="#contact">
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton>
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 reveal-on-scroll animation-delay-600">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {[
                { icon: Github, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Twitter, href: "#" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>
          {/* Right Column - Profile Image */}
          <div className="relative">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-gradient-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/profile-photo.jpg"
                  alt="John Doe"
                  className="w-full aspect-[4/5] object-cover rounded-2xl reveal-on-scroll animation-delay-200"
                  data-reveal-direction="right"
                  data-reveal-id="hero-image"
                />

                {/* Floating Badge */}
                <div
                  className="absolute -bottom-4 -right-4 reveal-on-scroll"
                  data-reveal-after="hero-image"
                  data-reveal-after-delay="170"
                >
                  <div data-reveal-nudge>
                    <div className="glass rounded-xl px-4 h-14 animate-float flex items-center gap-3 whitespace-nowrap">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm font-medium">
                        Available for work
                      </span>
                    </div>
                  </div>
                </div>
                {/* Stats Badge */}
                <div
                  className="absolute top-4 left-4 sm:-top-4 sm:-left-14 reveal-on-scroll"
                  data-reveal-after="hero-image"
                  data-reveal-after-delay="70"
                >
                  <div className="-rotate-45">
                    <div data-reveal-nudge>
                      <div className="glass rounded-xl px-4 h-14 animate-float animation-delay-500 flex items-center gap-2 whitespace-nowrap">
                        <span className="text-xl font-bold text-primary">
                          5+
                        </span>
                        <span className="text-sm text-white/50">
                          Years Exp.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-20 reveal-on-scroll animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            {/* Edge fades hide the seam where the duplicated marquee content loops */}
            <div
              className="skills-marquee-fade absolute left-0 top-0 bottom-0 w-32
             bg-gradient-to-r from-background to-transparent z-10"
            />
            <div
              className="skills-marquee-fade absolute right-0 top-0 bottom-0 w-32
             bg-gradient-to-l from-background to-transparent z-10"
            />
            <div className="skills-marquee flex animate-marquee">
              {/* Duplicate skills array so marquee can scroll -50% and loop seamlessly */}
              {[...skills, ...skills].map((skill, idx) => (
                <div
                  key={idx}
                  aria-hidden={idx >= skills.length}
                  className={`flex-shrink-0 px-8 py-4 ${idx >= skills.length ? "skills-marquee-duplicate" : ""}`}
                >
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      reveal-on-scroll animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
