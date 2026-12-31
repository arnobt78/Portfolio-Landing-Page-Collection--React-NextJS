import type { Metadata } from "next";
import { GridWrapper } from "@/app/components/GridWrapper";

export const metadata: Metadata = {
  title: "Connections",
  description: "A sample collection of creative connections.",
};

// Fictional profiles illustrate the connections layout without implying real relationships.
const names = ["Alex", "Avery", "Blair", "Casey", "Charlie", "Drew", "Eden", "Emery", "Finley", "Harper", "Jamie", "Jordan", "Kai", "Morgan", "Quinn", "River"];

export default function ConnectionsPage() {
  return (
    <div className="relative space-y-16">
      <GridWrapper>
        <h1 className="mx-auto mt-16 max-w-2xl text-balance text-center text-4xl font-medium leading-tight tracking-tighter text-text-primary md:text-6xl md:leading-[64px]">A community of creative minds.</h1>
        <p className="mx-auto mt-4 max-w-xl text-center leading-7 text-text-secondary">A selection of fictional connections created for this portfolio demo.</p>
      </GridWrapper>
      <GridWrapper>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {names.map((name, index) => (
            <a key={name} href="https://www.arnobmahmud.com/" target="_blank" rel="noopener noreferrer" className="showcase-card group flex flex-col items-center rounded-2xl border border-border-primary p-3 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">
              <div className="showcase-image-frame w-full rounded-xl">
                <img className="showcase-image aspect-square w-full object-cover" src={`/showcase/connection-${String(index + 1).padStart(2, "0")}.webp`} alt={`Illustrated demo portrait of ${name}`} width={240} height={240} loading="lazy" />
              </div>
              <span className="mt-3 text-sm font-medium text-text-primary">{name}</span>
              <span className="text-xs text-text-secondary">Demo connection</span>
            </a>
          ))}
        </div>
      </GridWrapper>
    </div>
  );
}
