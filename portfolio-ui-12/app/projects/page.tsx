import { WaveText } from "@/app/components/WaveText";
import type { Metadata } from "next";
import { GridWrapper } from "@/app/components/GridWrapper";

export const metadata: Metadata = {
  title: "Projects",
  description: "Concept projects exploring creative events and digital experiences.",
};

// Illustrative concepts demonstrate presentation and interaction, not past client work.
const projects = [
  {
    title: "Interface Assembly",
    description: "A concept event bringing interface craft, thoughtful interaction, and frontend ideas together.",
    image: "/showcase/event-one.webp",
    alt: "Illustrated concept artwork for an interface design event",
  },
  {
    title: "Creative Code Sessions",
    description: "A fictional gathering for sharing experiments in motion, creative coding, and the open web.",
    image: "/showcase/event-two.webp",
    alt: "Illustrated concept artwork for a creative coding event",
  },
  {
    title: "Design in Motion",
    description: "A sample showcase exploring the space between visual design, accessible interfaces, and animation.",
    image: "/showcase/event-three.webp",
    alt: "Illustrated concept artwork for a design and motion event",
  },
];

export default function ProjectPage() {
  return (
    <div className="relative space-y-16">
      <GridWrapper>
        <h1 className="mx-auto mt-16 max-w-2xl text-balance text-center text-4xl font-medium leading-tight tracking-tighter text-text-primary md:text-6xl md:leading-[64px]">
          <WaveText text="A collection of creative ideas." />
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-center leading-7 text-text-secondary">
          A few concept studies exploring how design and technology can bring people together.
        </p>
      </GridWrapper>

      <GridWrapper className="space-y-12">
        {projects.map((project) => (
          <article key={project.title} className="space-y-6">
            <GridWrapper className="px-4 md:px-10">
              <a href="https://www.arnobmahmud.com/" target="_blank" rel="noopener noreferrer" className="showcase-card showcase-image-frame group block overflow-hidden rounded-xl border border-border-primary shadow-sm transition-shadow duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600" aria-label={`${project.title} concept; visit Arnob Mahmud's website`}>
                <img src={project.image} alt={project.alt} width={1200} height={750} loading="lazy" className="showcase-image h-[min(48vh,28rem)] min-h-48 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none" />
              </a>
            </GridWrapper>
            <GridWrapper className="px-4 md:px-10">
              <div className="max-w-2xl text-balance">
                <span className="mb-2 inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">Concept project</span>
                <h2 className="mb-3 text-2xl font-medium leading-7 tracking-tight text-slate-900">{project.title}</h2>
                <p className="mb-3 text-base leading-6 text-text-secondary">{project.description}</p>
                <a className="inline-flex items-center text-sm font-medium text-indigo-600 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600" href="https://www.arnobmahmud.com/" target="_blank" rel="noopener noreferrer">
                  Visit my website <span aria-hidden="true" className="ml-2">↗</span>
                </a>
              </div>
            </GridWrapper>
          </article>
        ))}
      </GridWrapper>
    </div>
  );
}
