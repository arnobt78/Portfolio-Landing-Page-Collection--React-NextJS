# Portfolio UI Design 09

A Next.js and TypeScript portfolio demo styled as a light editorial magazine, with original paper-collage artwork, concept projects, scroll motion, a decorative ticker and an optional 3D accent. Projects and the testimonial are illustrative examples, not claims about client work.

The existing deployment is [portfolio-ui-9.vercel.app](https://portfolio-ui-9.vercel.app/). Local changes are not live until deployed.

Use Node 26 and run `npm ci`, `npm run dev`, `npm run lint`, `npm run type-check` and `npm run build`. Vercel should use `portfolio-ui-design-09` as its root directory and the existing Next.js build settings. `/api/hello` retains its existing public demo response.

The original artwork and the silent motion loop are local. The loop is procedurally animated from the generated artwork, not filmed footage. The ticker pauses on pointer hover or keyboard focus; reduced motion and disabled JavaScript keep it still. The 3D accent is deferred and omitted for reduced motion or unavailable WebGL. The locally hosted Space Grotesk font includes its SIL Open Font License in `public/fonts/space-grotesk/OFL.txt`.
