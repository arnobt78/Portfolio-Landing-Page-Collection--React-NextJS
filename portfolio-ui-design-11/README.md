# Portfolio UI Design 11

A responsive React and Vite portfolio demo with a cosmic editorial design, concept projects, a manual image reel, GSAP scroll animation and a deferred Three.js scene. The projects and testimonials are illustrative examples, not claims about delivered work or client endorsements.

The existing deployment is [portfolio-ui-11.vercel.app](https://portfolio-ui-11.vercel.app/). Local changes are not live until deployed.

## Run and verify

Use Node 26, then run `npm ci`, `npm run dev`, `npm run lint`, `npm test` and `npm run build`. The Vercel frontend root is `portfolio-ui-design-11`, with `npm run build` and `dist` output. This is a client-rendered single page; hash navigation works without a server-side router.

## Contact and newsletter

The contact form sends to the explicitly configured `VITE_CONTACT_API_URL`; without it, the form clearly reports that the message was not sent or stored. The optional Express/Nodemailer server is started separately using `npm run server` and requires the server-only values shown in `.env.example`. The Vite frontend deployment does not automatically deploy that server. A public contact API requires appropriate provider-side abuse controls and a deliberate CORS configuration; see `docs/VERCEL_PRODUCTION_GUARDRAILS.md`.

The newsletter uses the existing Mailchimp integration when `VITE_MAILCHIMP_URL`, `VITE_MAILCHIMP_U` and `VITE_MAILCHIMP_ID` are configured. Otherwise it reports demo mode. Vite variables are public; Mailchimp uses JSONP, so its configured URL must be a trusted HTTPS provider endpoint. Never put private credentials in client-visible variables.

## Motion and assets

Original local artwork is accompanied by an eight-second silent loop procedurally animated from it and a small decorative GIF. Video and the 3D scene stop offscreen and in hidden tabs; reduced motion and data saver use still artwork. The 3D scene and GSAP are deferred; the poster remains if WebGL or animation code fails. The moving text has a pause control. Local Space Grotesk is distributed under the SIL Open Font License at `public/fonts/space-grotesk/OFL.txt`.

Test real SMTP delivery, Mailchimp, physical devices, accessibility tools and hosting settings in the intended environment before relying on them. Do not send real test messages without authorization.
