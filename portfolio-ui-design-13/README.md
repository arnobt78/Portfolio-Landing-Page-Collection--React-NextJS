# Portfolio UI Design 13

A frontend portfolio demo built with React, Vite, Tailwind CSS, Framer Motion and GSAP. It retains a dark teal visual identity with a hero, About, skills carousel, project showcase, experience timeline, sample testimonials and contact demo.

[Existing live site](https://portfolio-ui-13.vercel.app/) may not yet reflect the current branch.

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

The production output is `dist`. For Vercel, use `portfolio-ui-design-13` as the root directory, Node 26, Vite's `npm run build` command and `dist` output. No contact environment variables are required.

## Interactions and demo content

The page uses section anchors (`#home`, `#about`, `#skills`, `#projects`, `#experience`, `#testimonials`, `#contact`). Viewport reveals and scroll-driven effects are reduced when the visitor requests reduced motion. Project and testimonial content are illustrative examples and should be replaced with verified material before personal use. The About illustration was generated for this demo.

The contact form validates fields locally and reports that the message was not sent or stored. It does not call EmailJS, even if legacy environment variables exist. The existing music player and its local files are unchanged; playback begins only with user interaction.

## License

See the project [LICENSE](LICENSE) and the licenses for any assets you choose to use.
