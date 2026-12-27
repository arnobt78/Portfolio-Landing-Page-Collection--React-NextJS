# Portfolio UI Design 09

A Next.js and TypeScript portfolio demo with a dark editorial layout, original generated artwork, scroll-triggered motion and an interactive 3D centerpiece.

**Live demo:** [https://portfolio-ui-9.vercel.app/](https://portfolio-ui-9.vercel.app/)

The project cards are illustrative concept studies, not claims about delivered client work. Replace the copy and imagery with verified examples before using this as a personal portfolio.

## Features

- Server-rendered page content with responsive work, expertise, approach and contact sections.
- GSAP scroll reveals and parallax, with reduced-motion support and visible content when JavaScript is unavailable. The decorative ticker pauses on pointer hover or keyboard focus; reduced motion and disabled JavaScript keep it still.
- A client-only React Three Fiber scene that loads near the viewport. The hero artwork remains visible when reduced motion is enabled or WebGL is unavailable.
- Local generated artwork served through Next.js Image, with remote image optimization disabled.
- Space Grotesk is stored locally under the SIL Open Font License; see `public/fonts/space-grotesk/OFL.txt`.
- A mailto contact link; no form service or environment variables are required.

## Getting started

Use Node.js 26.x from the project directory:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run lint`, `npm run type-check` and `npm run build` for local checks; `npm run start` serves a production build.

## Structure and routes

- `src/app/page.tsx` contains the server-rendered showcase and its demo content.
- `src/app/globals.css` contains the responsive visual system.
- `src/components/Showcase/` contains the isolated motion and 3D client components.
- `public/images/showcase-*.jpg` contains the generated showcase artwork.
- `/api/hello` retains its existing static example response `{ "name": "John Doe" }`.

The existing `#projects`, `#tech` and `#about` anchors are retained. The contact section is available at `#contact`.

## Vercel deployment

Import the collection repository with `portfolio-ui-design-09` as the root directory and the Next.js framework preset. The package specifies Node.js 26.x. The standard Next.js build and output settings apply; no environment variables are needed. A successful local build or preview does not by itself verify the production deployment.

## License

See the [MIT license](LICENSE). © 2026 Arnob Mahmud.
