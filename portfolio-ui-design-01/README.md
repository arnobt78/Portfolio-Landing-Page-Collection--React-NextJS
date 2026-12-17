# Portfolio UI Design 1 – Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Three.js, 3D Globe, Frontend Project

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js 16.4.6](https://img.shields.io/badge/Next.js-16.4.6-black)](https://nextjs.org/)
[![React 19.3.1](https://img.shields.io/badge/React-19.3.1-149eca)](https://react.dev/)
[![TypeScript 5.9.3](https://img.shields.io/badge/TypeScript-5.9.3-3178c6)](https://www.typescriptlang.org/)
[![Tailwind CSS 3.4.19](https://img.shields.io/badge/Tailwind_CSS-3.4.19-06b6d4)](https://tailwindcss.com/)
[![Framer Motion 14.14.0](https://img.shields.io/badge/Framer_Motion-14.14.0-ff69b4)](https://motion.dev/)

A single-page developer portfolio for learning how to combine Next.js, React, TypeScript, responsive cards, WebGL, and scroll animation. The content is sample data that you can replace with your own projects and experience.

**Live Demo:** [portfolio-ui-1.vercel.app](https://portfolio-ui-1.vercel.app/)

![Screenshot 2026-03-07 at 11 13 18](https://github.com/user-attachments/assets/afee8403-1f15-4d76-b2f9-62b650c35732)
![Screenshot 2026-03-07 at 11 13 41](https://github.com/user-attachments/assets/7d8063d4-59ce-466a-ad29-5c093cf440a2)
![Screenshot 2026-03-07 at 11 13 59](https://github.com/user-attachments/assets/4c90e0f7-eb2f-447b-8f48-ab6207a4a6a5)
![Screenshot 2026-03-07 at 11 14 29](https://github.com/user-attachments/assets/e5b33c4b-96e1-4a91-a365-150b07aca9b6)
![Screenshot 2026-03-07 at 11 14 58](https://github.com/user-attachments/assets/b250193b-38f8-415b-aef9-dde7a3d23e69)
![Screenshot 2026-03-07 at 11 15 14](https://github.com/user-attachments/assets/2d681947-e476-428a-b929-17f5e0c7a792)

---

## Table of contents

- [What the project does](#what-the-project-does)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Run locally](#run-locally)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Routes, data, and backend](#routes-data-and-backend)
- [How the page works](#how-the-page-works)
- [Customize the portfolio](#customize-the-portfolio)
- [Reuse components](#reuse-components)
- [Deploy on Vercel](#deploy-on-vercel)
- [Troubleshooting](#troubleshooting)
- [Security](#security)
- [Keywords](#keywords)
- [License](#license)

---

## What the project does

The page introduces a fictional developer and demonstrates common portfolio sections:

- A hero with a headline, background effects, and a “Show my work” link to the About section.
- A bento grid with a globe, technology badges, and an email-copy button.
- Four sample project cards, technology icons, and links to the maintainer’s portfolio.
- A scrolling testimonial strip, company logos, work-experience cards, and approach cards.
- A contact section that opens the visitor’s email application.

---

## Technology stack

The versions below are the resolved versions in `package-lock.json`. The ranges in `package.json` may permit other compatible versions after a deliberate update.

| Technology                                                | Version | Purpose                                                |
| --------------------------------------------------------- | ------- | ------------------------------------------------------ |
| [Next.js](https://nextjs.org/docs)                        | 16.4.6  | App Router, page rendering, metadata, and local images |
| [React](https://react.dev/learn)                          | 19.3.1  | Components and client-side interaction                 |
| [TypeScript](https://www.typescriptlang.org/docs/)        | 5.9.3   | Type checking for components and data                  |
| [Tailwind CSS](https://v3.tailwindcss.com/docs)           | 3.4.19  | Responsive utility classes and custom animations       |
| [Framer Motion](https://motion.dev/docs/react)            | 14.14.0 | Motion values and animated interface components        |
| [Three.js](https://threejs.org/docs/)                     | 0.187.0 | 3D rendering for the globe and visual effects          |
| [React Three Fiber](https://r3f.docs.pmnd.rs/)            | 9.8.2   | React integration for Three.js scenes                  |
| [three-globe](https://github.com/vasturiano/three-globe)  | 2.45.6  | Globe geometry, arcs, points, and rings                |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4.6   | Theme provider configured for dark and system themes   |

`ScrollReveal` also uses the browser’s Intersection Observer and Web Animations APIs. `react-lottie` renders the copy-button confetti; React Icons supplies interface icons.

---

## Project structure

```text
portfolio-ui-design-01/
├── app/                    # App Router layout, page, styles, and error boundary
├── components/             # Page sections and shared UI components
│   └── ui/                 # Globe, reveal, cards, navigation, and effects
├── data/                   # Sample content, globe geometry, and confetti data
├── lib/utils.ts            # Shared class-name utility
├── public/                 # Local images, SVGs, and other static assets
├── docs/                   # Project engineering and deployment guidance
├── .env.example            # Optional Sentry placeholders; not active configuration
├── next.config.mjs         # Next.js image and webpack settings
├── package.json            # Dependencies, Node requirement, and scripts
└── package-lock.json       # Resolved dependency versions for npm ci
```

The repository contains 21 independent applications. Run commands for this application from `portfolio-ui-design-01`, not the collection root.

---

## Run locally

You need Git, Node.js 26.x, npm, and an internet connection for the initial dependency installation. A WebGL-capable browser is useful for the globe and canvas effects.

1. Clone the collection and enter Project 01:

   ```bash
   git clone https://github.com/arnobt78/Portfolio-Landing-Page-Collection--React-NextJS.git
   cd Portfolio-Landing-Page-Collection--React-NextJS/portfolio-ui-design-01
   ```

2. Select Node 26 using your Node version manager, then install the locked dependencies:

   ```bash
   node --version
   npm ci
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000). Next.js prints the actual address if it uses another port.

To check a production build locally, run `npm run build` followed by `npm run start`. Stop a running server with `Ctrl+C`.

---

## Environment variables

**No environment variables are required to run the current demo.** You do not need to create `.env.local` for the default site.

The repository includes `.env.example` with Sentry placeholders. Although `@sentry/nextjs` is installed, this project does not currently initialize Sentry or configure its build integration. Setting these values alone will not enable monitoring or source-map uploads.

| Placeholder              | Purpose if you later integrate Sentry                                         |
| ------------------------ | ----------------------------------------------------------------------------- |
| `SENTRY_AUTH_TOKEN`      | Private token for authorized build-time operations, such as source-map upload |
| `SENTRY_ORG`             | Sentry organization slug                                                      |
| `SENTRY_PROJECT`         | Sentry project slug                                                           |
| `NEXT_PUBLIC_SENTRY_DSN` | Public client DSN, if your integration explicitly reads it                    |

To add monitoring, create a Sentry account and Next.js project, then follow [Sentry’s Next.js setup guide](https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/). Obtain the DSN from the project’s client keys and an appropriately scoped token from Sentry’s token settings. Configure the SDK and build integration as described there; these are additional implementation steps.

If you add configuration, store local values in `.env.local` and production values in your hosting provider’s environment settings. Never commit an auth token. Values prefixed with `NEXT_PUBLIC_` can be included in browser code and are not secret.

---

## Scripts

| Command         | What it does                                                            |
| --------------- | ----------------------------------------------------------------------- |
| `npm run dev`   | Starts the Next.js development server using webpack                     |
| `npm run build` | Creates the production build using webpack and runs Next.js type checks |
| `npm run start` | Serves an existing production build                                     |
| `npm run lint`  | Runs ESLint over the project                                            |

There is no test script in this project’s `package.json`.

---

## Routes, data, and backend

`/` is the portfolio page. The navigation scrolls to the `#about`, `#projects`, `#testimonials`, and `#contact` anchors on that page. `app/global-error.jsx` provides a root error boundary; it is not a separate user route.

The project has no application API endpoints, database, authentication system, or mail server. Its displayed content comes from `data/index.ts`, `data/globe.json`, `data/confetti.json`, and files in `public/`. The `mailto:` link relies on the visitor’s mail application; it does not send mail from this project.

Next.js handles the framework’s page and asset requests. The application does not implement a custom API, and its image configuration does not permit arbitrary remote image sources.

---

## How the page works

1. `app/layout.tsx` sets metadata, the font, and the theme provider. `app/page.tsx` composes the section components.
2. `FloatingNav` links to section IDs and changes its visibility with scroll direction. The hero’s button links to `#about`.
3. `Grid` maps `gridItems` into `BentoGridItem` cards. The globe card loads `GridGlobe` on the client and renders a Three.js scene.
4. `RecentProjects` maps the project data into cards. The current action URL is defined in that component.
5. `Clients` renders sample quotes with `InfiniteMovingCards`. Duplicate visual cards are hidden from assistive technology; the strip can be manually scrolled when reduced motion is enabled.
6. `Experience` renders sample work cards. `Approach` uses canvas effects on hover and makes its text visible on touch devices and keyboard focus.
7. `ScrollReveal` observes viewport entry and animates marked text. Its startup watchdog restores text if initialization stalls; reduced-motion and no-JavaScript visitors can read the content without the reveal.
8. The bento copy action uses the browser Clipboard API and shows success or failure feedback. `Footer` provides a `mailto:` action.

---

## Customize the portfolio

1. Edit `data/index.ts` for navigation, bento cards, project titles, testimonials, company names, work history, and social icon data.
2. Update the hero text in `components/Hero.tsx` and the metadata base and Open Graph URL in `app/layout.tsx`.
3. Add images to `public/` and reference them with paths such as `/my-project.svg`. Keep attribution for any third-party assets you retain.
4. Update the project-action URL in `components/RecentProjects.tsx`. The sample `link` values in `data/index.ts` are not currently used by those actions.
5. Update `contactEmail` in `data/index.ts` to change both the copy action and the `mailto:` link. The footer’s social icons are currently displayed as icons, not configured social links.
6. Review colors, sizing, and breakpoints in `app/globals.css`, `tailwind.config.ts`, and the components before deploying.

---

## Reuse components

Copy a component together with its imports, styles, assets, and dependencies. Components using hooks or browser APIs need a client-component boundary in a Next.js App Router project. The `@/` import alias comes from this project’s TypeScript configuration.

### Reveal text

`ScrollReveal` marks a scope; `data-reveal-item` identifies non-interactive content, and `WaveText` preserves words and spaces for the wave effect:

```tsx
import { ScrollReveal, WaveText } from "@/components/ui/ScrollReveal";

export function Tagline() {
  return (
    <ScrollReveal>
      <p data-reveal-item>
        <WaveText text="Build accessible interfaces" />
      </p>
    </ScrollReveal>
  );
}
```

When copying this effect, also review the reveal styles in `app/globals.css` and the startup fallback in `app/layout.tsx`. Keep controls outside hidden reveal targets and respect reduced-motion preferences.

### Navigation and cards

- `FloatingNav` accepts `navItems`, an array of `{ name, link }` objects. Match each hash link to a section ID.
- `BentoGrid` and `BentoGridItem` provide the grid. IDs 2, 3, and 6 have project-specific globe, badge, and copy-button behavior, so adapt those cases when reusing the component.
- `InfiniteMovingCards` accepts quote, name, and title data plus direction, speed, and pause settings. Copy the related Tailwind scroll animation and profile asset.
- `MovingBorders` exports a `Button` wrapper with a moving border. `GridGlobe`, `Globe`, and `CanvasRevealEffect` also require Three.js, React Three Fiber, and their referenced data or shader assets.
- `MagicButton` accepts `title`, `icon`, `position`, and an optional `handleClick`. Use a client component when passing an event handler.

For example, this client component uses `MagicButton` to navigate to a section:

```tsx
"use client";

import MagicButton from "@/components/MagicButton";

export function AboutButton() {
  return (
    <MagicButton
      title="Show my work"
      icon={<span aria-hidden="true">→</span>}
      position="right"
      handleClick={() => {
        window.location.hash = "about";
      }}
    />
  );
}
```

To reuse the floating navigation, pass section names and matching anchor links:

```tsx
import { FloatingNav } from "@/components/ui/FloatingNavbar";

export function PortfolioNavigation() {
  return (
    <FloatingNav
      navItems={[
        { name: "About", link: "#about" },
        { name: "Contact", link: "#contact" },
      ]}
    />
  );
}
```

`PinContainer` and `TextGenerateEffect` remain in the source as reusable examples, but the current project cards and hero use `RecentProjects` and `ScrollReveal` instead.

---

## Deploy on Vercel

Import the [collection repository](https://github.com/arnobt78/Portfolio-Landing-Page-Collection--React-NextJS) into Vercel and select **Import single project** for Project 01. Set **Root Directory** to `portfolio-ui-design-01`, retain the detected Next.js settings, and deploy. No local Vercel CLI is required for this Git-based workflow.

Each application needs its own Vercel project and root directory. Consult [Vercel’s monorepo guide](https://vercel.com/docs/monorepos) and [current limits](https://vercel.com/docs/limits) before connecting the entire collection.

---

## Troubleshooting

- **Install or build fails:** confirm Node 26.x, run commands inside this folder, and reinstall with `npm ci` using the committed lockfile.
- **Globe or canvas is missing:** check WebGL support and browser graphics settings. The rest of the page does not require the globe to display its text.
- **Copy fails:** the Clipboard API requires a secure context and may be denied by browser permissions. The page shows an error when copying fails.
- **No Sentry events arrive:** environment placeholders alone do not initialize the SDK. Complete Sentry setup first.
- **Three.js clock warning:** the current React Three Fiber dependency emits a `THREE.Clock` deprecation warning. The warning is distinct from a runtime error.
- **An image is missing:** check the file path and letter case in `public/`; remote images require an intentional Next.js configuration change.

---

## Security

Report suspected vulnerabilities privately using the collection’s [security policy](../SECURITY.md). Do not post credentials or exploit details in public issues.

---

## Keywords

Portfolio, Next.js App Router, React, TypeScript, Tailwind CSS, WebGL, Three.js, React Three Fiber, 3D globe, bento grid, scroll animation, accessibility, responsive design, frontend learning, Vercel.

---

## Conclusion

Project 01 is a frontend portfolio demo with local sample content. Use its sections, components, and browser effects as examples, then replace the demo content and contact details for your own site.

---

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT). Feel free to use, modify, and distribute the code as per the terms of the license.

---

## Happy Coding! 🎉

This is an **open-source project** - feel free to use, enhance, and extend this project further!

If you have any questions or want to share your work, reach out via GitHub or my portfolio at [https://www.arnobmahmud.com](https://www.arnobmahmud.com/).
