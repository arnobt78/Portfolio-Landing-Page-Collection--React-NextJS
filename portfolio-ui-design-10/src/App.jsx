import { lazy, Suspense, Component, useEffect, useRef, useState } from "react";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiBox,
  FiCode,
  FiLayers,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi";
const Scene = lazy(() => import("./components/StudioScene"));
const projects = [
  {
    n: "01",
    category: "DIGITAL EXPERIENCE",
    title: "Forma",
    description: "A considered digital home for objects made to last.",
    image: "/media/concept-forma.jpg",
    tags: ["Art direction", "Web experience"],
  },
  {
    n: "02",
    category: "PRODUCT CONCEPT",
    title: "Stillpoint",
    description: "A calmer way to make space for the things that matter.",
    image: "/media/concept-stillpoint.jpg",
    tags: ["Product design", "Interaction"],
  },
  {
    n: "03",
    category: "CREATIVE TECHNOLOGY",
    title: "Orbit",
    description: "A dimensional playground for ideas in motion.",
    image: "/media/studio-poster.jpg",
    tags: ["Creative coding", "Motion"],
  },
];
const services = [
  {
    icon: FiLayers,
    title: "Thoughtful design",
    text: "Clear visual systems and intuitive interfaces, shaped around the people using them.",
  },
  {
    icon: FiCode,
    title: "Creative development",
    text: "Responsive, maintainable experiences built with care for the details.",
  },
  {
    icon: FiBox,
    title: "Motion & dimension",
    text: "Purposeful interaction and immersive moments that make ideas feel tangible.",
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
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      setAllowed(!query.matches && !navigator.connection?.saveData);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return allowed;
}
function HeroVisual({ motion }) {
  const area = useRef(null);
  const video = useRef(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    const node = area.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const sync = () => {
      if (motion && visible && !document.hidden) element.play().catch(() => {});
      else element.pause();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      element.pause();
    };
  }, [motion, visible]);
  return (
    <div
      ref={area}
      className="hero-art"
      aria-label="Abstract emerald glass artwork"
    >
      <video
        ref={video}
        className="hero-video"
        poster="/media/studio-poster.jpg"
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
      >
        <source src="/media/studio-motion.mp4" type="video/mp4" />
      </video>
      <div className="hero-art-shade" />
      {motion && visible && pageVisible && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </SceneBoundary>
      )}
      <div className="art-label">
        <span>AN EXPERIMENT IN FORM</span>
        <span>✳ 01 / 01</span>
      </div>
    </div>
  );
}
function SavedMotionSection({ motion }) {
  const container = useRef(null);
  const video = useRef(null);
  useEffect(() => {
    const node = container.current;
    const element = video.current;
    if (!node || !element || !("IntersectionObserver" in window)) return;
    let visible = false;
    const sync = () => {
      if (motion && visible && !document.hidden) element.play().catch(() => {});
      else if (!element.paused) element.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: "100px" },
    );
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      if (!element.paused) element.pause();
    };
  }, [motion]);
  return (
    <section
      ref={container}
      className="saved-motion wrap"
      aria-labelledby="saved-motion-title"
    >
      <video
        ref={video}
        poster="/media/hero-poster.jpg"
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
      >
        <source src="/media/hero.mp4" type="video/mp4" />
      </video>
      <div className="saved-motion-content">
        <p className="eyebrow">
          <span />
          THE SPACE BETWEEN IDEAS
        </p>
        <h2 id="saved-motion-title">
          Made to move.
          <br />
          <em>Made to matter.</em>
        </h2>
        <p>Thoughtful motion gives every detail a little more life.</p>
        <a className="text-link" href="#contact">
          Let’s create together <FiArrowUpRight />
        </a>
      </div>
    </section>
  );
}
function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading reveal">
      <div>
        <p className="eyebrow">
          <span />
          {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {text && <p className="section-intro">{text}</p>}
    </div>
  );
}
function App() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const motion = useMotionAllowed();
  useEffect(() => {
    if (!motion) return;
    let context;
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([g, s]) => {
        if (cancelled) return;
        const gsap = g.gsap;
        gsap.registerPlugin(s.ScrollTrigger);
        context = gsap.context(() => {
          gsap.utils.toArray(".reveal").forEach((item) =>
            gsap.from(item, {
              y: 24,
              opacity: 0.7,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: item, start: "top 90%", once: true },
            }),
          );
          gsap.utils.toArray(".parallax-image").forEach((item) =>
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
  }, [motion]);
  return (
    <div ref={root} className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="header wrap">
        <a className="brand" href="#home" aria-label="Studio 10 home">
          <span className="brand-mark">✳</span>
          <span>
            STUDIO<span className="brand-muted"> / 10</span>
          </span>
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <nav
          id="main-nav"
          className={menuOpen ? "navigation open" : "navigation"}
          aria-label="Main navigation"
        >
          {[
            ["#projects", "Work"],
            ["#skills", "Expertise"],
            ["#about", "About"],
          ].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-contact"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Let’s talk <FiArrowUpRight />
          </a>
        </nav>
      </header>
      <main id="main">
        <section id="home" className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span />
              INDEPENDENT CREATIVE PORTFOLIO
            </p>
            <h1>
              Ideas with
              <br />
              <em>impact.</em>
            </h1>
            <p className="hero-description">
              Design-minded development for digital experiences that feel as
              good as they work.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore the work <FiArrowDownRight />
              </a>
              <a className="text-link" href="#about">
                Meet the approach <FiArrowUpRight />
              </a>
            </div>
            <div className="hero-note">
              <picture className="hero-gif">
                <source
                  media="(prefers-reduced-motion: reduce)"
                  srcSet="/media/studio-poster.jpg"
                />
                <img
                  src="/media/studio-orbit.gif"
                  alt=""
                  width="64"
                  height="40"
                />
              </picture>
              <p>
                MADE WITH INTENTION
                <br />
                <strong>Built to be experienced.</strong>
              </p>
            </div>
          </div>
          <HeroVisual motion={motion} />
        </section>
        <div className="marquee">
          <div
            className="marquee-inner"
            aria-hidden="true"
            style={{
              animationPlayState:
                motion && !tickerPaused ? "running" : "paused",
            }}
          >
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                DESIGN WITH PURPOSE <b>✳</b> BUILD WITH CURIOSITY <b>✳</b>{" "}
                MAKE IT FEEL ALIVE <b>✳</b>{" "}
              </span>
            ))}
          </div>
          {motion && (
            <button
              className="marquee-control"
              onClick={() => setTickerPaused(!tickerPaused)}
            >
              {tickerPaused ? "Resume motion" : "Pause motion"}
            </button>
          )}
        </div>
        <section id="projects" className="section wrap">
          <SectionHeading
            eyebrow="SELECTED CONCEPTS / 01—03"
            title={
              <>
                Work that
                <br />
                <em>moves people.</em>
              </>
            }
            text="Fictional concept studies exploring the intersection of thoughtful design and creative technology."
          />
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project reveal" key={project.n}>
                <div className="project-image">
                  <img
                    className="parallax-image"
                    src={project.image}
                    alt=""
                    loading="lazy"
                  />
                  <span className="project-badge">CONCEPT STUDY</span>
                  <span className="project-number">{project.n} / 03</span>
                </div>
                <div className="project-meta">
                  <div>
                    <p className="micro">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="project-symbol" aria-hidden="true">
                    ✳
                  </span>
                </div>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="section section-alt">
          <div className="wrap">
            <SectionHeading
              eyebrow="WHAT I BRING"
              title={
                <>
                  A little strategy.
                  <br />
                  <em>A lot of craft.</em>
                </>
              }
              text="From the first sketch to the final interaction, every detail has a purpose."
            />
            <div className="services-grid">
              {services.map(({ icon: Icon, title, text }, i) => (
                <article className="service reveal" key={title}>
                  <div className="service-top">
                    <Icon aria-hidden="true" />
                    <span>0{i + 1} / 03</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="service-line" />
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="section wrap about-grid">
          <div className="about-visual reveal">
            <img
              src="/media/concept-stillpoint.jpg"
              alt="Abstract jade glass sculpture"
              loading="lazy"
            />
            <div className="about-stamp">
              CURIOUS BY NATURE
              <br />✳<br />
              CREATIVE BY DESIGN
            </div>
          </div>
          <div className="about-copy reveal">
            <p className="eyebrow">
              <span />
              THE PERSON BEHIND THE PIXELS
            </p>
            <h2>
              Making the
              <br />
              <em>complex feel simple.</em>
            </h2>
            <p>
              I’m Arnob, a developer who enjoys turning ideas into thoughtful,
              responsive digital experiences.
            </p>
            <p>
              I believe the best interfaces balance clarity and character:
              useful at their core, memorable in the details, and welcoming to
              the people who use them.
            </p>
            <a className="text-link" href="#contact">
              Start a conversation <FiArrowUpRight />
            </a>
            <div className="about-values">
              <span>Curiosity first</span>
              <span>Details matter</span>
              <span>Always evolving</span>
            </div>
          </div>
        </section>
        <SavedMotionSection motion={motion} />
        <section className="section process">
          <div className="wrap">
            <SectionHeading
              eyebrow="THE APPROACH"
              title={
                <>
                  Good work is
                  <br />
                  <em>a conversation.</em>
                </>
              }
              text="A simple process, with room for exploration at every step."
            />
            <div className="process-grid">
              {[
                [
                  "01",
                  "Discover",
                  "Understand the context, the people and the problem worth solving.",
                ],
                [
                  "02",
                  "Explore",
                  "Shape a direction through ideas, prototypes and honest feedback.",
                ],
                [
                  "03",
                  "Build",
                  "Bring the experience to life with care, clarity and iteration.",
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
        <section className="section wrap">
          <SectionHeading
            eyebrow="KIND WORDS / DEMO"
            title={
              <>
                Thoughtful work.
                <br />
                <em>Thoughtful words.</em>
              </>
            }
            text="Illustrative sample testimonials for this portfolio demonstration, not client endorsements."
          />
          <div className="quotes-grid">
            {[
              [
                "“A thoughtful approach that made every detail feel considered.”",
                "SAMPLE TESTIMONIAL / CREATIVE PARTNER",
              ],
              [
                "“A beautiful balance of clarity, craft and a little bit of magic.”",
                "SAMPLE TESTIMONIAL / PRODUCT COLLABORATOR",
              ],
            ].map(([quote, by]) => (
              <blockquote className="quote reveal" key={by}>
                <span>✳ ✳ ✳ ✳ ✳</span>
                <p>{quote}</p>
                <footer>{by}</footer>
              </blockquote>
            ))}
          </div>
        </section>
        <section id="contact" className="contact wrap reveal">
          <p className="eyebrow">
            <span />
            HAVE AN IDEA?
          </p>
          <h2>
            Let’s make
            <br />
            <em>something matter.</em>
          </h2>
          <p>
            Have a project, a question, or an interesting idea? I’d love to hear
            about it.
          </p>
          <a className="button primary" href="mailto:contact@arnobmahmud.com">
            Start a conversation <FiMail />
          </a>
          <span className="contact-star" aria-hidden="true">
            ✳
          </span>
        </section>
      </main>
      <footer className="footer wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">✳</span>
          <span>
            STUDIO<span className="brand-muted"> / 10</span>
          </span>
        </a>
        <p>Designed with curiosity. Built with intention.</p>
        <a href="#home">Back to top ↑</a>
        <small>
          © {new Date().getFullYear()} Arnob Mahmud · Portfolio demo
        </small>
      </footer>
    </div>
  );
}
export default App;
