# Portfolio UI Design 10

A React and Vite portfolio demo with a dark emerald studio design, responsive concept studies, sample testimonials, scroll motion, a deferred Three.js scene and a silent generated-art motion loop. Concept projects and testimonials are illustrative, not claims about clients or delivered work. Contact opens the visitor's email application; this project has no backend or database.

The existing deployment is [portfolio-ui-10.vercel.app](https://portfolio-ui-10.vercel.app/). A local change is not live until deployed.

## Run locally

Use Node 26, then run `npm ci`, `npm run dev`, `npm run lint`, and `npm run build`. Vercel can deploy the project with root directory `portfolio-ui-design-10`, the Vite build command `npm run build`, and output directory `dist`.

## Motion and assets

GSAP scroll effects and the deferred React Three Fiber scene are disabled for reduced motion or data saver; the still poster remains available. The scene and video stop when the hero is offscreen. The eight-second silent loop was procedurally animated from original generated artwork; the separately existing `hero.mp4` and `hero-poster.jpg` are preserved but unused. The locally hosted Space Grotesk font includes its SIL Open Font License in `public/fonts/space-grotesk/OFL.txt`.

The site is a client-rendered single page. It does not claim server rendering, working project applications, real endorsements, or real-time data. Browser, device and deployment behavior should be verified for the target environment.

The “Space between ideas” section also uses the saved silent `hero.mp4` and `hero-poster.jpg`, with offscreen and reduced-motion handling. Outfit and Syne font files include their SIL OFL notices in `src/assets/fonts/`.
