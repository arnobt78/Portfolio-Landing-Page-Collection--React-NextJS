import { useEffect, useRef } from "react";

/** Timeline entries shown in alternating cards. */
const experiences = [
  {
    period: "2022 — Present",
    role: "Senior Frontend Engineer",
    company: "Tech Innovators Inc.",
    description:
      "Leading frontend architecture for a suite of fintech products. Implemented micro-frontend architecture, reduced bundle size by 40%, and mentored a team of 5 developers.",
    technologies: ["React", "TypeScript", "Next.js", "GraphQL"],
  },
  {
    period: "2020 — 2022",
    role: "Frontend Engineer",
    company: "Digital Solutions Co.",
    description:
      "Built and maintained multiple React applications for enterprise clients. Introduced automated testing practices that improved code coverage to 85%.",
    technologies: ["React", "Redux", "Jest", "Cypress"],
  },
  {
    period: "2019 — 2020",
    role: "Junior Developer",
    company: "StartUp Labs",
    description:
      "Contributed to the development of a SaaS platform from MVP to production. Collaborated with designers to implement pixel-perfect UI components.",
    technologies: ["React", "Node.js", "MongoDB", "AWS"],
  },
  {
    period: "2018 — 2019",
    role: "Freelance Developer",
    company: "Self-Employed",
    description:
      "Delivered custom web solutions for small businesses and startups. Built 15+ websites and applications, handling everything from design to deployment.",
    technologies: ["JavaScript", "PHP", "WordPress", "MySQL"],
  },
];

/** Career timeline. Even/odd items alternate left/right on desktop (idx % 2); vertical line and dots in the middle. */
export const Experience = () => {
  const timelineRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof preference.addEventListener !== "function") return;
    let frame;

    // One throttled update keeps the line and dots aligned while scrolling either way.
    const update = () => {
      frame = undefined;
      const timeline = timelineRef.current;
      if (!timeline || !progressRef.current || preference.matches) return;
      const bounds = timeline.getBoundingClientRect();
      const threshold = window.innerHeight * 0.65;
      const progress = Math.max(0, Math.min(1, (threshold - bounds.top) / Math.max(bounds.height, 1)));
      progressRef.current.style.transform = `scaleY(${progress})`;
      timeline.querySelectorAll("[data-timeline-dot]").forEach((dot) => {
        dot.classList.toggle("timeline-dot-active", dot.getBoundingClientRect().top <= threshold);
      });
    };
    const schedule = () => {
      if (!preference.matches && frame === undefined) frame = requestAnimationFrame(update);
    };
    const updatePreference = () => {
      if (preference.matches) {
        if (frame !== undefined) cancelAnimationFrame(frame);
        frame = undefined;
        timelineRef.current?.querySelectorAll("[data-timeline-dot]").forEach((dot) => dot.classList.remove("timeline-dot-active"));
      } else {
        schedule();
      }
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", updatePreference);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", updatePreference);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="text-secondary-foreground text-sm
           font-medium tracking-wider uppercase reveal-on-scroll"
          >
            Career Journey
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6 reveal-on-scroll animation-delay-100
            text-secondary-foreground"
          >
            Experience that{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              speaks volumes.
            </span>
          </h2>

          <p
            className="text-muted-foreground
           reveal-on-scroll animation-delay-200"
          >
            A timeline of my professional growth, from curious beginner to
            senior engineer leading teams and building products at scale.
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          <div aria-hidden="true" className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary/20 -translate-x-1/2">
            <div ref={progressRef} className="timeline-progress h-full w-full origin-top bg-primary" />
          </div>

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8"
              >
                {/* Timeline Dot */}
                <div aria-hidden="true" data-timeline-dot className="timeline-dot absolute left-0 md:left-1/2 top-0 w-3 h-3 rounded-full -translate-x-1/2 ring-4 ring-background z-10" />

                {/* Alternate left/right: even idx = right column + text-right, odd = left column */}
                <div
                  data-reveal-direction="alternate"
                  style={{ animationDelay: `${(idx + 1) * 150}ms` }}
                  className={`reveal-on-scroll pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
