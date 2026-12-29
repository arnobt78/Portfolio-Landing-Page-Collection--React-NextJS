# Portfolio UI 06 - React, Vite, JavaScript, TailwindCSS Frontend Project

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19.3.1-blue)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3.8-green)](https://vite.dev/)
[![SASS](https://img.shields.io/badge/SASS-1.108.2-cc6699)](https://sass-lang.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-14.14.0-purple)](https://www.framer.com/motion/)

A single-page portfolio template built with **React** and **Vite**, featuring smooth animations, section-based layout, and mock data so you can run and deploy without any backend. Use it as a learning resource, a starter for your own portfolio, or a reference for React patterns, HOCs, and Framer Motion.

- **Target demo URL:** [https://portfolio-ui-06.vercel.app/](https://portfolio-ui-06.vercel.app/)

![Screenshot 2026-03-07 at 11 51 53](https://github.com/user-attachments/assets/e4e88aea-4ff8-4ead-82d9-bf39f6c99a0e)
![Screenshot 2026-03-07 at 11 52 10](https://github.com/user-attachments/assets/a42090a7-c9a7-4415-bd89-0173c6c9c3e2)
![Screenshot 2026-03-07 at 11 52 21](https://github.com/user-attachments/assets/a3d06947-5293-4af5-9395-b71c2820e727)
![Screenshot 2026-03-07 at 11 52 34](https://github.com/user-attachments/assets/03351620-f1a1-47f3-8db7-82a9d59f452c)
![Screenshot 2026-03-07 at 11 52 46](https://github.com/user-attachments/assets/86f9de87-dca4-49ca-b247-65dd415520cf)
![Screenshot 2026-03-07 at 11 52 57](https://github.com/user-attachments/assets/3a407b9e-5c50-4189-a79d-4bbf79b4f219)

## Table of Contents

- [Overview](#overview)
- [Tech Stack & Keywords](#tech-stack--keywords)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [How the Project Works](#how-the-project-works)
- [Components & Reuse](#components--reuse)
- [Data Layer & API](#data-layer--api)
- [Features & Functionalities](#features--functionalities)
- [Backend & Deployment](#backend--deployment)
- [Code Snippets](#code-snippets)
- [Keywords](#keywords)
- [Conclusion](#conclusion)
- [License](#license)

---

## Overview

This is a **React + Vite** frontend project (not Create React App). It is a one-page portfolio with sections: **Header**, **About**, **Work** (portfolio with filters), **Skills & Experience**, **Testimonials**, and **Contact**. All content is driven by **mock data** in `src/mockData.js`, so no CMS or API is required to run or deploy. The app uses **Framer Motion** for animations, **SASS** for styling, and a small **wrapper** layer (HOCs) for shared layout and section IDs used by the navbar and navigation dots.

---

## Tech Stack & Keywords

| Category      | Technologies / Terms                 |
| ------------- | ------------------------------------ |
| **Framework** | React 19, Vite 8                     |
| **Styling**   | SASS (SCSS)                          |
| **Animation** | Framer Motion                        |
| **Icons**     | react-icons                          |
| **Data**      | In-memory mock (no backend required) |
| **Linting**   | ESLint (Airbnb + React)              |
| **Deploy**    | Vercel (output: `dist`)              |

**Keywords:** portfolio, React, Vite, single-page, mock data, Framer Motion, SASS, HOC, section navigation, email links, testimonials, skills, works filter.

---

## Project Structure

```bash
portfolio-ui-06/
├── index.html              # Vite entry HTML (root)
├── vite.config.mjs         # Vite + React plugin config
├── vercel.json             # Vercel: framework, buildCommand, outputDirectory
├── package.json
├── .env.example             # Optional env vars (see Environment Variables)
├── public/
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── index.js             # React root (createRoot, StrictMode)
│   ├── index.css            # Global styles
│   ├── App.js               # Main app: Navbar + section containers
│   ├── App.scss
│   ├── client.js            # Data client: mock fetch and urlFor (no Sanity in bundle)
│   ├── mockData.js          # All section data (abouts, works, skills, experiences, testimonials, brands)
│   ├── constants/
│   │   ├── index.js
│   │   └── images.js        # Static asset imports (logos, icons, placeholders)
│   ├── components/         # Reusable UI
│   │   ├── Navbar
│   │   ├── SocialMedia
│   │   └── NavigationDots
│   ├── container/           # Section screens (wrapped with AppWrap / MotionWrap)
│   │   ├── Header
│   │   ├── About
│   │   ├── Work
│   │   ├── Skills
│   │   ├── Testimonial
│   │   └── Footer
│   └── wrapper/
│       ├── AppWrap.js       # HOC: layout + SocialMedia + NavigationDots + section id
│       ├── MotionWrap.js    # HOC: shared section layout classes
│       └── index.js
└── backend-sanity-portfolio/  # Optional Sanity CMS schemas (not used by app at runtime)
```

---

## Getting Started

### Prerequisites

- **Node.js** 26.x (see `engines` in `package.json`)

### Install & Run

```bash
# Clone the repository (if needed)
git clone https://github.com/arnobt78/Portfolio-Landing-Page-Collection--React-NextJS.git
cd Portfolio-Landing-Page-Collection--React-NextJS/portfolio-ui-06

# Install dependencies
npm install

# Start development server (Vite)
npm run dev
```

Open **<http://localhost:5173>** (or the URL Vite prints).

### Build & Preview

```bash
# Production build (output in dist/)
npm run build

# Preview production build locally
npm run preview
```

### Lint

```bash
npm run lint        # Check only
npm run lint:fix    # Auto-fix where possible
```

---

## Environment Variables

The app runs **without any environment variables**. All content comes from `src/mockData.js`.

The current frontend has no Sanity connection; setting environment variables does not enable one. A real integration requires implementation and its own security review. Never place a private token in a `VITE_*` variable: those values can be exposed in the client bundle.

For **Vercel**, the mock frontend needs no environment variables. Build command is `npm run build`, output directory is `dist` (see `vercel.json`).

---

## How the Project Works

1. **Entry:** `index.html` loads `/src/index.js` as a module. `index.js` renders `<App />` into `#root` with `ReactDOM.createRoot` and `StrictMode`.

2. **App:** `App.js` renders a fixed `Navbar` and then the section components in order: `Header`, `About`, `Work`, `Skills`, `Testimonial`, `Footer`. Each section is a **container** that may be wrapped by `AppWrap` and/or `MotionWrap`.

3. **Navigation:** The Navbar and `NavigationDots` use anchor links `#home`, `#about`, `#work`, `#skills`, `#testimonial`, `#contact`. These IDs are set by `AppWrap(Component, idName, classNames)` on the wrapper div.

4. **Data:** Containers call the mock `client.fetch(query)`; it does not make an HTTP request. Some demo images are loaded from external hosts; the Poppins font and hero portraits are local. `urlFor(source)` returns `source` unchanged.

5. **Styling:** Global and section-specific SCSS are imported in `App.js` and in each container/component. BEM-like class names (`app__section-element`) are used for scoping.

6. **Animations:** Framer Motion is used for scroll-in and hover effects. `Reveal` adds coordinated viewport entrances, and automatic motion respects reduced-motion preferences.

---

## Components & Reuse

### Navbar (`src/components/Navbar/Navbar.jsx`)

- Desktop: logo + horizontal links (`#home`, `#about`, `#work`, `#skills`, `#contact`).
- Mobile: hamburger menu that toggles a slide-in list of the same links.
- **Reuse:** Import `Navbar`, place at top of your layout. Ensure your section wrapper divs have matching `id`s (e.g. `id="about"`).

### SocialMedia (`src/components/SocialMedia.jsx`)

- Renders Twitter, Facebook, Instagram icons (no links by default).
- **Reuse:** Replace icons or add `href` in each wrapper. Used inside `AppWrap` on the right side of sections.

### NavigationDots (`src/components/NavigationDots.jsx`)

- Vertical dots for `home`, `about`, `work`, `skills`, `testimonial`, `contact`. Active dot is highlighted via `active` prop.
- **Reuse:** `<NavigationDots active={currentSectionId} />`. Ensure section IDs match the dot keys.

### AppWrap (HOC) (`src/wrapper/AppWrap.js`)

- Wraps a section with: outer div `id={idName}`, `SocialMedia`, inner wrapper with `Component` and a copyright block, and `NavigationDots`.
- **Reuse:** `export default AppWrap(YourSection, 'section-id', 'optional-classNames');`

### MotionWrap (HOC) (`src/wrapper/MotionWrap.js`)

- Wraps a component with shared section classes; `Reveal` handles individual viewport entrances.
- **Reuse:** `export default AppWrap(MotionWrap(YourSection, 'classNames'), 'id', 'wrapperClass');`

### Containers (Header, About, Work, Skills, Testimonial, Footer)

- Each fetches its data (or uses static content) and renders one section. They are composed with `AppWrap` and often `MotionWrap`.
- **Reuse:** Copy a container folder (e.g. `About`), change the `client.fetch` query or replace with local state, and register it in `App.js` and in `container/index.js`. Add a corresponding nav link and dot in `Navbar` and `NavigationDots`.

---

## Data Layer & API

There are **no external API endpoints**. The app uses an in-memory data layer in `src/client.js`:

- **`client.fetch(query)`** — Returns a Promise that resolves with mock arrays keyed by query content (e.g. `abouts`, `works`, `skills`, `experiences`, `testimonials`, `brands`). Query format is Sanity-style (`*[_type == "abouts"]`) but not executed; the client only checks `query.includes('abouts')` etc.

- **`urlFor(source)`** — Returns `source` unchanged. Kept so that components can pass image references that would later be resolved by a Sanity image URL builder if you plug one in.

Data lives in **`src/mockData.js`**: `mockAbouts`, `mockWorks`, `mockSkills`, `mockExperiences`, `mockTestimonials`, `mockBrands`. Edit this file to change portfolio content without touching the backend.

---

## Features & Functionalities

| Feature                    | Where                  | Description                                                                                                                                                |
| -------------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Single-page navigation** | Navbar, NavigationDots | Anchor links to sections by `id`.                                                                                                                          |
| **Responsive navbar**      | Navbar                 | Hamburger menu on small screens; slide-in list.                                                                                                            |
| **Header**                 | Header                 | Intro line, rotating roles, locally generated fictional portraits and floating tech circles.                                                                                              |
| **About**                  | About                  | Cards (title, description, image) from mock `abouts`.                                                                                                      |
| **Work / Portfolio**       | Work                   | Grid of projects; filter by **All**, **UI/UX**, **Web App**, **Mobile App**, **React JS**. Automatic cycling pauses after manual selection until the section leaves view. Each item: image, title, description, tag, links (view / code). |
| **Skills & Experience**    | Skills                 | List of skills (icon, name) and timeline of experiences (year, works with name, company); tooltips on work items via `react-tooltip`.                      |
| **Testimonials**           | Testimonial            | Four-second rotation pauses on hover or keyboard focus; previous and next buttons remain available. Reduced motion disables autoplay.                                                                                           |
| **Contact**                | Footer                 | Email and phone links open the visitor’s own apps. The contact form opens a prefilled email draft; the visitor must send it from their email app. The site does not send or store messages. |
| **Animations**             | Framer Motion          | Scroll-in and hover effects in sections and cards.                                                                                                         |
| **SEO**                    | index.html             | Meta title, description, author, keywords, Open Graph, Twitter Card, canonical URL.                                                                        |

---

## Backend & Deployment

- **Backend:** None required. The app is frontend-only and uses mock data. The optional `backend-sanity-portfolio/` folder contains a separate Sanity Studio; the running frontend does not call it.

- **Deployment (Vercel):**
  - Build: `npm run build`
  - Output: `dist`
  - Config: `vercel.json` sets `framework`, `buildCommand`, and `outputDirectory`. No env vars are required for the current mock setup.

---

## Code Snippets

### Using the data client in a container

```jsx
import { client, urlFor } from "../../client";

useEffect(() => {
  client.fetch('*[_type == "abouts"]').then((data) => {
    setAbouts(data);
  });
}, []);

// Render: urlFor(item.imgUrl) for image src
```

### Wrapping a section with AppWrap and MotionWrap

```jsx
import { AppWrap, MotionWrap } from '../../wrapper';

const MySection = () => ( /* ... */ );

export default AppWrap(
  MotionWrap(MySection, 'app__mysection'),
  'mysection',
  'app__whitebg',
);
```

### Adding a new nav item

In **Navbar** and **NavigationDots**, add the same id to the list (e.g. `'mysection'`). In the container, use `AppWrap(Component, 'mysection', ...)` so the section has `id="mysection"`.

---

## Keywords

portfolio, React, Vite, single-page application, mock data, Framer Motion, SASS, HOC, section navigation, email links, testimonials, skills, works filter, frontend, developer portfolio, open source, headless CMS, Sanity.

---

## Conclusion

This project is a **React + Vite** portfolio template with **mock data**, **Framer Motion**, and **SASS**. It shows how to structure a single-page app with section-based navigation, HOCs for layout and animation, and a simple data client that can be swapped later for a real API. Use it to learn React patterns, to build your own portfolio, or to reuse components and wrappers in other projects.

---

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT). Feel free to use, modify, and distribute the code as per the terms of the license.

## Happy Coding! 🎉

This is an **open-source project** - feel free to use, enhance, and extend this project further!

If you have any questions or want to share your work, reach out via GitHub or my portfolio at [https://www.arnobmahmud.com](https://www.arnobmahmud.com).

**Enjoy building and learning!** 🚀

Thank you! 😊
