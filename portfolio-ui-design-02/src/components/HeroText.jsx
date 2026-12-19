import { FlipWords } from "./FlipWords";

const words = ["Thoughtful", "Modern", "Responsive"];

export default function HeroText() {
  return (
    <div className="relative z-10 mt-28 text-center md:mt-40 md:text-left c-space">
      <p data-reveal="left" className="mb-4 text-sm font-medium tracking-[0.2em] uppercase text-neutral-300">
        Hi, I&apos;m John Doe
      </p>
      <h1 className="max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
        <span data-reveal="left" className="inline-block">Building</span>{" "}
        <span data-reveal="up" data-reveal-delay="80" className="inline-block">digital experiences</span>{" "}
        <span data-reveal="right" data-reveal-delay="160" className="inline-block">with care.</span>
      </h1>
      <div data-reveal="up" data-reveal-delay="100" className="mt-5 text-2xl font-medium text-neutral-300 md:text-4xl">
        <FlipWords words={words} className="font-bold text-white" /> web solutions
      </div>
      <p data-reveal="rise" data-reveal-delay="160" className="max-w-xl mt-5 text-base text-neutral-300 md:text-lg">
        Exploring design, code, and interaction through a collection of demo projects.
      </p>
    </div>
  );
}
