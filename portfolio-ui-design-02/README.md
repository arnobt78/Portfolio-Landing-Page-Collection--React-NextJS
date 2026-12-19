# Portfolio UI Design 2 - React, Vite, JavaScript, Three.js, TailwindCSS Frontend Project

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React 19.3.1](https://img.shields.io/badge/React-19.3.1-149eca)](https://react.dev/)
[![Vite 8.3.8](https://img.shields.io/badge/Vite-8.3.8-646cff)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_modules-f7df1e)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Tailwind CSS 4.3.5](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06b6d4)](https://tailwindcss.com/)
[![Three.js 0.187.0](https://img.shields.io/badge/Three.js-0.187.0-black)](https://threejs.org/)
[![Motion 14.14.0](https://img.shields.io/badge/Motion-14.14.0-purple)](https://motion.dev/)

A single-page demo portfolio for learning React, Vite, 3D graphics and scroll animation. It combines an astronaut scene with a project gallery, sample experience and testimonials, and a contact form. Replace the illustrative content before using it as a personal portfolio.

**Live Demo:** [portfolio-ui-2.vercel.app](https://portfolio-ui-2.vercel.app/) (planned; deployment and domain availability have not been verified).

![Screenshot 2026-03-07 at 11 20 22](https://github.com/user-attachments/assets/0792a384-54c9-4826-ab2e-4caf0bda7db2)
![Screenshot 2026-03-07 at 11 20 46](https://github.com/user-attachments/assets/e9793218-c98e-4285-a650-acfd4d2c4552)
![Screenshot 2026-03-07 at 11 21 04](https://github.com/user-attachments/assets/afab707f-1563-4859-b56e-38795cd1e7e1)
![Screenshot 2026-03-07 at 11 21 19](https://github.com/user-attachments/assets/613bf888-b0f0-44cf-aab4-8f6a04946a47)
![Screenshot 2026-03-07 at 11 21 34](https://github.com/user-attachments/assets/92043c20-11ef-4f87-9ebf-ee6548873db5)
![Screenshot 2026-03-07 at 11 22 13](https://github.com/user-attachments/assets/e602e1e1-16f1-4a67-bb7b-1e17e8a6d4d9)

---

## Contents

- [Features and walkthrough](#features-and-walkthrough)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Run locally](#run-locally)
- [Environment variables and EmailJS](#environment-variables-and-emailjs)
- [Routes, data and backend](#routes-data-and-backend)
- [Customize and reuse](#customize-and-reuse)
- [Deploy on Vercel](#deploy-on-vercel)
- [Troubleshooting](#troubleshooting)
- [Security](#security)
- [Keywords](#keywords)
- [License](#license)

---

## Features and walkthrough

- **Hero:** a Three.js astronaut rendered with React Three Fiber, layered parallax scenery and rotating headline words. If the decorative scene fails, the rest of the portfolio remains available.
- **About:** responsive cards, draggable labels, an interactive globe, orbiting skills and a button that copies the contact address. The email link remains available when clipboard access fails.
- **Projects:** sample project rows show a cursor-following preview on hover. “Read More” opens a keyboard-dismissible dialog with details. Empty demo URLs do not produce a live-project link.
- **Experience and testimonials:** a scroll-linked timeline and two marquee rows present illustrative content, not verified employment or client endorsements.
- **Contact:** a controlled form uses a demo response by default. With all three optional EmailJS identifiers configured, it sends the entered fields to the configured EmailJS template.
- **Animation and accessibility:** viewport reveals repeat when sections re-enter view. Reduced-motion preferences disable or simplify movement; testimonial rows remain keyboard-scrollable. Content remains visible if the reveal enhancement is unavailable.

The header links to `#home`, `#about`, `#work` and `#contact`. Mobile navigation closes after choosing a link.

---

## Technology stack

Versions are resolved by `package-lock.json`; `package.json` defines compatible ranges.

| Technology | Version | Purpose |
| --- | --- | --- |
| React / React DOM | 19.3.1 | Component rendering and state |
| Vite | 8.3.8 | Development server and production bundling |
| Tailwind CSS | 4.3.5 | Responsive styling and animation utilities |
| Three.js | 0.187.0 | WebGL graphics |
| React Three Fiber / Drei | 9.8.2 / 10.7.9 | React scene integration and 3D helpers |
| Motion | 14.14.0 | Transitions, springs and scroll-linked effects |
| COBE | 0.6.5 | Interactive globe |
| EmailJS browser SDK | 5.0.3 | Optional client-side form delivery |

Intersection Observer and the Web Animations API power viewport reveals. Google Fonts supplies Funnel Display, and Robohash supplies sample testimonial avatars; these resources require network access.

---

## Project structure

```text
portfolio-ui-design-02/
├── public/assets/          # Backgrounds, images, icons and project assets
├── public/models/          # Astronaut GLB
├── src/components/         # Reusable UI, animations, globe and 3D scene
├── src/hooks/              # Reduced-motion preference hook
├── src/sections/           # Hero, about, projects, experience, reviews and contact
├── src/constants/index.js  # Sample projects, social links, experience and reviews
├── src/App.jsx             # Composes the single page
├── src/main.jsx            # React entry point
├── src/index.css           # Tailwind theme and global styles
├── index.html              # Vite HTML entry point
├── vite.config.js          # React, Tailwind and bundle configuration
├── package.json            # Scripts and dependency ranges
└── package-lock.json       # Reproducible npm dependency versions
```

The astronaut model is credited to its original creator in `src/components/Astronaut.jsx` and is distributed under CC BY 4.0; retain its attribution when reusing it. The project code's MIT license does not replace third-party asset licenses.

---

## Run locally

Install Node.js **26.x** and npm, then:

```bash
git clone https://github.com/arnobt78/Portfolio-Landing-Page-Collection--React-NextJS.git
cd Portfolio-Landing-Page-Collection--React-NextJS/portfolio-ui-design-02
npm ci
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173/`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production site in `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm audit` | Check the current dependency advisory database |

---

## Environment variables and EmailJS

**No environment variables are needed to run or deploy the demo.** Without all three values below, the form says that the message was not sent or stored.

To enable optional delivery, create an [EmailJS](https://www.emailjs.com/) account, connect an email service, create a template and obtain its service ID, template ID and public key from the EmailJS dashboard. Configure the template to use `from_name`, `from_email`, `to_name`, `to_email` and `message` as appropriate, including its recipient settings. Add these values to a local `.env.local` file or the Vercel project's environment settings:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Restart the local development server after changes, or redeploy on Vercel. All `VITE_` values are included in browser code and are **public**, so never place secrets there. Configure provider-side restrictions and verify the template and delivery yourself before enabling a real inbox. The demo currently supplies `contact@arnobmahmud.com` as `to_email`; update the form and template together when personalizing it.

---

## Routes, data and backend

This is a Vite single-page application. `/` serves the page; section navigation uses URL fragments rather than separate page routes. There is no application database, server-side API, authentication system or CRUD backend. Project details are opened locally in a dialog.

Sample projects, social links, experience and review data are defined in `src/constants/index.js`. The existing project URLs are empty and social destinations are placeholders; customize and test them before sharing. Google Fonts, Robohash and, when configured, EmailJS are external services. EmailJS delivery is not verified by a local demo submission.

---

## Customize and reuse

1. Replace demo text, skills, projects, testimonials and experience with accurate information in `src/constants/index.js` and the relevant section components. Change the contact address in `CopyEmailButton.jsx` and `Contact.jsx` together.
2. Replace images under `public/assets/`, preserving the referenced paths or updating their consumers. Check licenses and credits for any assets you use.
3. Edit theme colors and responsive styles in `src/index.css`. Keep reduced-motion and keyboard behavior when changing animations.
4. Copy a component with its imports, styles and dependencies when reusing it. For example, `FlipWords` also needs the reduced-motion hook and Motion:

```jsx
import { FlipWords } from "./components/FlipWords";

<FlipWords words={["Thoughtful", "Modern", "Responsive"]} duration={3000} />
```

`ScrollChoreography` observes elements marked with `data-reveal`. `Marquee` relies on the theme's marquee keyframes; `Card` needs a container ref for drag boundaries; `ProjectDetails` expects project data and a close callback. Review each component's imports and any CSS or assets before copying it into another app.

---

## Deploy on Vercel

1. Import the collection's GitHub repository as a **separate Vercel project**.
2. Select **`portfolio-ui-design-02`** as the root directory and choose the **Vite** preset.
3. Use Node 26, the default `npm run build` build command and `dist` output directory. Leave the optional EmailJS variables unset for demo mode.
4. Once Vercel confirms your domain, update the canonical, Open Graph and Twitter URLs in `index.html` to that domain, including the preview image URLs. Use `portfolio-ui-2.vercel.app` only if it is available to your project.
5. Deploy and test the published page and social metadata.

A successful local build does not confirm the Vercel account settings, domain ownership or live deployment.

---

## Troubleshooting

- **3D scene is missing:** check WebGL support, browser console and the model request. The text and other sections should still be usable if the scene fails.
- **Form says demo only:** all three EmailJS values must be present at build time to enable delivery. Check the template and provider dashboard if an enabled submission fails.
- **Animations do not move:** check the device's reduced-motion preference. The portfolio remains usable with motion reduced.
- **Images or fonts fail to load:** verify local asset paths and network access to the external avatar and font providers.

---

## Security

Report vulnerabilities privately using the repository's [security policy](../SECURITY.md) or email [contact@arnobmahmud.com](mailto:contact@arnobmahmud.com). Avoid putting private keys in browser environment variables.

---

## Keywords

`React`, `Vite`, `JavaScript`, `Tailwind CSS`, `Three.js`, `React Three Fiber`, `WebGL`, `Motion`, `parallax`, `scroll animation`, `accessibility`, `COBE`, `EmailJS`, `portfolio`, `single-page application`

---

## Conclusion

This demo shows how reusable React components can combine interactive 3D, responsive layouts and accessible motion. Adapt its sample data and integrations to your own work before publication.

---

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT). Feel free to use, modify, and distribute the code as per the terms of the license.

---

## Happy Coding! 🎉

This is an **open-source project** - feel free to use, enhance, and extend this project further!

If you have any questions or want to share your work, reach out via GitHub or my portfolio at [https://www.arnobmahmud.com](https://www.arnobmahmud.com).
