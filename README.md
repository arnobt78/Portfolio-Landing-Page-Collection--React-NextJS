# Portfolio Landing Page Collection

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-UI-149eca)](https://react.dev/)
[![Next.js](https://img.shields.io/badge/Next.js-Apps-black)](https://nextjs.org/)
[![Vite](https://img.shields.io/badge/Vite-Apps-646CFF)](https://vite.dev/)

A collection of 15 standalone portfolio and landing-page projects for exploring React, Next.js, Vite, animation, 3D graphics, and responsive interfaces. Each folder has its own source, dependencies, assets, and README.

---

## Projects

Choose a project to read its setup guide, feature walkthrough, and screenshots. The stack and summary describe each folder; open the individual README for its requirements and implementation details.

| Project                                | Stack                                                                                                           | Introduction                                                            | Target demo address                                                         |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [01](portfolio-ui-01/README.md) | [![Next.js](https://img.shields.io/badge/Next.js-black)](https://nextjs.org/) Next.js, TypeScript, Tailwind CSS | Animated developer portfolio with a 3D globe and project sections.      | [portfolio-ui-01.vercel.app](https://portfolio-ui-01.vercel.app/)             |
| [02](portfolio-ui-02/README.md) | [![Vite](https://img.shields.io/badge/Vite-646CFF)](https://vite.dev/) React/Vite, JavaScript, Tailwind CSS     | 3D astronaut portfolio with interactive sections and a contact form.    | [portfolio-ui-02.vercel.app](https://portfolio-ui-02.vercel.app/)           |
| [03](portfolio-ui-03/README.md) | [![Vite](https://img.shields.io/badge/Vite-646CFF)](https://vite.dev/) React/Vite, JavaScript, Tailwind CSS     | 3D portfolio with animation and a contact form.                         | [portfolio-ui-03.vercel.app](https://portfolio-ui-03.vercel.app/)             |
| [04](portfolio-ui-04/README.md) | [![Vite](https://img.shields.io/badge/Vite-646CFF)](https://vite.dev/) React/Vite, JavaScript, Tailwind CSS     | Portfolio with 3D visuals and scroll-triggered animation.               | [portfolio-ui-04.vercel.app](https://portfolio-ui-04.vercel.app/)             |
| [05](portfolio-ui-05/README.md) | [![Vite](https://img.shields.io/badge/Vite-646CFF)](https://vite.dev/) React/Vite, JavaScript, Tailwind CSS     | Dark-themed portfolio with a contact form.                              | [portfolio-ui-05.vercel.app](https://portfolio-ui-05.vercel.app/)             |
| [06](portfolio-ui-06/README.md) | [![Vite](https://img.shields.io/badge/Vite-646CFF)](https://vite.dev/) React/Vite, JavaScript                   | Animated section-based portfolio using mock data.                       | [portfolio-ui-06.vercel.app](https://portfolio-ui-06.vercel.app/)   |
| [07](portfolio-ui-07/README.md) | [![Vite](https://img.shields.io/badge/Vite-646CFF)](https://vite.dev/) React/Vite, JavaScript, Tailwind CSS     | 3D developer portfolio with project showcases and workflow cards.            | [portfolio-ui-07.vercel.app](https://portfolio-ui-07.vercel.app/) |
| [08](portfolio-ui-08/README.md) | [![Next.js](https://img.shields.io/badge/Next.js-black)](https://nextjs.org/) Next.js, TypeScript, Tailwind CSS | Light editorial magazine portfolio with collage and scroll motion.                        | [portfolio-ui-08.vercel.app](https://portfolio-ui-08.vercel.app/)   |
| [09](portfolio-ui-09/README.md) | [![Vite](https://img.shields.io/badge/Vite-646CFF)](https://vite.dev/) React/Vite, JavaScript                   | Retro desktop portfolio with frontend-only contact and newsletter demos. | [portfolio-ui-09.vercel.app](https://portfolio-ui-09.vercel.app/) |
| [10](portfolio-ui-10/README.md) | [![Vite](https://img.shields.io/badge/Vite-646CFF)](https://vite.dev/) React/Vite, JavaScript, Tailwind CSS     | Portfolio with animated cards, experience and contact sections.         | [portfolio-ui-10.vercel.app](https://portfolio-ui-10.vercel.app/) |
| [11](portfolio-ui-11/README.md) | [![Vite](https://img.shields.io/badge/Vite-646CFF)](https://vite.dev/) React/Vite, TypeScript                   | 3D character portfolio with physics and scroll animation.               | [portfolio-ui-11.vercel.app](https://portfolio-ui-11.vercel.app/) |
| [12](portfolio-ui-12/README.md) | [![Next.js](https://img.shields.io/badge/Next.js-black)](https://nextjs.org/) Next.js, TypeScript, Tailwind CSS | Developer portfolio and MDX blog with optional Supabase integration.    | [portfolio-ui-12.vercel.app](https://portfolio-ui-12.vercel.app/) (planned) |
| [13](portfolio-ui-13/README.md) | [![Next.js](https://img.shields.io/badge/Next.js-black)](https://nextjs.org/) Next.js, JavaScript, Tailwind CSS | Creative portfolio with 3D visuals and optional contact integration.    | [portfolio-ui-13.vercel.app](https://portfolio-ui-13.vercel.app/) (planned) |
| [14](portfolio-ui-14/README.md) | [![Next.js](https://img.shields.io/badge/Next.js-black)](https://nextjs.org/) Next.js, TypeScript, Tailwind CSS | Portfolio and MDX blog with dynamic Open Graph images.                  | [portfolio-ui-14.vercel.app](https://portfolio-ui-14.vercel.app/) (planned) |
| [15](portfolio-ui-15/README.md) | [![Next.js](https://img.shields.io/badge/Next.js-black)](https://nextjs.org/) Next.js, TypeScript, Tailwind CSS | Portfolio with blog, theme switching and contact integration.           | [portfolio-ui-15.vercel.app](https://portfolio-ui-15.vercel.app/) (planned) |

The numbered addresses are migration targets. Verify each address and its project before relying on it; availability and deployment are confirmed separately.

---

## How the collection is organized

Each listed `portfolio-ui-*` directory is an independent application; projects are numbered consecutively from 01 through 15. There is no root npm workspace or shared dependency install. The projects use different combinations of JavaScript, TypeScript, Tailwind CSS, Three.js, React Three Fiber, GSAP, and Framer Motion.

```text
portfolio-landing-page-collection/
├── portfolio-ui-01/   # Next.js portfolio and its README
├── portfolio-ui-02/   # Independent Vite portfolio
├── ...
├── portfolio-ui-15/   # Independent Next.js portfolio
├── docs/                     # Collection workflow and deployment guidance
├── .github/workflows/        # GitHub Actions validation
├── SECURITY.md               # Private vulnerability reporting
└── README.md                 # Collection index
```

Individual project READMEs include screenshot links. Start with [Project 01’s walkthrough and screenshots](portfolio-ui-01/README.md).

---

## Run a project

Clone the repository, enter the selected folder, and use the Node version required by its `package.json`. For example, Project 01 specifies Node 26.x:

```bash
git clone https://github.com/arnobt78/Portfolio-Landing-Page-Collection--React-NextJS.git
cd Portfolio-Landing-Page-Collection--React-NextJS/portfolio-ui-01
npm ci
npm run dev
```

The development server prints its local URL. Replace `portfolio-ui-01` with the selected two-digit folder name. Read that project’s README and `.env.example`, if present, for its own scripts and optional integrations. Do not commit credentials.

---

## APIs, data, and deployment

These are independent demos, and their capabilities differ. Project 01 uses local sample data and has no custom API or database. Other projects may contain API routes, optional services, or separate servers; consult their source and README before enabling integrations. Project 09’s contact form is a frontend-only demo and does not send messages.

To deploy a folder on Vercel, import the collection repository as a separate project and set **Root Directory** to that folder, such as `portfolio-ui-01`. The [Vercel monorepo guide](https://vercel.com/docs/monorepos) and [current limits](https://vercel.com/docs/limits) describe Git connections and plan restrictions. The collection’s [migration guide](docs/VERCEL_MIGRATION.md) covers additional project-specific considerations.

---

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidance. Report vulnerabilities privately using [SECURITY.md](SECURITY.md), rather than posting exploit details in public issues.

---

## Keywords

Portfolio, landing page, React, Next.js, Vite, TypeScript, JavaScript, responsive design, frontend learning, WebGL, Three.js, animation, open source, Vercel.

---

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT). Feel free to use, modify, and distribute the code as per the terms of the license. Preserve individual project notices and third-party attribution.

---

## Happy Coding! 🎉

This is an **open-source project** - feel free to use, enhance, and extend this project further!

If you have any questions or want to share your work, reach out via GitHub or my portfolio at [https://www.arnobmahmud.com](https://www.arnobmahmud.com/).
