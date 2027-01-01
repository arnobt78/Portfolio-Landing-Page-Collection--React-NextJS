import ItemLayout from "./ItemLayout";
import StatsDashboard, { Counter } from "./StatsDashboard";
import { demoStats } from "./demoStats";

// Existing public providers remain available only when the visitor selects live mode.
const statsBase = process.env.NEXT_PUBLIC_GITHUB_STATS_URL || "https://github-readme-stats.vercel.app";
const streakBase = process.env.NEXT_PUBLIC_GITHUB_STREAK_STATS_URL || "https://github-readme-streak-stats.herokuapp.com";
const intro = "My journey in web development is powered by curiosity and a love of thoughtful interfaces. I work with JavaScript, React and Next.js to turn ideas into accessible, responsive experiences. From first sketches to the final details, I enjoy bringing design and technology together.";

function WaveText({ text }) {
  return <><span className="sr-only">{text}</span><span aria-hidden="true">{text.split(/(\s+)/).map((part, index) => /^\s+$/.test(part) ? part : <span key={index} className="inline-block">{Array.from(part, (letter, i) => <span key={i} data-wave-letter className="inline-block">{letter}</span>)}</span>)}</span></>;
}

export default function AboutDetails() {
  return <section className="w-full py-20"><div className="grid w-full grid-cols-12 gap-4 xs:gap-6 md:gap-8">
    <ItemLayout className="col-span-full flex-col items-start lg:col-span-8 lg:row-span-2"><h2 className="w-full text-left text-xl capitalize md:text-2xl">Architect of Enchantment</h2><p className="text-sm font-light leading-7 md:text-base"><WaveText text={intro} /></p></ItemLayout>
    <ItemLayout delay={100} className="col-span-full xs:col-span-6 lg:col-span-4"><Counter value={demoStats.clients} label="clients" /></ItemLayout>
    <ItemLayout delay={200} className="col-span-full xs:col-span-6 lg:col-span-4"><Counter value={demoStats.years} label="years of experience" /></ItemLayout>
    <StatsDashboard statsBase={statsBase} streakBase={streakBase} />
  </div></section>;
}
