import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  CodeSlash,
  Layers,
  List,
  Stars,
  X,
} from "react-bootstrap-icons";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Contact } from "./components/Contact";
import { MailchimpForm } from "./components/MailchimpForm";

const OrbitScene = lazy(() => import("./components/OrbitScene"));
const work = [
  {
    id: "01",
    name: "NOVA",
    label: "DIGITAL EXPERIENCE",
    text: "A concept for a more considered creative workspace.",
    image: "/media/cosmic-work.jpg",
    tags: "ART DIRECTION / WEB",
  },
  {
    id: "02",
    name: "PULSE",
    label: "PRODUCT CONCEPT",
    text: "A playful interface for ideas that refuse to stand still.",
    image: "/media/cosmic-hero.jpg",
    tags: "PRODUCT / MOTION",
  },
  {
    id: "03",
    name: "ORBIT",
    label: "CREATIVE TECHNOLOGY",
    text: "An experiment in depth, interaction and exploration.",
    image: "/media/cosmic-work.jpg",
    tags: "3D / CREATIVE CODE",
  },
];
const services = [
  {
    icon: Layers,
    title: "Thoughtful interfaces",
    text: "Clear visual systems and intuitive details that make digital spaces feel welcoming.",
  },
  {
    icon: CodeSlash,
    title: "Creative development",
    text: "Responsive experiences built with reusable components and a care for craft.",
  },
  {
    icon: Braces,
    title: "Motion & dimension",
    text: "Purposeful interactions and playful depth that bring an idea to life.",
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
    const update = () =>
      setAllowed(!query.matches && !navigator.connection?.saveData);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);
  return allowed;
}
function HeroArt({ motion }) {
  const area = useRef(null);
  const video = useRef(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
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
    <div ref={area} className="cosmic-art">
      <video
        ref={video}
        poster="/media/cosmic-hero.jpg"
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
      >
        <source src="/media/cosmic-motion.mp4" type="video/mp4" />
      </video>
      <div className="art-shade" />
      {motion && visible && pageVisible && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <OrbitScene />
          </Suspense>
        </SceneBoundary>
      )}
      <div className="art-caption">
        <span>AN EXPERIMENT IN POSSIBILITY</span>
        <span>✳ / 11</span>
      </div>
    </div>
  );
}
function Heading({ label, children, description }) {
  return (
    <div className="section-head reveal">
      <div>
        <p className="eyebrow">
          <span />
          {label}
        </p>
        <h2>{children}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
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
    if (!motion) return;
    let context;
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
      .then(([g, s]) => {
        if (cancelled) return;
        const gsap = g.gsap;
        gsap.registerPlugin(s.ScrollTrigger);
        context = gsap.context(() => {
          gsap.utils
            .toArray(".reveal")
            .forEach((item, index) =>
              gsap.from(item, {
                y: 28,
                opacity: 0.7,
                duration: 0.8,
                delay: (index % 3) * 0.06,
                ease: "power3.out",
                scrollTrigger: { trigger: item, start: "top 90%", once: true },
              }),
            );
          gsap.utils
            .toArray(".parallax")
            .forEach((item) =>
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
    <div className="cosmos" ref={root}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-nav shell">
        <a href="#home" className="brand">
          <span>✳</span> ARNOB <b>/ 11</b>
        </a>
        <button
          type="button"
          className="menu-button"
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="site-navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <List />}
        </button>
        <nav
          id="site-navigation"
          className={menu ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          {[
            ["#projects", "Work"],
            ["#skills", "Expertise"],
            ["#about", "Approach"],
          ].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-button"
            href="#connect"
            onClick={() => setMenu(false)}
          >
            Let’s connect <ArrowUpRight />
          </a>
        </nav>
      </header>
      <main id="main">
        <section id="home" className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span />A CREATIVE DEVELOPER PORTFOLIO
            </p>
            <h1>
              Ideas worth
              <br />
              <em>exploring.</em>
            </h1>
            <p className="hero-lead">
              I’m Arnob. I bring design, code and curiosity together to create
              digital experiences with a little more life.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                Explore the work <ArrowDownRight />
              </a>
              <a className="plain-link" href="#about">
                Discover the approach <ArrowUpRight />
              </a>
            </div>
            <p className="hero-note">
              <picture>
                <img
                  src={
                    motion
                      ? "/media/cosmic-orbit.gif"
                      : "/media/cosmic-hero.jpg"
                  }
                  alt=""
                  width="64"
                  height="40"
                />
              </picture>
              <Stars /> BUILT WITH CURIOSITY <span>✳</span> DESIGNED TO CONNECT
            </p>
          </div>
          <HeroArt motion={motion} />
        </section>
        <div className="reel">
          <div
            className="reel-track"
            aria-hidden="true"
            style={{
              animationPlayState: motion && !paused ? "running" : "paused",
            }}
          >
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                DESIGN WITH INTENTION <b>✳</b> BUILD WITH CURIOSITY <b>✳</b>{" "}
                MAKE IT FEEL ALIVE <b>✳</b>
              </span>
            ))}
          </div>
          {motion && (
            <button className="reel-control" onClick={() => setPaused(!paused)}>
              {paused ? "Resume motion" : "Pause motion"}
            </button>
          )}
        </div>
        <section id="projects" className="section shell">
          <Heading
            label="SELECTED CONCEPTS / 01—03"
            description="Fictional concept studies exploring what happens when thoughtful design meets creative technology."
          >
            Made to be
            <br />
            <em>remembered.</em>
          </Heading>
          <div className="work-grid">
            {work.map((item) => (
              <article key={item.id} className="work-card reveal">
                <div className="work-image">
                  <img
                    className="parallax"
                    src={item.image}
                    alt=""
                    loading="lazy"
                  />
                  <span>CONCEPT STUDY</span>
                  <small>{item.id} / 03</small>
                </div>
                <div className="work-meta">
                  <div>
                    <p className="micro">{item.label}</p>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                  </div>
                  <Stars aria-hidden="true" />
                </div>
                <p className="work-tags">{item.tags}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="section panel">
          <div className="shell">
            <Heading
              label="WHAT I BRING"
              description="From the first sketch to the finishing detail, every choice has a reason."
            >
              A little strategy.
              <br />
              <em>A lot of craft.</em>
            </Heading>
            <div className="skill-grid">
              {services.map(({ icon: Icon, title, text }, i) => (
                <article className="skill-card reveal" key={title}>
                  <div className="skill-top">
                    <Icon />
                    <span>0{i + 1} / 03</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="card-line" />
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="section shell about">
          <div className="about-image reveal">
            <img
              src="/media/cosmic-work.jpg"
              alt="An abstract blue and violet glass sculpture"
              loading="lazy"
            />
            <span>
              CURIOUS BY NATURE
              <br />✳<br />
              CREATIVE BY DESIGN
            </span>
          </div>
          <div className="about-copy reveal">
            <p className="eyebrow">
              <span />A LITTLE ABOUT ME
            </p>
            <h2>
              Making space
              <br />
              <em>for good ideas.</em>
            </h2>
            <p>
              I’m a developer who enjoys turning complex ideas into useful,
              expressive experiences. I care about how things work, how they
              feel, and the people on the other side of the screen.
            </p>
            <p>
              My approach is collaborative, curious and grounded in the small
              details that make a product easier to use.
            </p>
            <a className="plain-link" href="#connect">
              Let’s make something <ArrowUpRight />
            </a>
            <div className="values">
              <span>Curiosity first</span>
              <span>Thoughtful by design</span>
              <span>Always learning</span>
            </div>
          </div>
        </section>
        <section className="section panel">
          <div className="shell">
            <Heading
              label="THE PROCESS"
              description="Good work is a conversation. Here’s how an idea finds its way into the world."
            >
              From spark
              <br />
              <em>to experience.</em>
            </Heading>
            <div className="process-grid">
              {[
                [
                  "01",
                  "Discover",
                  "Understand the people, the context and the problem worth solving.",
                ],
                [
                  "02",
                  "Explore",
                  "Shape a direction through prototypes, feedback and experimentation.",
                ],
                [
                  "03",
                  "Create",
                  "Build with care, refine the details and keep improving.",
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
          <Heading
            label="IN MOTION / CONCEPT REEL"
            description="Explore a few perspectives from the concept collection."
          >
            A different
            <br />
            <em>point of view.</em>
          </Heading>
          <div className="image-reel reveal">
            <img
              src={work[active].image}
              alt={`Abstract artwork for ${work[active].name}, a concept project`}
              loading="lazy"
            />
            <div className="reel-info">
              <span>CONCEPT {work[active].id} / 03</span>
              <h3>{work[active].name}</h3>
              <div className="reel-buttons">
                <button
                  type="button"
                  aria-label="Previous concept"
                  onClick={() =>
                    setActive((active + work.length - 1) % work.length)
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next concept"
                  onClick={() => setActive((active + 1) % work.length)}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="section shell">
          <Heading
            label="KIND WORDS / DEMO"
            description="Illustrative sample testimonials for this portfolio demonstration, not client endorsements."
          >
            Thoughtful work.
            <br />
            <em>Thoughtful words.</em>
          </Heading>
          <div className="quotes">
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
        </section>
        <Contact />
      </main>
      <footer className="site-footer shell">
        <div className="newsletter-wrap">
          <MailchimpForm />
        </div>
        <div className="footer-bottom">
          <a href="#home" className="brand">
            <span>✳</span> ARNOB <b>/ 11</b>
          </a>
          <p>Designed with curiosity. Built with intention.</p>
          <a href="#home">Back to top ↑</a>
          <small>
            © {new Date().getFullYear()} Arnob Mahmud · Portfolio demo
          </small>
        </div>
      </footer>
    </div>
  );
}
export default App;
