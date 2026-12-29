import Image from "next/image";
import {
  LuArrowDownRight,
  LuArrowUpRight,
  LuAsterisk,
  LuCode,
  LuLayers,
  LuPenTool,
  LuSparkles,
} from "react-icons/lu";
import MotionEffects from "@/components/Showcase/MotionEffects";
import SceneGate from "@/components/Showcase/SceneGate";
import Ticker from "@/components/Showcase/Ticker";
import EditorialVideo from "@/components/Showcase/EditorialVideo";

const projects = [
  {
    number: "01",
    name: "Good Things Club",
    category: "COMMUNITY / WEB DESIGN",
    description: "A cheerful concept for bringing curious people together.",
    image: "/images/editorial-collage.jpg",
    color: "blue",
  },
  {
    number: "02",
    name: "The Everyday Edit",
    category: "EDITORIAL / DIGITAL",
    description:
      "An independent publication concept for finding delight in the everyday.",
    image: "/images/editorial-paper.jpg",
    color: "pink",
  },
  {
    number: "03",
    name: "Little Big Ideas",
    category: "PRODUCT / INTERACTION",
    description: "A playful space to collect, shape and share bright ideas.",
    image: "/images/editorial-collage.jpg",
    color: "yellow",
  },
];
const skills = [
  {
    icon: LuPenTool,
    title: "A good eye",
    text: "Visual storytelling, thoughtful typography and a little unexpected character.",
  },
  {
    icon: LuCode,
    title: "A careful build",
    text: "Responsive, reusable interfaces made to work beautifully across screens.",
  },
  {
    icon: LuLayers,
    title: "A human touch",
    text: "Accessible interactions designed around the people on the other side.",
  },
];
export default function Page() {
  return (
    <>
      <MotionEffects />
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <header className="masthead wrap">
        <a className="wordmark" href="#home">
          ARNOB<span>’S</span>
          <small>CREATIVE INDEX / 08</small>
        </a>
        <nav aria-label="Main navigation">
          <a href="#projects">The work</a>
          <a href="#tech">The toolkit</a>
          <a href="#about">The story</a>
        </nav>
        <a className="header-link" href="#contact">
          Say hello <LuArrowUpRight />
        </a>
      </header>
      <main id="home">
        <section className="hero wrap">
          <div className="hero-kicker">
            <span>AN INDEPENDENT PORTFOLIO</span>
            <span>ISSUE NO. 08 — ALWAYS IN PROGRESS</span>
          </div>
          <div className="hero-title">
            <span>Well,</span>
            <h1>
              hello
              <br />
              <em>there.</em>
            </h1>
            <div className="hero-stamp">
              GOOD IDEAS
              <br />
              START HERE <LuAsterisk />
            </div>
          </div>
          <div className="hero-bottom">
            <p>
              I’m Arnob, a developer making thoughtful digital things for
              curious people.
            </p>
            <a href="#projects">
              TURN THE PAGE <LuArrowDownRight />
            </a>
            <span>↓ SCROLL TO EXPLORE</span>
          </div>
          <div className="hero-collage">
            <Image
              src="/images/editorial-collage.jpg"
              alt="A colorful paper collage of abstract shapes"
              fill
              priority
              sizes="100vw"
            />
            <span>CREATIVITY IS A PRACTICE, NOT A DESTINATION.</span>
          </div>
        </section>
        <Ticker />
        <section id="projects" className="section wrap">
          <div className="section-intro" data-reveal>
            <p className="label">01 / THE GOOD STUFF</p>
            <h2>
              Selected work<span className="period">.</span>
            </h2>
            <p>
              A little collection of big ideas. Every project below is an
              illustrative concept, made to explore what digital experiences can
              be.
            </p>
          </div>
          <div className="work-list">
            {projects.map((project, index) => (
              <article
                key={project.number}
                className={`work-item ${project.color}`}
                data-reveal
                data-delay={index}
              >
                <div className="work-art">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(max-width: 800px) 100vw, 55vw"
                  />
                  <span className="work-num">{project.number} / 03</span>
                  <span className="work-badge">
                    CONCEPT
                    <br />
                    STUDY ✳
                  </span>
                </div>
                <div className="work-copy">
                  <p className="label">{project.category}</p>
                  <h3>
                    {project.name}
                    <span> ↗</span>
                  </h3>
                  <p>{project.description}</p>
                  <span className="detail">
                    A STUDY IN THINKING DIFFERENTLY
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="tech" className="toolkit">
          <div className="wrap toolkit-inner">
            <div data-reveal>
              <p className="label">02 / WHAT I BRING</p>
              <h2>
                Good ideas.
                <br />
                <em>Better details.</em>
              </h2>
              <p>
                From a rough sketch to the very last pixel, I like making the
                complicated feel simple.
              </p>
            </div>
            <div className="skills">
              {skills.map(({ icon: Icon, title, text }, index) => (
                <article key={title} data-reveal data-delay={index}>
                  <Icon />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <span>0{index + 1}</span>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="section wrap about">
          <div className="about-label" data-reveal>
            <p className="label">03 / THE STORY SO FAR</p>
            <span>✳</span>
            <small>
              MADE WITH
              <br />
              CURIOSITY
            </small>
          </div>
          <div className="about-copy" data-reveal>
            <h2>
              Thoughtful by nature.
              <br />
              <em>Playful by design.</em>
            </h2>
            <p>
              Hi, I’m Arnob. I enjoy turning ideas into interfaces that are
              useful, inviting and full of personality. I believe good work
              starts with curiosity and gets better when we make room to
              experiment.
            </p>
            <a href="#contact">
              A LITTLE MORE CONVERSATION <LuArrowUpRight />
            </a>
          </div>
        </section>
        <section className="moving-story wrap">
          <EditorialVideo />
          <div className="moving-copy">
            <p className="label">A SMALL REMINDER</p>
            <h2>
              Make room
              <br />
              <em>for wonder.</em>
            </h2>
            <p>A little motion, a little imagination, and a lot of care.</p>
          </div>
          <div className="scene-stamp">
            <SceneGate />
          </div>
        </section>
        <section className="section wrap process">
          <p className="label" data-reveal>
            04 / HOW IT COMES TOGETHER
          </p>
          <h2 data-reveal>
            A work in <em>progress.</em>
          </h2>
          <div className="process-grid">
            {[
              [
                "01",
                "Get curious",
                "Start with a good question and listen closely.",
              ],
              [
                "02",
                "Make a mess",
                "Explore ideas, sketch freely and test the interesting ones.",
              ],
              [
                "03",
                "Make it real",
                "Build with care, polish the details and keep learning.",
              ],
            ].map(([n, title, text], index) => (
              <article key={n} data-reveal data-delay={index}>
                <span>{n}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="quote-section">
          <div className="wrap">
            <p className="label">KIND WORDS / DEMO</p>
            <blockquote>
              “The details made the whole experience feel wonderfully human.”
            </blockquote>
            <p>ILLUSTRATIVE SAMPLE TESTIMONIAL — NOT A CLIENT ENDORSEMENT</p>
            <LuSparkles />
          </div>
        </section>
        <section id="contact" className="contact wrap">
          <p className="label">05 / YOUR TURN</p>
          <h2>
            Have an idea?
            <br />
            <em>Let’s talk.</em>
          </h2>
          <p>Tell me what you’re dreaming up. I’d love to hear about it.</p>
          <a href="mailto:contact@arnobmahmud.com">
            CONTACT@ARNOBMAHMUD.COM <LuArrowUpRight />
          </a>
        </section>
      </main>
      <footer className="footer wrap">
        <a className="wordmark" href="#home">
          ARNOB<span>’S</span>
          <small>CREATIVE INDEX / 08</small>
        </a>
        <p>A PORTFOLIO DEMO MADE WITH CURIOSITY.</p>
        <a href="https://github.com/arnobt78" target="_blank" rel="noreferrer">
          GITHUB ↗
        </a>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}
