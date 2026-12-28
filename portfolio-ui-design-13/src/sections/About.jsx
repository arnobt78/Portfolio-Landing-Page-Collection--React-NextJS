import useReducedMotionPreference from "../hooks/useReducedMotionPreference";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import developer from "../assets/developer-workspace.jpg";

const details = [
  { label: "Experience", value: "5+ years" },
  { label: "Specialty", value: "Full Stack" },
  { label: "Focus", value: "Performance & UX" },
];

export default function About() {
  const reduced = useReducedMotionPreference();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const imageOffset = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const reveal = (index = 0, x = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 22, x },
    whileInView: { opacity: 1, y: 0, x: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.65, delay: reduced ? 0 : index * 0.1, ease: [0.22, 1, 0.36, 1] },
  });
  return (
    <section ref={sectionRef} id="about" aria-label="About me" className="relative overflow-hidden bg-black text-white py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_25%,rgba(0,191,143,0.16),transparent_45%),radial-gradient(ellipse_at_85%_80%,rgba(48,43,99,0.2),transparent_42%)]" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <motion.p {...reveal()} className="mb-5 text-xs font-semibold tracking-[0.24em] uppercase text-teal-300">A little about me / 01</motion.p>
        <div className="grid items-center gap-10 md:grid-cols-[minmax(220px,320px)_1fr] lg:gap-16">
          <motion.div {...reveal(1, -24)} className="about-portrait group relative mx-auto w-full max-w-[320px] overflow-hidden rounded-3xl border border-teal-300/25 bg-teal-950/30 p-2 shadow-[0_0_45px_rgba(28,216,210,0.13)]">
            <motion.div style={{ y: reduced ? 0 : imageOffset }}><img src={developer} alt="Illustration of a developer working at a laptop" loading="lazy" width="900" height="900" className="aspect-square w-full rounded-[1.15rem] object-cover" /></motion.div>
            <div className="pointer-events-none absolute inset-x-5 bottom-5 rounded-xl border border-white/15 bg-black/70 px-4 py-3 backdrop-blur-md"><span className="text-[10px] uppercase tracking-[0.2em] text-teal-300">Curiosity meets craft</span><p className="mt-1 text-sm text-gray-200">Making ideas feel alive.</p></div>
          </motion.div>
          <div className="text-center md:text-left">
            <motion.h2 {...reveal(1, 18)} className="text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#1CD8D2] via-[#00bf8f] to-[#6692e7] sm:text-5xl">John Doe</motion.h2>
            <motion.p {...reveal(2)} className="mt-2 text-lg font-semibold text-white/90 sm:text-xl">Full Stack Developer</motion.p>
            <motion.p {...reveal(3)} className="mt-5 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">I build scalable, modern applications with a focus on clear architecture, thoughtful experiences and performance. From an early idea to the final interaction, I enjoy bringing design and development together.</motion.p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {details.map((item, index) => <motion.div key={item.label} {...reveal(index + 2)} className="polish-card rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-center"><div className="text-sm text-gray-400">{item.label}</div><div className="mt-1 text-base font-semibold text-white">{item.value}</div></motion.div>)}
            </div>
            <motion.div {...reveal(4)} className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start"><a href="#projects" className="rounded-lg bg-white px-5 py-3 font-semibold text-black transition hover:bg-teal-100">View Projects</a><a href="#contact" className="rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-white transition hover:border-teal-300/50 hover:bg-white/15">Get in Touch</a></motion.div>
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-[0.65fr_1.35fr] md:gap-16">
          <motion.div {...reveal()}><p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">The person behind the pixels</p><h3 className="mt-3 text-2xl font-bold sm:text-3xl">About Me</h3></motion.div>
          <div className="space-y-4 text-base leading-relaxed text-gray-300 sm:text-lg"><motion.p {...reveal(1)}>I’m a software developer and creator who enjoys building resilient applications and sharing what I learn along the way.</motion.p><motion.p {...reveal(2)} className="text-gray-400">I love turning ideas into approachable, useful products — and finding the small details that make an experience memorable.</motion.p></div>
        </div>
        <p className="mt-8 text-xs text-gray-500">Portfolio demo · Profile details are illustrative.</p>
      </div>
    </section>
  );
}
