# Portfolio UI Design 11

A React and Vite portfolio demo styled as a playful retro desktop, with window panels, a concept viewer, original cartoon artwork, GSAP scroll motion and a deferred Three.js accent. Project cards and testimonials are illustrative examples, not claims about delivered work or client endorsements.

The existing deployment is [portfolio-ui-11.vercel.app](https://portfolio-ui-11.vercel.app/). Local changes are not live until deployed.

## Run and verify

Use Node 26, then run `npm ci`, `npm run dev`, `npm run lint`, `npm test` and `npm run build`. The Vercel frontend root is `portfolio-ui-design-11`, with `npm run build` and `dist` output. This is a client-rendered single page using hash navigation.

## Contact and newsletter

The contact and newsletter forms are frontend-only demonstrations. They validate input and clearly report that information is not sent or stored; no SMTP server, API endpoint or subscription provider is used.

## Motion and assets

Original local artwork is accompanied by a silent loop procedurally animated from it and a small decorative GIF. Video and the 3D accent stop offscreen and in hidden tabs; reduced motion and data saver use still artwork. The 3D scene and GSAP are deferred; the poster remains if WebGL or animation code fails. The moving text has a pause control. Local Space Grotesk is distributed under the SIL Open Font License at `public/fonts/space-grotesk/OFL.txt`.

Physical devices, accessibility tools and hosting settings require separate verification in the intended environment.
