import Image from 'next/image';
import { LuArrowDownRight, LuArrowUpRight, LuBoxes, LuCompass, LuGithub, LuLayers3, LuMail, LuMousePointer2, LuPalette, LuSparkles } from 'react-icons/lu';
import MotionEffects from '@/components/Showcase/MotionEffects';
import SceneGate from '@/components/Showcase/SceneGate';
import Ticker from '@/components/Showcase/Ticker';

const projects = [
  { number: '01', name: 'Orbit Workspace', category: 'Product design / Dashboard', image: '/images/showcase-workspace.jpg', description: 'A calmer space for teams to bring ideas, tasks and progress into focus.', tags: ['Product UI', 'React', 'Design systems'] },
  { number: '02', name: 'Form & Matter', category: 'Commerce / Digital storefront', image: '/images/showcase-commerce.jpg', description: 'An editorial storefront concept built around thoughtful objects and effortless discovery.', tags: ['E-commerce', 'Responsive', 'Interaction'] },
  { number: '03', name: 'Common Ground', category: 'Community / Collaboration', image: '/images/showcase-community.jpg', description: 'A connected space that makes collaboration feel more human and inviting.', tags: ['Community', 'Web app', 'UX'] },
  { number: '04', name: 'Signal Studio', category: 'Analytics / Data experience', image: '/images/showcase-analytics.jpg', description: 'A visual approach to turning complex information into a clearer story.', tags: ['Data', 'Dashboard', 'Visual design'] },
];
const skills = [
  { Icon: LuLayers3, number: '01', title: 'Interface engineering', text: 'Responsive, component-led experiences built to feel clear and consistent.' },
  { Icon: LuPalette, number: '02', title: 'Visual storytelling', text: 'Thoughtful typography, art direction and visual details that give ideas character.' },
  { Icon: LuBoxes, number: '03', title: 'Interactive experiences', text: 'Purposeful motion and dimensional details that invite people to explore.' },
  { Icon: LuCompass, number: '04', title: 'Product thinking', text: 'From early concepts to polished interfaces, with people and usability in mind.' },
];
const process = [
  { number: '01', title: 'Discover', text: 'Understand the idea, the audience and the problem worth solving.' },
  { number: '02', title: 'Shape', text: 'Turn direction into a clear visual language and an intuitive structure.' },
  { number: '03', title: 'Build', text: 'Bring the details together in a responsive, interactive experience.' },
  { number: '04', title: 'Refine', text: 'Test, listen and polish the moments that make the whole feel right.' },
];

export default function Page() {
  return <>
    <MotionEffects />
    <header className="site-header shell" data-reveal>
      <a className="brand" href="#home" aria-label="Portfolio home"><span className="brand-mark"><LuSparkles /></span><span>PORTFOLIO <i> / 09</i></span></a>
      <nav className="main-nav" aria-label="Main navigation"><a href="#projects">Work</a><a href="#tech">Expertise</a><a href="#about">Approach</a></nav>
      <a className="header-contact" href="#contact">Let&apos;s talk <LuArrowUpRight /></a>
    </header>
    <main id="home">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow" data-reveal><span className="status-dot" /> A DIGITAL CREATIVE SHOWCASE <span className="eyebrow-line" /> 2026</p>
          <h1 id="hero-title" data-reveal data-delay="1">Ideas made <span>tangible.</span></h1>
          <p className="hero-description" data-reveal data-delay="2">Crafting thoughtful digital experiences where design, motion and technology come together.</p>
          <div className="hero-actions" data-reveal data-delay="3"><a className="button button-primary" href="#projects">Explore the work <LuArrowDownRight /></a><a className="text-link" href="#about">A little about this space <LuArrowUpRight /></a></div>
          <div className="hero-note" data-reveal><span className="note-number">✳</span><p>BUILT WITH CURIOSITY<br /><strong>Designed to be explored.</strong></p></div>
        </div>
        <div className="hero-visual" data-reveal data-delay="2">
          <div className="hero-image" data-parallax><Image src="/images/showcase-hero.jpg" alt="" fill priority sizes="(max-width: 800px) 100vw, 55vw" /></div>
          <SceneGate />
          <span className="visual-corner visual-corner-top">FORM / FUNCTION</span><span className="visual-corner visual-corner-bottom"><LuMousePointer2 /> MOVE TO EXPLORE</span>
          <div className="visual-index">01 <span>/</span> 04</div>
        </div>
      </section>
      <Ticker />
      <section id="projects" className="section shell work-section">
        <div className="section-heading"><div><p className="eyebrow" data-reveal><span className="eyebrow-index">01 /</span> SELECTED EXPLORATIONS</p><h2 data-reveal data-delay="1">A few ideas,<br /><span>beautifully built.</span></h2></div><p className="section-intro" data-reveal data-delay="2">A collection of concept studies exploring how thoughtful design and technology can create more engaging digital spaces.</p></div>
        <p className="demo-notice" data-reveal><LuSparkles /> Concept projects shown for demonstration. Visuals and descriptions are illustrative.</p>
        <div className="projects-grid">{projects.map((project, index) => <article className="project-card" key={project.number} data-reveal data-delay={index % 2}>
          <div className="project-image"><Image src={project.image} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" /><span className="project-index">{project.number} / 04</span><span className="project-arrow" aria-hidden="true"><LuSparkles /></span></div>
          <div className="project-meta"><span>{project.category}</span><span>CONCEPT STUDY</span></div><h3>{project.name}</h3><p>{project.description}</p><ul className="tag-list" aria-label={`${project.name} focus areas`}>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </article>)}</div>
      </section>
      <section id="tech" className="section expertise-section"><div className="shell"><div className="section-heading"><div><p className="eyebrow" data-reveal><span className="eyebrow-index">02 /</span> WHAT GOES INTO IT</p><h2 data-reveal data-delay="1">The details<br /><span>make the difference.</span></h2></div><p className="section-intro" data-reveal data-delay="2">A blend of design sensibility and development craft, from the first sketch to the final interaction.</p></div>
        <div className="skills-grid">{skills.map(({ Icon, number, title, text }, index) => <article className="skill-card" key={number} data-reveal data-delay={index}><div className="skill-top"><span className="skill-icon"><Icon /></span><span>{number} / 04</span></div><h3>{title}</h3><p>{text}</p><span className="skill-line" /></article>)}</div>
      </div></section>
      <section id="about" className="section shell approach-section"><div className="approach-copy"><p className="eyebrow" data-reveal><span className="eyebrow-index">03 /</span> THE APPROACH</p><h2 data-reveal data-delay="1">Good work starts<br /><span>with good questions.</span></h2><p className="section-intro" data-reveal data-delay="2">Great experiences are more than a collection of screens. They connect a clear idea with a feeling people remember.</p><a className="text-link" href="#contact" data-reveal data-delay="3">Start a conversation <LuArrowUpRight /></a></div><div className="process-list">{process.map((item, index) => <article className="process-item" key={item.number} data-reveal data-delay={index}><span className="process-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><LuArrowUpRight aria-hidden="true" /></article>)}</div></section>
      <section className="section shell perspective-section"><div className="perspective-card" data-reveal><div className="perspective-glow" data-parallax /><p className="eyebrow"><span className="eyebrow-index">04 /</span> A LITTLE PERSPECTIVE</p><h2>Made for people.<br /><span>Built to inspire.</span></h2><p>From the smallest interaction to the big picture, every detail is an opportunity to make the experience better.</p><span className="perspective-star" aria-hidden="true">✳</span></div></section>
      <section id="contact" className="section shell contact-section"><div><p className="eyebrow" data-reveal><span className="eyebrow-index">05 /</span> HAVE AN IDEA?</p><h2 data-reveal data-delay="1">Let&apos;s make<br /><span>something matter.</span></h2></div><div className="contact-copy" data-reveal data-delay="2"><p>Have a project in mind or just want to say hello? Start a conversation.</p><a className="contact-email" href="mailto:contact@arnobmahmud.com"><LuMail /> contact@arnobmahmud.com <LuArrowUpRight /></a></div></section>
    </main>
    <footer className="footer shell" data-reveal><a className="brand" href="#home"><span className="brand-mark"><LuSparkles /></span><span>PORTFOLIO <i> / 09</i></span></a><p>A demo showcase. Crafted with curiosity.</p><a href="https://github.com/arnobt78" target="_blank" rel="noreferrer" aria-label="GitHub profile"><LuGithub /> <LuArrowUpRight /></a><a className="back-top" href="#home">Back to top ↑</a></footer>
  </>;
}
