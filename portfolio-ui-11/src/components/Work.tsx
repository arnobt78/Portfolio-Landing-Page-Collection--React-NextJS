import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import "./styles/Work.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Illustrative concepts keep the gallery reusable without claiming client work.
const projects = [
  { name: "Orbit Notes", category: "Product concept", tools: "React · Interaction · Motion", image: "/images/work-orbit.webp", alt: "A small astronaut exploring a world of notes" },
  { name: "Pixel Studio", category: "Creative tools", tools: "Interface · Design · TypeScript", image: "/images/work-pixel.webp", alt: "A miniature creative studio with colorful forms" },
  { name: "Pocket Grove", category: "Interactive concept", tools: "Three.js · Animation · UX", image: "/images/work-grove.webp", alt: "A friendly robot caring for a tiny garden" },
  { name: "Drift Lab", category: "App concept", tools: "Prototype · React · Motion", image: "/images/work-drift.webp", alt: "A playful floating interface being explored" },
  { name: "Nova Market", category: "Commerce concept", tools: "Design · Frontend · Accessibility", image: "/images/work-nova.webp", alt: "A whimsical miniature storefront" },
  { name: "Little Worlds", category: "Creative concept", tools: "Art direction · Web · 3D", image: "/images/work-worlds.webp", alt: "A cozy miniature creative workspace" },
];

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const cycleRef = useRef<HTMLDivElement>(null);
  const [cycleWidth, setCycleWidth] = useState(0);
  const [copies, setCopies] = useState(2);
  const [visible, setVisible] = useState(() => !("IntersectionObserver" in window));
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const [reduced, setReduced] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  const [manualPause, setManualPause] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  // Measure one complete cycle so the loop remains seamless at every viewport width.
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const cycle = cycleRef.current;
    if (!viewport || !cycle) return;
    const measure = () => {
      const width = cycle.getBoundingClientRect().width;
      if (!width) return;
      setCycleWidth(width);
      setCopies(Math.max(2, Math.ceil(viewport.clientWidth / width) + 1));
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(viewport);
    observer?.observe(cycle);
    window.addEventListener("resize", measure);
    return () => { observer?.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "80px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(query?.matches ?? false);
    const updateVisibility = () => setPageVisible(!document.hidden);
    query?.addEventListener?.("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    updateMotion();
    updateVisibility();
    return () => { query?.removeEventListener?.("change", updateMotion); document.removeEventListener("visibilitychange", updateVisibility); };
  }, []);

  // Reveal the reel without overriding the independent 3D scroll timelines.
  useGSAP(() => {
    if (reduced) return;
    gsap.from(".work-heading > div", { y: 22, opacity: 0.65, duration: 0.75, ease: "power3.out", scrollTrigger: { trigger: ".work-section", start: "top 90%", once: true } });
    gsap.from(".work-cycle:first-child .work-box", { y: 20, opacity: 0.65, duration: 0.7, stagger: 0.09, ease: "power2.out", scrollTrigger: { trigger: ".work-viewport", start: "top 92%", once: true } });
  }, { scope: sectionRef, dependencies: [reduced], revertOnUpdate: true });

  const active = cycleWidth > 0 && visible && pageVisible && !reduced && !manualPause && !hovered && !focused;
  const trackStyle = { "--cycle-width": `${cycleWidth}px`, "--cycle-duration": `${Math.max(28, cycleWidth / 38)}s` } as CSSProperties;
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  };

  return (
    <section className={`work-section${reduced ? " work-reduced" : ""}`} id="work" ref={sectionRef} onFocusCapture={() => setFocused(true)} onBlurCapture={onBlur}>
      <div className="work-heading section-container">
        <div><p className="work-eyebrow">A selection of ideas / 06</p><h2>My <span>Work</span></h2><p className="work-intro">A collection of playful concept projects, made to explore design, motion and code.</p></div>
        {!reduced && <button className="work-pause" type="button" aria-pressed={manualPause} onClick={() => { if (manualPause) setFocused(false); setManualPause(value => !value); }}>{manualPause ? "Resume reel" : "Pause reel"}</button>}
      </div>
      <div className="work-viewport" ref={viewportRef} tabIndex={0} aria-label="Concept project reel; focus pauses motion">
        <div className="work-track" style={{ ...trackStyle, animationPlayState: active ? "running" : "paused" }} data-ready={cycleWidth > 0}>
          {Array.from({ length: copies }, (_, cycleIndex) => (
            <div className="work-cycle" key={cycleIndex} ref={cycleIndex === 0 ? cycleRef : undefined} aria-hidden={cycleIndex > 0 ? true : undefined}>
              {projects.map((project, index) => (
                <article className="work-box" key={project.name} onPointerEnter={event => { if (event.pointerType !== "touch") setHovered(true); }} onPointerLeave={event => { if (event.pointerType !== "touch") setHovered(false); }}>
                  <div className="work-image"><img src={project.image} alt={project.alt} width="800" height="600" loading="lazy" /></div>
                  <div className="work-info"><div className="work-title"><span>{String(index + 1).padStart(2, "0")}</span><p>{project.category}</p></div><h3>{project.name}</h3><p>{project.tools}</p><small>CONCEPT PROJECT</small></div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
