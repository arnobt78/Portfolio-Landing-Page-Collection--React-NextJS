import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import Contact from "./components/Contact";
import "./workshop.css";
const WorkshopScene = lazy(() => import("./components/WorkshopScene"));
const projects = [
  {
    id: "01",
    name: "FORM STUDY",
    kind: "PRODUCT CONCEPT",
    text: "A tactile digital home for objects made to be kept.",
    image: "/media/workshop-project.jpg",
    tags: "ART DIRECTION / WEB",
  },
  {
    id: "02",
    name: "COMMON PLACE",
    kind: "COMMUNITY CONCEPT",
    text: "A welcoming space for people to share ideas and make things together.",
    image: "/media/workshop-hero.jpg",
    tags: "INTERFACE / UX",
  },
  {
    id: "03",
    name: "FIELD NOTES",
    kind: "EDITORIAL CONCEPT",
    text: "A visual journal for curious minds and everyday discoveries.",
    image: "/media/workshop-notes.jpg",
    tags: "EDITORIAL / MOTION",
  },
];
const skills = [
  {
    icon: "✳",
    title: "Visual direction",
    text: "Shape an idea into a clear, memorable visual language.",
  },
  {
    icon: "⌘",
    title: "Interface engineering",
    text: "Build responsive, reusable interfaces with care for the details.",
  },
  {
    icon: "↗",
    title: "Motion & interaction",
    text: "Give useful moments a little character and life.",
  },
];
class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function useMotionAllowed() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    if (!window.matchMedia) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = navigator.connection;
    const update = () => setAllowed(!query.matches && !connection?.saveData);
    update();
    query.addEventListener?.("change", update);
    connection?.addEventListener?.("change", update);
    return () => {
      query.removeEventListener?.("change", update);
      connection?.removeEventListener?.("change", update);
    };
  }, []);
  return allowed;
}
function HeroArt({ motion }) {
  const node = useRef(null);
  const video = useRef(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [webglAvailable, setWebglAvailable] = useState(false);
  useEffect(() => {
    if (!node.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (!entry.isIntersecting || !motion) return;
        try {
          const context = document.createElement("canvas").getContext("webgl2");
          setWebglAvailable(Boolean(context));
          context?.getExtension("WEBGL_lose_context")?.loseContext();
        } catch {
          setWebglAvailable(false);
        }
      },
      { rootMargin: "100px" },
    );
    observer.observe(node.current);
    return () => observer.disconnect();
  }, [motion]);
  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (motion && visible && pageVisible) element.play().catch(() => {});
    else if (!element.paused) element.pause();
    return () => {
      if (!element.paused) element.pause();
    };
  }, [motion, visible, pageVisible]);
  return (
    <div ref={node} className="hero-art">
      <video
        ref={video}
        poster="/media/workshop-hero.jpg"
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
      >
        <source src="/media/workshop-motion.mp4" type="video/mp4" />
      </video>
      {motion && visible && pageVisible && webglAvailable && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <WorkshopScene />
          </Suspense>
        </SceneBoundary>
      )}
      {motion && visible && pageVisible && (
        <img className="art-sticker" src="/media/workshop-sticker.gif" alt="" />
      )}
      <span className="art-caption">FIG. 01 — IDEAS IN THE MAKING</span>
      <span className="art-index">WORKSHOP / 12</span>
    </div>
  );
}
function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading reveal">
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
function App() {
  const root = useRef(null);
  const [menu, setMenu] = useState(false);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  const motion = useMotionAllowed();
  useEffect(() => {
    if (!motion || paused) return;
    let context;
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([g, s]) => {
        if (cancelled) return;
        const gsap = g.gsap;
        gsap.registerPlugin(s.ScrollTrigger);
        context = gsap.context(() => {
          gsap.utils.toArray(".reveal").forEach((item, index) =>
            gsap.from(item, {
              y: 22,
              opacity: 0.7,
              duration: 0.8,
              delay: (index % 3) * 0.06,
              ease: "power3.out",
              scrollTrigger: { trigger: item, start: "top 90%", once: true },
            }),
          );
          gsap.utils.toArray(".parallax").forEach((item) =>
            gsap.fromTo(
              item,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: item.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              },
            ),
          );
        }, root);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      context?.revert();
    };
  }, [motion, paused]);
  return (
    <div ref={root} className="workshop">
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <header className="site-header shell">
        <a className="brand" href="#home">
          <span className="brand-icon">✳</span>
          <span>
            THE CREATIVE
            <br />
            <strong>WORKSHOP / 12</strong>
          </span>
        </a>
        <button
          type="button"
          className="menu-button"
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="main-nav"
          onClick={() => setMenu(!menu)}
        >
          {menu ? "×" : "☰"}
        </button>
        <nav
          id="main-nav"
          className={menu ? "navigation open" : "navigation"}
          aria-label="Main navigation"
        >
          {[
            ["#studio", "Studio"],
            ["#works", "Work"],
            ["#process", "Process"],
          ].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-contact"
            href="#contact"
            onClick={() => setMenu(false)}
          >
            LET’S TALK ↗
          </a>
        </nav>
      </header>
      <main id="home">
        <section className="hero shell">
          <div className="hero-topline">
            <span>AN INDEPENDENT CREATIVE PORTFOLIO</span>
            <span>ISSUE 012 / EST. WITH CURIOSITY</span>
          </div>
          <div className="hero-heading">
            <p className="eyebrow">DESIGN + DEVELOPMENT + A LITTLE WONDER</p>
            <h1>
              Ideas are
              <br />
              <em>made here.</em>
            </h1>
            <p className="hero-lead">
              I’m Arnob. I turn thoughtful ideas into useful digital
              experiences, one considered detail at a time.
            </p>
            <a className="button button-blue" href="#works">
              EXPLORE THE WORK ↘
            </a>
            <span className="hero-annotation">✳ SKETCH / BUILD / REFINE</span>
          </div>
          <HeroArt motion={motion && !paused} />
          <div className="hero-bottomline">
            <span>FIG. 01 — A CREATIVE WORK IN PROGRESS</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>
        <div className="motion-bar">
          <p>
            MADE WITH CURIOSITY <span>✳</span> BUILT WITH INTENTION{" "}
            <span>✳</span> ALWAYS IN PROGRESS
          </p>
          {motion && (
            <button
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? "Resume motion" : "Pause motion"}
            </button>
          )}
        </div>
        <section id="works" className="section shell">
          <SectionHeading
            label="01 / SELECTED WORK"
            title={
              <>
                A few ideas,
                <br />
                <em>put to work.</em>
              </>
            }
            description="Illustrative concept studies exploring how thoughtful design and technology can make the everyday a little better."
          />
          <div className="projects-grid">
            {projects.map((item, i) => (
              <article
                className={`project-card project-${i} reveal`}
                key={item.id}
              >
                <div className="project-image">
                  <img
                    className="parallax"
                    src={item.image}
                    alt=""
                    loading="lazy"
                  />
                  <span>CONCEPT STUDY / {item.id}</span>
                </div>
                <div className="project-content">
                  <p className="eyebrow">{item.kind}</p>
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                  <span>{item.tags}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="studio" className="section studio-section">
          <div className="shell studio-grid">
            <div className="studio-intro reveal">
              <p className="eyebrow">02 / INSIDE THE WORKSHOP</p>
              <h2>
                A good idea
                <br />
                <em>deserves care.</em>
              </h2>
              <p>
                I’m a developer who enjoys turning complex ideas into useful,
                expressive experiences. I care about how things work, how they
                feel and the people on the other side of the screen.
              </p>
              <a href="#contact">MORE ABOUT THE APPROACH ↗</a>
            </div>
            <div className="studio-notes reveal">
              <div className="note-top">
                <span>WORKSHOP NOTES</span>
                <span>✳ / 012</span>
              </div>
              <p>
                “Start with people.
                <br />
                Make room for play.
                <br />
                Sweat the details.”
              </p>
              <div className="note-bottom">
                <span>DESIGN IS A PRACTICE</span>
                <span>NOT A FORMULA ↗</span>
              </div>
            </div>
          </div>
        </section>
        <section className="section shell">
          <SectionHeading
            label="03 / THE TOOLKIT"
            title={
              <>
                Thoughtful tools.
                <br />
                <em>Human results.</em>
              </>
            }
            description="A blend of design sensibility and development craft, from a rough sketch to the final interaction."
          />
          <div className="skill-grid">
            {skills.map((item, i) => (
              <article className="skill-card reveal" key={item.title}>
                <div>
                  <span className="skill-icon">{item.icon}</span>
                  <span>0{i + 1} / 03</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="skill-line" />
              </article>
            ))}
          </div>
        </section>
        <section id="process" className="section process-section">
          <div className="shell">
            <SectionHeading
              label="04 / HOW IT COMES TOGETHER"
              title={
                <>
                  From sketch
                  <br />
                  <em>to experience.</em>
                </>
              }
              description="A simple process with room for questions, exploration and the unexpected."
            />
            <div className="process-grid">
              {[
                [
                  "01",
                  "Discover",
                  "Listen closely, understand the people and find the problem worth solving.",
                ],
                [
                  "02",
                  "Explore",
                  "Sketch, prototype and follow the ideas that make things clearer.",
                ],
                [
                  "03",
                  "Build & refine",
                  "Bring the details together, test thoughtfully and keep improving.",
                ],
              ].map(([n, title, text]) => (
                <article className="process-card reveal" key={n}>
                  <span>{n} /</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section shell">
          <SectionHeading
            label="05 / THE STUDY VIEWER"
            title={
              <>
                A closer look
                <br />
                <em>at the details.</em>
              </>
            }
            description="Use the arrows to explore the concept collection."
          />
          <div className="viewer reveal">
            <div className="viewer-image">
              <img
                src={projects[active].image}
                alt={`Illustrative artwork for ${projects[active].name}, a concept project`}
                loading="lazy"
              />
            </div>
            <div className="viewer-copy">
              <p className="eyebrow">CONCEPT {projects[active].id} / 03</p>
              <h3>{projects[active].name}</h3>
              <p>{projects[active].text}</p>
              <div className="viewer-controls">
                <button
                  type="button"
                  aria-label="Previous concept"
                  onClick={() =>
                    setActive((active + projects.length - 1) % projects.length)
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next concept"
                  onClick={() => setActive((active + 1) % projects.length)}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="section quotes-section">
          <div className="shell">
            <SectionHeading
              label="KIND WORDS / DEMO"
              title={
                <>
                  Thoughtful work.
                  <br />
                  <em>Thoughtful words.</em>
                </>
              }
              description="Illustrative sample testimonials for this demonstration, not client endorsements."
            />
            <div className="quotes-grid">
              {[
                [
                  "A thoughtful approach that made every detail feel considered.",
                  "SAMPLE TESTIMONIAL / CREATIVE PARTNER",
                ],
                [
                  "A beautiful balance of clarity, craft and a little bit of magic.",
                  "SAMPLE TESTIMONIAL / PRODUCT COLLABORATOR",
                ],
              ].map(([quote, by]) => (
                <blockquote className="quote reveal" key={by}>
                  <span>✳ ✳ ✳ ✳ ✳</span>
                  <p>“{quote}”</p>
                  <footer>{by}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="footer shell">
        <a className="brand" href="#home">
          <span className="brand-icon">✳</span>
          <span>
            THE CREATIVE
            <br />
            <strong>WORKSHOP / 12</strong>
          </span>
        </a>
        <p>DESIGNED WITH CURIOSITY. BUILT WITH INTENTION.</p>
        <a href="#home">BACK TO TOP ↑</a>
        <small>
          © {new Date().getFullYear()} Arnob Mahmud · Portfolio demo
        </small>
      </footer>
    </div>
  );
}
export default App;
