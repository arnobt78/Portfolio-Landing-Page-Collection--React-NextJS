"use client";
import { useEffect, useRef, useState } from "react";
import { BarChart3, Braces, Code2, Database, PenTool, GitBranch, Layers, Palette, Rocket, Server, ShieldCheck, Sparkles } from "lucide-react";
import ItemLayout from "./ItemLayout";
import StatsImage from "./StatsImage";
import { demoStats } from "./demoStats";

const icons = [Braces, Code2, Layers, Rocket, Palette, Server, GitBranch, Sparkles, PenTool, ShieldCheck, Database, BarChart3];
const website = "https://www.arnobmahmud.com/";

function AnimatedNumber({ value, suffix = "" }) {
  const [shown, setShown] = useState(value);
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!node || !("IntersectionObserver" in window) || preference?.matches) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const started = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - started) / 1100, 1);
        setShown(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.25 });
    const onPreferenceChange = () => {
      if (!preference?.matches) return;
      observer.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
    preference?.addEventListener?.("change", onPreferenceChange);
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); preference?.removeEventListener?.("change", onPreferenceChange); };
  }, [value]);
  return <span ref={ref}><span className="sr-only">{value.toLocaleString("en-US")}{suffix}</span><span aria-hidden="true">{shown.toLocaleString("en-US")}{suffix}</span></span>;
}
function Counter({ value, label }) {
  return <div className="w-full text-left"><p className="text-accent font-semibold text-4xl sm:text-5xl"><AnimatedNumber value={value} suffix="+" /></p><p className="mt-2 text-base font-medium">{label}</p><p className="mt-1 text-xs text-foreground/70">Illustrative portfolio metric</p></div>;
}

function ActivityChart() {
  return <div className="w-full"><h3 className="text-lg font-semibold">Creative activity</h3><p className="mt-1 text-sm text-foreground/70">Sample weekly contributions</p><div className="mt-6 flex h-36 items-end gap-2" aria-hidden="true">{demoStats.weekly.map((value, i) => <div key={i} data-chart-bar="vertical" className="flex-1 rounded-t-md bg-accent/70" style={{ height: `${value / 38 * 100}%` }} />)}</div><ol className="sr-only">{demoStats.weekly.map((value, i) => <li key={i}>Week {i + 1}: {value} sample contributions</li>)}</ol><p className="mt-3 text-xs text-foreground/70">12 sample weeks · not live GitHub data</p></div>;
}
function LanguagesChart() {
  return <div className="w-full"><h3 className="text-lg font-semibold">A sample toolkit</h3><p className="mt-1 text-sm text-foreground/70">Illustrative technology mix</p><ul className="mt-6 space-y-4">{demoStats.languages.map((item) => <li key={item.name}><div className="mb-1 flex justify-between text-sm"><span>{item.name}</span><span>{item.value}%</span></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div data-chart-bar="horizontal" className="h-full rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} /></div></li>)}</ul></div>;
}
function Streaks() {
  return <div className="w-full"><h3 className="text-lg font-semibold">Contribution snapshot</h3><p className="mt-1 text-sm text-foreground/70">Sample numbers for this demo</p><dl className="mt-6 grid grid-cols-3 gap-3 text-center">{[[demoStats.contributions, "Contributions"], [demoStats.currentStreak, "Current streak"], [demoStats.longestStreak, "Longest streak"]].map(([value, name]) => <div key={name}><dt className="text-xs text-foreground/70">{name}</dt><dd className="mt-2 text-xl font-semibold text-accent sm:text-3xl"><AnimatedNumber value={value} /></dd></div>)}</dl></div>;
}
function ProjectCard() {
  return <div className="w-full"><h3 className="text-lg font-semibold">From idea to interface</h3><p className="mt-3 text-sm leading-6 text-foreground/80">A sample project story: thoughtful details, accessible interactions and a little creative magic.</p><a className="mt-5 inline-flex text-sm font-medium text-accent underline underline-offset-4" href={website} target="_blank" rel="noopener noreferrer">Explore my website ↗</a></div>;
}

export default function StatsDashboard({ statsBase, streakBase }) {
  const [live, setLive] = useState(false);
  const username = "arnobt78";
  const liveImages = [
    [`${statsBase}/api/top-langs?username=${username}&theme=transparent&hide_border=true&title_color=FEFE5B&text_color=FFFFFF`, "Live GitHub top languages", <LanguagesChart key="languages" />],
    [`${statsBase}/api?username=${username}&theme=transparent&hide_border=true&title_color=FEFE5B&text_color=FFFFFF`, "Live GitHub statistics", <ActivityChart key="activity" />],
    [`${streakBase}?user=${username}&theme=dark&hide_border=true&type=svg&background=EB545400&ring=FEFE5B`, "Live GitHub contribution streak", <Streaks key="streak" />],
    [`${statsBase}/api/pin/?username=${username}&repo=portfolio-ui-19&theme=transparent&hide_border=true&title_color=FEFE5B&text_color=FFFFFF`, "Live pinned GitHub project", <ProjectCard key="project" />],
  ];
  const demo = [<LanguagesChart key="languages" />, <ActivityChart key="activity" />, <Streaks key="streak" />, <ProjectCard key="project" />];
  const classes = ["col-span-full sm:col-span-6 md:col-span-4", "col-span-full md:col-span-8", "col-span-full md:col-span-6", "col-span-full md:col-span-6"];
  return <section aria-label="Portfolio statistics" className="col-span-full grid grid-cols-12 gap-4 xs:gap-6 md:gap-8">
    <div className="col-span-full flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-foreground/80">{live ? "Live GitHub images when available; other metrics are illustrative." : "Illustrative demo data · no GitHub request until enabled"}</p><button type="button" className="custom-bg rounded-full px-4 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" aria-pressed={live} onClick={() => setLive(!live)}>{live ? "Show demo statistics" : "Show live GitHub statistics"}</button></div>
    {demo.slice(0, 2).map((content, index) => <ItemLayout key={index} delay={index * 100} className={classes[index]}>{live ? <StatsImage key={liveImages[index][0]} src={liveImages[index][0]} alt={liveImages[index][1]} fallback={content} /> : content}</ItemLayout>)}
    <ItemLayout className="col-span-full flex-col items-start"><h3 className="w-full text-lg font-semibold">Tools in the spellbook</h3><ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{demoStats.skills.map((skill, i) => { const Icon = icons[i]; return <li key={skill} data-skill-item className="flex items-center gap-2 rounded-lg border border-accent/20 bg-black/20 p-3 text-sm"><Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" /><span>{skill}</span></li>; })}</ul></ItemLayout>
    {demo.slice(2).map((content, offset) => { const index = offset + 2; return <ItemLayout key={index} delay={offset * 100} className={classes[index]}>{live ? <StatsImage key={liveImages[index][0]} src={liveImages[index][0]} alt={liveImages[index][1]} fallback={content} /> : content}</ItemLayout>; })}
  </section>;
}
export { Counter };
