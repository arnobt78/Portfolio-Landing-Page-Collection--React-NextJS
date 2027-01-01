# C1 security review

- Project 12 polish (REQ-0041–0042): Independent scoped review found no demonstrated new injection or open-redirect issue; the showcase image optimizer allowlist rejects queries and dynamic routes, and a fresh Node 26 audit reports zero advisories. Existing optional integrations retain risks: the public newsletter action has no effective shared rate limit when Loops is configured; Supabase-backed views and reactions can be repeatedly invoked and read-then-write counters can lose concurrent updates. Public OG generation and image optimization remain susceptible to repeated requests. Vercel firewall settings, provider quotas, Supabase RLS and real credentials were not tested or changed. Review production traffic and provider controls before relying on them.

- Project 14 polish (2026-12-29): Independent scoped review found no new blocking issue. The reel uses fixed local artwork and static React content; changed external links include `noopener noreferrer`. A fresh Node 26.15.1 lockfile audit reported zero vulnerabilities. The existing text-splitting utility uses `innerHTML` with currently static content and must not be fed untrusted HTML. Google-hosted fonts and placeholder social destinations remain; production headers, Vercel firewall settings and live traffic were not tested. Node 26.15.1 includes the upstream JSON.parse security fix; Vercel reports its managed Node 26 build and function environments patched.

- Project 13 polish (2026-12-28, REQ-0035–0036): Independent scoped security review found no blocking vulnerability in the changed frontend. Contact validates and updates local demo state without provider calls or storage; the EmailJS dependency and provider environment reads are removed. A fresh Node 26 npm audit found zero vulnerabilities. Existing Google Fonts requests and placeholder Google destinations remain external dependencies; hosting/provider controls and unrelated projects were not assessed.

- Project 12 workshop (2026-12-28, REQ-0034): Independent scoped source review found no blocking security issue. The demo form prevents submission and does not store or transmit input; fixed local assets and links are used, and the EmailJS dependency is removed. A fresh Node 26 npm audit reported zero advisories. Hosting settings, provider accounts and unrelated applications were not assessed.

- Project 11 frontend-only decision (2026-12-28, REQ-0033): Independent review verified that both forms prevent default submission, only update local state and do not read provider configuration or call fetch, XHR, beacon or JSONP. The server, example backend configuration and direct SMTP/provider dependencies were removed. Focused configured-environment tests passed (4 tests); fresh full npm audit reported zero advisories. The earlier SMTP abuse finding below is historical for the removed server. Production hosting remains unverified.

- Projects 09/11 distinct redesigns (2026-12-28): Independent scoped review found no concrete new vulnerability; fresh Node 26 npm audits for both projects reported zero advisories. Project 11's existing optional public contact server has no rate limit, defaults to permissive CORS without an allowlist, and needs effective provider-side abuse controls before enabling SMTP publicly. With a fake transport, five consecutive cross-origin requests each sent successfully; an email containing a newline was rejected. CORS is not a rate limit and does not block non-browser clients. The existing Mailchimp JSONP endpoint must be trusted. Live SMTP, Mailchimp, WAF and hosting controls were not tested.

- Project 10 assets and Project 11 cosmic redesign (2026-12-27): Independent scoped review found no concrete new vulnerability; fresh Node 26 audits reported zero advisories for both projects. Project 11's unchanged public contact API requires deployment-side abuse controls, and its Mailchimp JSONP origin must be trusted. Real provider configuration, delivery and hosting controls were not assessed.

- Project 10 studio (2026-12-27): Independent scoped review found no concrete new vulnerability. Static local assets and a fixed mailto introduce no new API or user-input trust boundary. A fresh Node 26 npm audit reported zero advisories; a targeted diff scan found no high-confidence credential patterns. Hosting/account configuration and unrelated components were not assessed.

- Project 09 ticker (2026-12-27): Independent scoped review found no concrete security issue in the static text and resize lifecycle; no new trust boundary or dependency was added. A fresh Node 26 npm audit reported zero advisories. Hosting configuration and unrelated application code were outside this review.

- Projects 08/09 showcase (2026-12-27): Independent security review found no new concrete blocking issue. Node 26 lockfile audits reported zero vulnerabilities in both projects. Project 09 retains local-only image optimization and its local Space Grotesk font includes its OFL license. Project 08's existing browser-visible EmailJS identifiers still require provider-side abuse controls; live configuration and delivery were not verified.

- Project 08 visual polish (2026-12-26): Independent review found no new concrete blocking security issue. Node 26 lockfile audit reported zero vulnerabilities. The existing EmailJS public configuration depends on provider-side abuse controls; live delivery, provider configuration and external globe/font availability were not tested. No external service or deployment settings were changed.

- Project 08 showcase (2026-12-26): Independent security review found no new concrete blocking issue in the scoped source. Node 26 npm audit reported zero advisories. EmailJS public configuration requires provider-side abuse controls; live configuration and delivery were not verified. Globe images rely on unpkg; provider availability and privacy are external dependencies. No Vercel settings were changed.

- Project 07 hero/contact follow-up (2026-12-23): Scoped review found no new concrete issue; the contact action still encodes an email draft locally and no new service, API or dependency was added. A fresh lockfile audit reported zero advisories and a redacted working-diff secret scan was clear. External email delivery and Vercel account controls were not tested.

- Project 07 visual polish (2026-12-22): Scoped review found no concrete new security issue. The form creates an encoded mailto URL locally and sends no application request; actual email delivery and external services were not tested. A fresh lockfile audit reported zero advisories and a redacted scan of the working diff found no secrets.

- Project 07 final review (2026-12-22): Independent review found no concrete new security issue in the scoped frontend changes. A fresh lockfile audit returned zero findings; a scoped secret scan of tracked changes found no matches. External image availability, Vercel settings and real email delivery were not verified.

- Project 06 follow-up (2026-12-21): independent security review found no concrete new security issue in the motion and navbar changes. A fresh Node 26 lockfile audit reported zero advisories. Optional EmailJS configuration is client-visible; configured provider behavior and live hosting controls were not tested. Existing project links are demo placeholders.

- Project 05 follow-up (2026-12-21): independent security review found no concrete new security issue in the client-side changes. Node 26 dependency audit after removal of react-scroll reported zero findings. Existing social links are demo placeholders; live hosting controls were not independently checked.

- Project 04 follow-up (2026-12-21): independent security review found no new concrete security defect in the client-side motion and fallback changes. A fresh Node 26 lockfile audit reported zero advisories. Optional EmailJS identifiers are browser-visible; configured provider delivery and external provider controls were not tested.

Project 11 contact requests now use bounded input validation, plain-text mail and generic errors; the sender is configured server-side. Clean Node 26 audit reported zero advisories. `CORS_ALLOWED_ORIGINS` can restrict browser origins but defaults to wildcard for compatibility and does not prevent direct requests; no shared/provider rate limit is implemented, so a publicly exposed configured SMTP endpoint needs upstream abuse controls. Mailchimp uses JSONP and its configured HTTPS endpoint must be trusted. Tests used synthetic data and transports, not real services or Vercel settings.

Project 10's clean Node 26 dependency audit reported zero advisories after updates. It is a client-side Vite site without an application API or image optimization endpoint. Project images are fetched directly from Pexels in visitors' browsers; availability and third-party traffic remain external dependencies. No Vercel settings were changed.

Project 09's clean Node 26 audit reported zero vulnerabilities after updates. Its demo API still returns the same static public response; local image optimization is restricted to `/images/**` and quality 75, and requests for external and other local sources returned 400 in local tests. Vercel firewall and deployment settings were not changed.

Project 08 uses browser-visible EmailJS configuration; it must not contain private credentials and does not replace provider-side abuse controls. Missing configuration and mocked provider failure preserve input; no live delivery was tested. Node 26 clean-install audit reported zero advisories. No Vercel firewall settings were changed.

A limited scan of 1,341 Git-eligible text files up to 5 MiB found no high-confidence private-key, AWS access key, GitHub token, or Google API key patterns. This is not an exhaustive secret review. No eligible real `.env` files or generated dependency/build directories were found. No eligible files exceeded 50 MiB.

Before baseline publication, Gitleaks scanned the staged changes and reported two matches. Manual review identified a Spotify image URL and a Vemetric browser tracking token; Vemetric documents that token as public. Neither match was identified as a private credential. This scan is not exhaustive; the existing project 17 tracking integration remains in place.

The user requested closure of GitGuardian incident 27937045 on 2026-11-23. The flagged value is used as a client-visible Vemetric project tracking token, consistent with [Vemetric's integration example](https://vemetric.com/); the provider distinguishes its [private API keys](https://vemetric.com/docs/api/getting-started) from the tracking script. The incident remains open because the available GitGuardian token has scan-only and honeytoken-check scopes, not incident-management permission. Removing the value from the current file would not remove its historical occurrences or classify the incident.

Lockfile-only `npm audit` was attempted on each project. Counts below are advisories reported by npm for that project, including development dependencies; they are not deduplicated across projects. Projects 1–4 reflect their updated lockfiles; most other rows are from the earlier consolidation audit and may have changed. Registry timeouts remain unverified.

| Project | Low | Moderate | High | Critical | Status |
| --- | ---: | ---: | ---: | ---: | --- |
| 1 | 0 | 16 | 21 | 0 | Updated full audit on 2026-11-22; all remaining findings are in the development Vercel CLI tree. Production-only audit reports zero. |
| 2 | 0 | 0 | 0 | 0 | Updated lockfile audit passed on 2026-11-20; original lockfile had 19 advisories |
| 3 | 0 | 0 | 0 | 0 | Updated dependency audit passed on 2026-11-21; original lockfile had 32 advisories |
| 4 | 0 | 0 | 0 | 0 | Updated dependency audit passed on 2026-11-22; original lockfile had 16 advisories. |
| 5 | 0 | 0 | 0 | 0 | Node 26 clean-install audit passed on 2026-11-23 after local dependency updates; deployment not verified. |
| 6 | 0 | 0 | 0 | 0 | Node 26 clean-install audit passed on 2026-11-23 after dependency updates. EmailJS uses public browser configuration; provider-side abuse controls and live delivery were not verified. |
| 7 | 0 | 0 | 0 | 0 | Frontend clean-install audit passed on 2026-11-23. The separate unused Sanity 2 Studio lockfile reported 173 advisories (14 critical, 53 high); its migration was explicitly deferred. Frontend ESLint 8 is end-of-life but retained due to the existing Airbnb configuration's peer range. |
| 8 | 1 | 10 | 14 | 0 | Advisories reported |
| 9 | — | — | — | — | Timed out or audit error |
| 10 | 1 | 3 | 10 | 0 | Advisories reported |
| 11 | — | — | — | — | Timed out or audit error |
| 12 | 1 | 3 | 12 | 0 | Advisories reported |
| 13 | 2 | 2 | 13 | 0 | Advisories reported |
| 14 | 1 | 3 | 11 | 0 | Advisories reported |
| 15 | 2 | 3 | 12 | 0 | Advisories reported |
| 16 | 1 | 5 | 8 | 0 | Advisories reported |
| 17 | 1 | 9 | 12 | 1 | Advisories reported |
| 18 | 1 | 2 | 11 | 1 | Advisories reported |
| 19 | 0 | 6 | 10 | 1 | Advisories reported |
| 20 | 1 | 8 | 18 | 1 | Advisories reported |
| 21 | 1 | 5 | 14 | 1 | Advisories reported |

The CI workflow uses read-only repository permissions and does not deploy. Action execution and dependency lifecycle scripts run code from the checked-in lockfiles; review updates and workflow changes before enabling on a public repository.

Project 2's form no longer logs submitted personal data to the console. Its browser-side EmailJS identifiers are public client configuration; they do not provide a server-side abuse boundary. Contact success and failure were tested with mocked requests, not live delivery. A zero-advisory audit is not a guarantee that the application or its integrations are secure.

Project 3's scoped override updates Drei's UUID dependency to 11.1.1, outside Drei's declared major range; Drei's installed code uses the named v4 API and the project does not directly use its Cloud component. Clean install, peer checks, build and limited browser checks passed; reassess the override when upgrading the 3D stack. Its EmailJS failure path no longer logs errors and restores the submit button even if configuration is missing. Email delivery was mocked.

Project 1's Vercel CLI is a development dependency. The remaining advisories are in its optional fallback dependency tree, which the lockfile restricts to platforms other than macOS and Linux; the native CLI is used on the tested macOS environment. Audits excluding development dependencies or optional dependencies each reported zero; the full lockfile audit still reported 21 high and 16 moderate findings. Its scoped `@vercel/container` tar override selects a patched 7.5.x release outside the package's exact pin; the CLI version command passed, but the fallback container extraction path was not exercised. Reassess the override and remaining CLI advisories on future upgrades. Project 4's EmailJS failures no longer log response details and preserve entered values; tests mocked requests and did not verify live delivery.


Project 12: npm audit reports zero advisories after its upgrade. EmailJS identifiers in Vite environment variables are public browser configuration, not secrets; configure allowed origins and usage limits with the provider before enabling delivery. Live service restrictions and production deployment are unverified. No API, SSR, or Next.js image optimizer was found.


Project 13: npm audit reports zero advisories after modernization. EmailJS VITE identifiers are browser-visible and must not contain secrets; allowed origins and provider usage controls require separate configuration and were not verified. Contact submissions were mocked and production settings were not changed. The project contains no application API or Next.js image optimizer.


Project 14: Node 26 npm audit reports zero advisories after dependency updates. The application is a static frontend with no repository API or Next.js image optimizer. Model, encrypted asset, local decoder and LFS pointer were preserved; the client-side model decryption mechanism does not constitute secret protection. Deployment settings and external assets were not verified.

Project 14 independent security review identified no new backend or server-side credential surface. Post-load graphics failure and motion-preference handling were corrected and retested; browser-side model decryption remains an obfuscation mechanism, not confidentiality.

Project 15: Independent review found a static frontend with no repository API, authentication or Next.js image optimizer. Node 26 full and production npm audits report zero vulnerabilities after removing an obsolete minimatch override; the baseline had 17 findings. External new-tab links use noopener and noreferrer. Live Vercel settings, headers and traffic were not verified or changed.

Project 16: Independent review found no repository API or Next.js image optimizer. Full and production npm audits report zero vulnerabilities. EmailJS uses browser-visible public configuration; provider origin restrictions, quotas and live delivery remain unverified. A stalled SDK request may leave the form pending; automatically retrying could send a duplicate message. Live Vercel firewall and response headers were not inspected or changed. The ignored local environment file was preserved.

Project 17: The hardcoded browser-visible Vemetric token was removed from the current layout; analytics now requires optional public configuration. Historical Git occurrences and GitGuardian incident 27937045 remain unclassified. Full npm audit reports zero vulnerabilities after scoped overrides for Velite's sharp and the typography plugin's selector parser; the sharp override crosses Velite's declared version range. OG and OAuth inputs are bounded and validated, service-role helpers are server-only, middleware excludes static assets, and optimizer paths are restricted. Independent review notes public counter/reaction actions remain vulnerable to abuse, unsigned-cookie manipulation and lost concurrent updates; the dynamic OG endpoint and newsletter action remain publicly callable without verified provider rate controls. Database policies, atomic RPCs, live providers and deployed Vercel settings were not verified or changed.

Project 18: The full npm audit reports zero vulnerabilities. The contact form sends only when its public Web3Forms key is configured; no live submission was made in testing. The image optimizer accepts the configured local image patterns and quality and rejects tested remote and unrelated paths; this does not constitute rate limiting. Provider restrictions and deployed Vercel firewall settings were not checked or changed.

Project 18 independent review: a stalled contact request now times out and restores the form without retrying; the visitor is warned that the provider may still have accepted it. Provider-side abuse controls remain outside the repository.

Project 19: the full npm audit reports zero advisories after upgrades. The contact form remains demo-only and sends no messages. The Next.js optimizer is limited to static imported images and quality 75; tested remote and PDF inputs were rejected. This is not rate limiting. The external HDR dependency was replaced with local scene lights, while remote About statistics retain a local error fallback. No deployed Vercel settings were inspected or changed.

Project 19 final follow-up: the demo form is hidden without JavaScript to prevent native GET submission of contact fields; a mail link is shown instead. Project links opened in a new tab use noopener and noreferrer. The full npm audit reported zero advisories on Node 26.13.1. External service and deployed firewall controls remain unverified.

Project 20: npm audit reports zero advisories after updates. Scoped MDX UUID and TOML overrides and the minimatch override cross upstream major-version declarations; relevant API smoke tests, MDX generation, lint and build passed, but less-used APIs remain unverified. The project has no next/image consumers, so optimizer local and remote inputs are denied; this is not rate limiting. Known Open Graph images are generated using checked-in assets and unknown post preview routes return 404. Live Vercel firewall and deployment behavior were not inspected. Dedicated security review remains separate.

Project 20 independent review: no significant exploitable issue was identified in the examined source-controlled MDX, JSON-LD, optimizer restrictions or generated social images. Shiki escaped a synthetic HTML payload; TOML, UUID and minimatch smoke checks passed. MDX is trusted repository code, not a sandbox for untrusted authors. Cross-major overrides, unsupported ESLint 9 and unverified Vercel controls remain as above.

Project 21: full npm audit reports zero advisories after dependency updates, without overrides. The contact form retains its existing public Formspree endpoint; browser tests mocked requests and provider restrictions were not verified. Dashboard data is browser-local demo data, not authenticated server storage. The optimizer is limited to used local image paths and tested invalid inputs were rejected; this is not rate limiting. Duplicate public robots/sitemap files and the catch-all rewrite were removed in favor of Next.js routes. Live Vercel routing, firewall and provider behavior were not verified. Dedicated security review remains separate.

Project 21 independent security review found no significant exploitable issue in the inspected implementation; lockfile audit reported zero advisories. The Formspree integration sends real requests and its ownership, provider restrictions and live delivery are unverified. Blog HTML is trusted checked-in content; the dashboard is local demo storage rather than authenticated administration. robots.txt and optimizer restrictions are not rate limiting. Common credential-pattern scans of the three user-requested instruction files found no matches; this does not establish the absence of all sensitive information.

Project 21 PR review follow-up: cooperating dashboard tabs use Web Locks to serialize each collection write, with conflict feedback. This browser-local demo has no authenticated server or cross-device concurrency protection; old/noncooperating tabs and browsers without Web Locks are outside that guarantee.
# Collection dependency checkpoint — 2026-12-04

Fresh Node 26 audits report zero findings for frontend projects 02–21. Project 01's updated Vercel CLI still has 20 transitive findings (10 high and 10 moderate); its build passed, but the complete dependency tree is not audit-clean. The separate Sanity Studio's migration reduced its earlier 173 findings to 17 (3 high and 14 moderate), with no critical findings reported. Further compatible upstream fixes and verification are required; audit counts alone do not establish deployed exploitability. Optional integrations and live provider behavior were not tested.

Collection audit update (2026-12-04): fresh Node 26 lockfile audits report six high findings in Project 01 Vercel CLI fallback dependencies and zero findings in frontend projects 02–21 and the separate Project 07 Studio. Project 01 uses scoped cross-major overrides in the Vercel CLI fallback tree; Independent review found tar 8 incompatible with three fallback consumers; the unsafe tar overrides were removed. Native CLI help/version, simulated Linux install, targeted glob, minimatch and undici checks passed; real deployment and every fallback path remain unverified. The Studio uses scoped minimatch 10→11 and tar 7→8 overrides; clean install, dependency tree, CLI help, schema validation, build and targeted API checks passed. These checks do not prove every optional tooling path, actual FreeBSD operation, live Vercel deployment or live Sanity behavior. The Studio schema warning remains to preserve existing standalone and embedded content.

Collection audit recheck (2026-12-05): Project 01 full audit reports six high findings in tar 7 used by Vercel CLI fallback dependencies; its production-only audit is clear. A newly reported minimatch finding was removed with a compatible lockfile update. Current tar 8 does not support the exact stream, callback and synchronous extraction interfaces used by three CLI dependencies, so the incompatible overrides were removed. Projects 02–21 and the standalone Studio last reported zero findings in full audits.

Collection audit update (2026-12-05): after a scoped @vercel/fun 1.3.6→1.4.1 update, fresh full audits report five high findings in Project 01 fallback CLI tar dependencies and zero in projects 02–21 and the separate Studio. Node/Python streamed extraction, symlink preservation and escape rejection, a native provider lifecycle fixture, clean install, lint and build passed in isolated testing; a live Vercel deployment and other fallback paths remain unverified. Projects 07 and 08 use a flat-cache 3→4 override to remove vulnerable glob 7; npm ci, lint with cache, build and the parent cache API were checked independently. The Studio schema warning remains because changing the shared document type would orphan existing embedded values or hide standalone documents.

Independent security recheck (2026-12-05): fresh full lockfile audits report five high findings for Project 01 in CLI fallback tar 7.5.24 and zero for projects 02–21 and Studio; Project 01 production-only audit is zero. npm-suggested Vercel 68.3.0 retained five high findings in an isolated lockfile audit. Independent testing confirmed tar 8.1.3 does not preserve the fallback consumers’ streaming and synchronous extraction interfaces. Default demo contact paths were inspected and do not send data to external providers without configuration. Scoped Studio and frontend lint tooling overrides are cross-major and have targeted, not exhaustive, compatibility evidence. No service accounts or live deployment were tested.

Project 17 follow-up security review (2026-12-05): an independent reviewer found no new actionable issue in the MDX component reuse or shared same-origin preview-manifest subscription. Compiled MDX remains trusted repository code, not a sandbox for user-authored content; preview links retain noopener/noreferrer. Live provider-backed reactions remain untested. Project 01 full audit still reports five high CLI fallback findings and the Studio content-model warning remains; the previously approved zero-audit release gate remains open.

Collection security final local recheck (2026-12-06): all 21 frontend lockfiles and the separate Studio report zero findings in fresh full audits. Project 01 no longer includes the optional local Vercel CLI or its vulnerable fallback dependencies; this was not replaced by an untracked npx install. Independent clean-install and dependency-tree checks passed. Scoped major overrides retained in the Studio and Projects 07–08 have targeted compatibility checks, not exhaustive upstream coverage. The Studio schema preserves embedded legacy values but intentionally no longer exposes standalone `workExperience` editing; stored records were not deleted. No live services or deployment were tested.


Project 06 animation follow-up (2026-12-21): independent review found no new concrete security issue in the scoped animation changes. A fresh Node 26 lockfile audit reported zero advisories. Existing optional EmailJS configuration and external provider delivery were not tested.


Project 06 badge and carousel follow-up (2026-12-22): independent source review found no new security issue; a fresh Node 26 lockfile audit reported zero advisories and a diff secret scan found no matches. Existing configured email delivery remains untested.


Project 06 testimonial refinement (2026-12-22): independent review found no new security issue; a fresh Node 26 lockfile audit reported zero advisories. External avatar and email providers were not reviewed live.

- Project 12 refinement (REQ-0043): Independent review found no new blocking security issue; fresh lockfile audit found zero vulnerabilities. Existing optional Loops, Supabase counter and public image/OG resource-abuse risks remain. Provider settings, RLS, firewall and real delivery were not tested.

- Project 13 fantasy polish (REQ-0044): Independent review found no new blocking issue. Fresh lockfile audit found zero vulnerabilities; contact remains demo-only. Optional live image providers receive normal browser request metadata. Existing image-optimization resource-abuse risk remains; production firewall and provider settings were not tested or changed.
