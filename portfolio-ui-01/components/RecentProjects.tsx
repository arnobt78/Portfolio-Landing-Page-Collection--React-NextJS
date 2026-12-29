"use client";

import { FaLocationArrow } from "react-icons/fa6";
import Image from "next/image";

import { projects } from "@/data";
import { ScrollReveal, WaveText } from "./ui/ScrollReveal";

const portfolioUrl = "https://www.arnobmahmud.com/";
const technologyNames: Record<string, string> = {
  "/re.svg": "React",
  "/tail.svg": "Tailwind CSS",
  "/ts.svg": "TypeScript",
  "/three.svg": "Three.js",
  "/fm.svg": "Framer Motion",
  "/next.svg": "Next.js",
  "/stream.svg": "Stream",
  "/c.svg": "Clerk",
  "/gsap.svg": "GSAP",
};

/** Project covers, readable technology badges, and an accessible portfolio link. */
const RecentProjects = () => (
  <section id="projects" className="py-20">
    <ScrollReveal staggerItems>
      <h1 className="heading">
        <span data-reveal-item className="inline-block"><WaveText text="A small" /></span>{" "}<span data-reveal-item className="inline-block"><WaveText text="selection of" /></span>{" "}<span data-reveal-item className="inline-block text-purple"><WaveText text="recent projects" /></span>
      </h1>
    </ScrollReveal>
    <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-10">
      {projects.map((item, index) => (
        <ScrollReveal key={item.id} staggerItems delay={(index % 2) * 0.06} className="h-full">
        <article
          className="flex h-full min-w-0 flex-col rounded-2xl border border-white/10 bg-[#04071d] p-4 transition-[transform,box-shadow,border-color] duration-300 hover:border-purple/40 hover:shadow-[0_8px_32px_rgba(203,172,249,0.12)] motion-safe:hover:[transform:perspective(1000px)_rotateX(2deg)] sm:p-5"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#13162D]">
            <Image src="/bg.png" alt="" fill sizes="(max-width: 640px) 90vw, 480px" className="object-cover" />
            <Image src={item.img} alt="" fill sizes="(max-width: 640px) 90vw, 480px" className="object-contain p-3 sm:p-4" />
          </div>
          <h2 data-reveal-item className="mt-5 text-lg font-bold md:text-xl lg:text-2xl"><WaveText text={item.title} /></h2>
          <p data-reveal-item className="mt-2 flex-1 text-sm text-[#BEC1DD] md:text-base"><WaveText text={item.des} /></p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5" aria-label="Project technologies">
              {item.iconLists.map((icon) => (
                <span key={icon} data-reveal-item className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black">
                  <Image src={icon} alt={technologyNames[icon] ?? "Technology"} width={22} height={22} className="h-[22px] w-[22px] object-contain" />
                </span>
              ))}
            </div>
            <a href={portfolioUrl} target="_blank" rel="noopener noreferrer" aria-label={`Check Live Site: ${item.title} on Arnob Mahmud's portfolio (opens in a new tab)`} className="inline-flex items-center gap-2 text-sm font-medium text-purple underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple md:text-base">
              Check Live Site <FaLocationArrow aria-hidden="true" />
            </a>
          </div>
        </article>
        </ScrollReveal>
      ))}
    </div>
  </section>
);

export default RecentProjects;
