# C1 requirements

| ID | Requirement | Evidence / acceptance |
| --- | --- | --- |
| REQ-0001 | Preserve the 21 independent applications and their existing working files, including uncommitted changes. | Compare the saved working-tree inventory before and after cleanup; investigate missing LFS content. |
| REQ-0002 | Preserve local Git history and remove only approved nested metadata after verified backup and explicit approval. | Verify backups and approved targets; confirm no nested repositories remain and one root repository exists. |
| REQ-0003 | Initialize a simple root collection and accurately document projects, licensing, setup, security, and contribution practices. | Review root files against actual projects and license texts; no shared application tooling by default. |
| REQ-0004 | Exclude secrets and generated files from the root repository without excluding legitimate source or lockfiles. | Test ignore rules and inspect prospective staged contents without revealing secrets. |
| REQ-0005 | Validate available project scripts and use minimal non-deploying CI only when safe. | Record commands, outcomes, and skipped checks; separately approve dependency installation. |
| REQ-0006 | Record Agile V state, risks, decisions, traceability, and durable human gates. | Maintain state and checkpoint records; gate implementation and Git cleanup as required. |
| REQ-0007 | Assess and upgrade each project's dependencies to secure, compatible stable versions without intentional behavior loss. | Per-project before/after dependency, advisory, install and regression evidence; record unresolved incompatibilities. |
| REQ-0008 | Validate each project on Node 26 and select Node 24 only where Node 26 is incompatible. | Node version, install, available lint, tests, type checks, build and applicable runtime evidence for each project; align CI with validated versions. |
| REQ-0009 | Assess applicable Vercel production guardrails and security risks without imposing speculative restrictions or degrading normal behavior. | Per-project route, image, integration and security review; preserve external settings and document unverified platform behavior. |
| REQ-0010 | Improve Project 04's hero and navigation entrance while preserving existing section animations and accessible reduced-motion behavior. | Check desktop and mobile rendering, navigation, motion preference, and content visibility when scripts or effects fail. |
| REQ-0011 | Slowly rotate Project 04's hero room, pause during pointer hover or touch interaction, and preserve manual orbit and existing zoom constraints. | Check rotation and pause/resume, drag and touch, visibility changes, and reduced motion. |
| REQ-0012 | Investigate Project 04's Three.js clock and shadow warnings and apply only compatible, behavior-preserving remedies. | Trace warnings to their actual sources; test shadow appearance and record unresolved upstream warnings without suppressing them. |
| REQ-0013 | Refine Project 05's responsive typography and coordinated scroll-driven motion while preserving its style, navigation, marquee, 3D scene, and accessible reduced-motion behavior. | Validate sections and interactions at desktop and mobile sizes, including reduced motion and disabled or failed effects. |
| REQ-0014 | Record Project 05's user-reported live URL and verify deployment readiness without changing existing deployment settings. | Review documentation and build configuration; run applicable Node 26 checks and report live-deployment limits. |
| REQ-0015 | Refine Project 06 with coordinated, replayable viewport reveals and a borderless scrolled navbar while preserving reduced-motion behavior and existing interactions. | Verify desktop/mobile scrolling, re-entry, keyboard focus, reduced motion, navigation, carousel and contact. |
| REQ-0016 | Document Project 06's user-reported live URL and actual no-configuration contact behavior. | Review the root and project READMEs against source and applicable deployment configuration. |
| REQ-0017 | Refine Project 06's viewport fades and sequence the existing hero badges after the image entrance. | Verify re-entry, image/badge timing, focus visibility and reduced-motion/API fallbacks. |
| REQ-0018 | Add accessible, pausable testimonial rotation and scroll-responsive experience timeline feedback. | Verify carousel controls, pause conditions, reduced motion, timeline progression and reverse scrolling. |

| REQ-0019 | Refine Project 07 frontend motion and hero with local fonts and fictional generated portraits. | Verify desktop/mobile, reduced motion and unavailable-observer behavior. |
| REQ-0020 | Add pausable automatic portfolio filters and testimonials, preserving a manual filter selection until section exit. | Verify timers, manual controls, hover, keyboard, touch and visibility. |
| REQ-0021 | Replace the non-delivering demo form with email and phone links and record the user-reported live URL. | Verify hrefs, frontend build configuration and documentation. |

| REQ-0022 | Refine Project 08 viewport motion and restrained parallax, preserving accessible motion preferences and interaction. | Check desktop/mobile scrolling, re-entry, reduced motion, API fallbacks and existing interactive scenes. |
| REQ-0023 | Present Project 08 showcase content accurately and assess Vercel readiness. | Review visible sample content and Node/build/deployment guidance; record deployment and verification limits. |
