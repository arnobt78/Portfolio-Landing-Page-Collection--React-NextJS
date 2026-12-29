import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Box,
  Braces,
  CodeSlash,
  Folder2Open,
  Heart,
  House,
  LightningCharge,
  Palette,
  Stars,
} from "react-bootstrap-icons";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Contact } from "./components/Contact";
import { MailchimpForm } from "./components/MailchimpForm";
const DesktopScene = lazy(() => import("./components/OrbitScene"));
const projects = [
  {
    id: "01",
    name: "NOVA",
    label: "DIGITAL EXPERIENCE",
    text: "A concept for a more considered creative workspace.",
    image: "/media/desktop-studio.jpg",
    tags: "ART DIRECTION / WEB",
  },
  {
    id: "02",
    name: "PULSE",
    label: "PRODUCT CONCEPT",
    text: "A playful interface for ideas that refuse to stand still.",
    image: "/media/desktop-friend.jpg",
    tags: "PRODUCT / MOTION",
  },
  {
    id: "03",
    name: "ORBIT",
    label: "CREATIVE TECHNOLOGY",
    text: "An experiment in depth, interaction and exploration.",
    image: "/media/desktop-studio.jpg",
    tags: "3D / CREATIVE CODE",
  },
];
const tools = [
  {
    icon: Palette,
    title: "Interface design",
    text: "Friendly visual systems and thoughtful details.",
  },
  {
    icon: CodeSlash,
    title: "Creative code",
    text: "Responsive experiences built with reusable components.",
  },
  {
    icon: Braces,
    title: "Motion & play",
    text: "Interactions with a little personality and purpose.",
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
function DesktopArt({ motion }) {
  const node = useRef(null);
  const video = useRef(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  useEffect(() => {
    if (!node.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(node.current);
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
    <div ref={node} className="desktop-art">
      <video
        ref={video}
        poster="/media/desktop-friend.jpg"
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
      >
        <source src="/media/desktop-motion.mp4" type="video/mp4" />
      </video>
      {motion && visible && pageVisible && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <DesktopScene />
          </Suspense>
        </SceneBoundary>
      )}
      <span className="art-caption">YOUR CREATIVE COMPANION ✳</span>
    </div>
  );
}
function WindowTitle({ title, icon: Icon }) {
  return (
    <div className="window-title">
      <span>
        <Icon /> {title}
      </span>
      <span className="window-controls" aria-hidden="true">
        — □ ×
      </span>
    </div>
  );
}
function App() {
  const root = useRef(null);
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
                y: 25,
                rotation: index % 2 ? 0.5 : -0.5,
                opacity: 0.7,
                duration: 0.8,
                delay: (index % 3) * 0.06,
                ease: "power3.out",
                scrollTrigger: { trigger: item, start: "top 90%", once: true },
              }),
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
    <div ref={root} className="desktop">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="taskbar">
        <a className="start-button" href="#home">
          <span>✳</span> ARNOB.EXE
        </a>
        <nav aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#connect">Contact ↗</a>
        </nav>
        <span className="taskbar-status">✦ AVAILABLE FOR IDEAS</span>
      </header>
      <main id="main">
        <section id="home" className="desktop-home shell">
          <div className="desktop-icons" aria-hidden="true">
            <span>
              <House /> HOME
            </span>
            <span>
              <Folder2Open /> PROJECTS
            </span>
            <span>
              <Heart /> IDEAS
            </span>
          </div>
          <div className="welcome-window window">
            <WindowTitle title="welcome.exe" icon={Stars} />
            <div className="welcome-inner">
              <div className="welcome-copy">
                <p className="chip">✳ HELLO, INTERNET!</p>
                <h1>
                  Good ideas
                  <br />
                  <em>start here.</em>
                </h1>
                <p>
                  I’m Arnob, a developer making thoughtful digital experiences
                  with curiosity, color and a little bit of play.
                </p>
                <div className="hero-actions">
                  <a className="button button-dark" href="#projects">
                    OPEN MY WORK <ArrowDownRight />
                  </a>
                  <a className="button button-light" href="#about">
                    ABOUT ME ↗
                  </a>
                </div>
                <span className="tiny-status">
                  <img
                    src={
                      motion && !paused
                        ? "/media/desktop-sticker.gif"
                        : "/media/desktop-friend.jpg"
                    }
                    alt=""
                    width="52"
                    height="32"
                  />{" "}
                  ● READY TO CREATE SOMETHING GOOD
                </span>
              </div>
              <DesktopArt motion={motion && !paused} />
            </div>
            <div className="window-status">
              <span>WELCOME TO MY CREATIVE DESKTOP</span>
              <span>✦ ALWAYS A WORK IN PROGRESS</span>
            </div>
          </div>
          <div className="floating-note">
            IDEAS
            <br />
            IN
            <br />
            <em>PROGRESS!</em>
            <span>✳</span>
          </div>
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
                MAKE SOMETHING GOOD <b>✳</b> STAY CURIOUS <b>✳</b> PLAY WITH
                PURPOSE <b>✳</b>
              </span>
            ))}
          </div>
          {motion && (
            <button className="reel-control" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
              {paused ? "Resume motion" : "Pause motion"}
            </button>
          )}
        </div>
        <section id="projects" className="section shell">
          <div className="section-heading reveal">
            <div>
              <p className="section-label">01 / THE PROJECT FOLDER</p>
              <h2>
                Selected <em>files.</em>
              </h2>
            </div>
            <p>
              Fictional concept studies exploring what happens when thoughtful
              design meets creative technology.
            </p>
          </div>
          <div className="project-folders">
            {projects.map((item, index) => (
              <article
                key={item.id}
                className={`project-folder folder-${index} reveal`}
              >
                <div className="folder-tab">
                  <Folder2Open /> {item.id} / CONCEPT STUDY <span>↗</span>
                </div>
                <div className="folder-image">
                  <img src={item.image} alt="" loading="lazy" />
                </div>
                <div className="folder-copy">
                  <p>{item.label}</p>
                  <h3>{item.name}</h3>
                  <span>{item.text}</span>
                  <small>{item.tags}</small>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="section tools-section">
          <div className="shell">
            <div className="section-heading reveal">
              <div>
                <p className="section-label">02 / TOOLBOX.EXE</p>
                <h2>
                  What’s in <em>my toolkit?</em>
                </h2>
              </div>
              <p>
                A little strategy, a lot of care, and plenty of room to
                experiment.
              </p>
            </div>
            <div className="tool-grid">
              {tools.map(({ icon: Icon, title, text }, i) => (
                <article className={`tool-window tool-${i} reveal`} key={title}>
                  <WindowTitle title={`tool-0${i + 1}.app`} icon={Icon} />
                  <div>
                    <Icon className="tool-icon" />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="section shell about-grid">
          <div className="about-window window reveal">
            <WindowTitle title="about-me.txt" icon={Heart} />
            <div className="about-body">
              <p className="section-label">03 / THE HUMAN BEHIND THE PIXELS</p>
              <h2>
                Curiosity is
                <br />
                <em>my favorite tool.</em>
              </h2>
              <p>
                I’m a developer who enjoys turning complex ideas into useful,
                expressive experiences. I care about how things work, how they
                feel, and the people on the other side of the screen.
              </p>
              <a className="button button-dark" href="#connect">
                SAY HELLO <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="sticker-board reveal">
            <span>
              ALWAYS
              <br />
              LEARNING ✳
            </span>
            <span>
              MADE
              <br />
              WITH CARE ♥
            </span>
            <span>
              LET’S
              <br />
              MAKE IT FUN!
            </span>
          </div>
        </section>
        <section className="section process-section">
          <div className="shell">
            <div className="section-heading reveal">
              <div>
                <p className="section-label">04 / THE PROCESS</p>
                <h2>
                  From idea <em>to icon.</em>
                </h2>
              </div>
              <p>
                Good work is a conversation, with room for exploration at every
                step.
              </p>
            </div>
            <div className="steps">
              {[
                [
                  "01",
                  "Discover",
                  "Ask good questions and understand the people and problem.",
                ],
                [
                  "02",
                  "Play",
                  "Sketch, prototype and explore the interesting possibilities.",
                ],
                [
                  "03",
                  "Build",
                  "Bring it to life with care, clarity and iteration.",
                ],
              ].map(([n, title, text]) => (
                <article className="step reveal" key={n}>
                  <span>{n}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section shell">
          <div className="section-heading reveal">
            <div>
              <p className="section-label">05 / CONCEPT VIEWER</p>
              <h2>
                A different <em>view.</em>
              </h2>
            </div>
            <p>Use the arrows to explore the concept collection.</p>
          </div>
          <div className="viewer window reveal">
            <WindowTitle title="concept-viewer.app" icon={Box} />
            <div className="viewer-body">
              <img
                src={projects[active].image}
                alt={`Abstract artwork for ${projects[active].name}, a concept project`}
                loading="lazy"
              />
              <div>
                <p className="section-label">
                  CONCEPT {projects[active].id} / 03
                </p>
                <h3>{projects[active].name}</h3>
                <p>{projects[active].text}</p>
                <div className="viewer-buttons">
                  <button
                    type="button"
                    aria-label="Previous concept"
                    onClick={() =>
                      setActive(
                        (active + projects.length - 1) % projects.length,
                      )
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
          </div>
        </section>
        <section className="section testimonials">
          <div className="shell">
            <div className="section-heading reveal">
              <div>
                <p className="section-label">KIND WORDS / DEMO</p>
                <h2>
                  Little notes.
                  <br />
                  <em>Big smiles.</em>
                </h2>
              </div>
              <p>
                Illustrative sample testimonials for this portfolio
                demonstration, not client endorsements.
              </p>
            </div>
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
          </div>
        </section>
        <Contact />
      </main>
      <footer className="site-footer shell">
        <div className="newsletter-wrap window">
          <WindowTitle title="newsletter.exe" icon={LightningCharge} />
          <div className="newsletter-inner">
            <MailchimpForm />
          </div>
        </div>
        <div className="footer-bottom">
          <a href="#home" className="start-button">
            ✳ ARNOB.EXE
          </a>
          <p>MADE WITH CURIOSITY & A LITTLE BIT OF PLAY.</p>
          <a href="#home">BACK TO TOP ↑</a>
          <small>
            © {new Date().getFullYear()} Arnob Mahmud · Portfolio demo
          </small>
        </div>
      </footer>
    </div>
  );
}
export default App;
