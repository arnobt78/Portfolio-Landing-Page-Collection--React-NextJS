# Portfolio UI Design 12 — Creative Workshop

A frontend-only portfolio demo built as a creative workshop: warm drafting paper, cobalt grids, technical annotations, tactile artwork and an exhibition of concept projects. Projects and testimonials are illustrative examples, not claims about client work.

The existing [live site](https://portfolio-ui-12.vercel.app/) may not yet reflect the changes in this branch.

## Run locally

Requires Node.js 26.x and npm.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

Vercel uses `npm run build` and serves `dist`, as configured in `vercel.json`. Set the Vercel project root to `portfolio-ui-design-12` and use Node 26.

## Design and interaction

The single-page site includes a project gallery, studio, toolkit, process, concept viewer, sample testimonials and contact demo. The legacy `#home`, `#studio`, `#works` and `#contact` anchors remain available. GSAP adds scroll-triggered movement; the optional Three.js / React Three Fiber scene is dynamically loaded when the hero is visible. Reduced-motion and data-saver preferences suppress motion, and the motion control can pause it. Static artwork remains as a fallback.

Original generated images in `public/media` are used as artwork. The silent video is a loop animated from the generated hero image, not filmed footage. The local font is distributed with its license under `public/fonts`.

## Contact

The form is an interactive demo only: it neither sends nor stores messages. No API or email service is configured, and old EmailJS environment variables have no effect. The separate email link opens the visitor's email application.

## Project structure

- `src/App.jsx` — page sections, navigation, viewer and motion lifecycle
- `src/components/Contact.jsx` — local-only form interaction
- `src/components/WorkshopScene.jsx` — deferred decorative 3D scene
- `src/workshop.css` — shared visual styles and responsive layouts
- `public/media` — locally hosted generated artwork and silent motion loop
- `src/test` — component and interaction tests

The repository is MIT licensed; see the root license and individual asset licenses where provided.
