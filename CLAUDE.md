# alangoncalves.com

The new personal site of Alan Gonçalves, AI Engineer. It replaces the placeholder live at alangoncalves.com, which is deployed from another repository. Not part of the pack.

How to work with Alan and the identity summary are in `../CLAUDE.md`. The brand book is `../design-system/README.md`: follow it exactly. Read both, then `content/site-content.md`, before writing any code.

## Pages

Home, one case-study page per Work project, CV (page plus downloadable PDF, `content/alan-goncalves-cv.pdf`), 404.

The home is one page (decided 2026-12-09): hero, credentials, Work and Contact. The menu is WORK · CV · CONTACT; WORK and CONTACT are anchors on the home, CV is its own page.

- No About page: the home already says who, what and where, and the rest of an About (bio, experience, skills, languages) is the CV.
- No Notes page for now: the only finished item is the SAA-C03 study notes, already public on GitHub, and the certifications already show on the home. Notes come back, on the home and in the menu, when there is engineering writing of Alan's (or the visual study guides), under a name that fits it.

Plus: the favicon set (`favicon-32.png`, `favicon-180.png`), Open Graph / social preview images for every page in the identity, a light/dark toggle (dark by default, light opt-in, never from the OS setting), responsive down to phone width, fast and static. Everything on the site is in English.

## Content

- Content comes only from `content/site-content.md` and from Alan. Never invent projects, numbers, dates or claims.
- The pack projects (twenty-one-clues, ego-death-sudoku, houdini-solitaire, mutual-or-not, stop) never appear on the site.
- Wording decided 2026-12-09 (Alan applies worldwide, mostly outside the US and Canada): the page and PDF are "CV", not "Resume". The title is "AI Engineer", not "Applied AI Engineer": same work, the market's general name, and at AI labs "Applied AI" names a customer-facing role; "Applied" stays visible in the degree. The degree is "APPLIED AI DEGREE · PUCPR · 2025": never "Bachelor's" (not confirmed), never "Technologist" or "Undergraduate". The specialization is "POSTGRAD IN AI & DATA SCIENCE · PUCPR · IN PROGRESS". Under the name: "5× AWS CERTIFIED" large with the five AWS certifications as tags; beside it the degree, the postgrad, then "3 YEARS IN BACKEND AND AI". The AWS count comes from the certifications data, so it grows when one is added.
- Ask Alan before: putting his phone number on the site, describing any GFT or client work beyond the CV text, featuring a repo, changing the domain or Vercel settings.

## Design system

Copy what the site uses from `../design-system/` into `public/`, keeping its layout (`tokens.css` next to `fonts/` and `assets/`), as the README's "How a project uses it" says. `../design-system/` wins over the copy here.

## Stack

Next.js (decided 2026-12-09, after first choosing Astro): Alan wants the React experience and a base for interactive pieces later (an AI demo with streaming). Work case studies in MDX, plain CSS on `tokens.css`, deployed on Vercel.

The project runs Next.js 16.5, newer than what Claude was trained on: `AGENTS.md` (written by `next dev`) says to read the matching guide in `node_modules/next/dist/docs/` before writing code. Do that. The generated `next.config.ts` turns on `cacheComponents` and `partialPrefetching`.

Branches: one branch per step (`feat/...`, `fix/...`, `docs/...`) merged into `develop`; `develop` into `main` with `--no-ff` only to release, because a push to `main` deploys the live site (the Vercel project behind alangoncalves.com reads this repo since 2026-12-09, production branch `main`). Ask Alan before any push.

Alan is learning React and Next.js through this site: explain every step as it is done (what the file or command is, why it is there, how it fits), in plain terms, before moving on.

## Open decisions (bring visual options)

1. Stack: decided, Next.js (above).
2. Home layout: direction A, the poster hero (giant signature, selected work right below), chosen 2026-12-09 over an editorial "newspaper" page and a fixed left column. Background: the toner texture over the whole page, scrolling with the content (`.page` in `tokens.css`), chosen over the texture in the cover block only. Hero (decided 2026-12-09, option H1 of seven): one small mono line on top, `/// AI ENGINEER · LLMS · AI AGENTS · RAG · PYTHON` on the left (the role brighter) and `CURITIBA, BRAZIL · UTC−3` on the right; the stacked signature below; the text beside ALAN: "I build LLM applications: agent workflows, RAG over internal knowledge, and the tracing that shows what every call costs and how long it takes." On the home the header shows only the star (the name is right below); other pages show star and name. Alan will still change texts and positions in it.
3. Which projects to feature, and in what order. Decided 2026-12-09: Work always shows three cards, and a slot without a project shows a Coming soon card; the first card is the AI Operations Platform, and 02 and 03 are Coming soon for now (the Dynatrace dashboard has no card). The section title is "/// WORK", the same word as the menu item. A Coming soon card is a filled card like the others, the label "0N · NEXT", the title covered by two redaction bars from the design system, and a COMING SOON tag at the bottom. Contact, decided 2026-12-09: the rows layout, "GET IN TOUCH." on the left half, one row each for email (with copy), LinkedIn, GitHub and the CV PDF on the right half, no "based in" (the city is already in the hero); the footer is "© 2026 ALAN GONÇALVES" and "BACK TO TOP".
4. Whether to use a photo of him. Until a treatment is chosen, no photos. The surveillance / CCTV look is ruled out.
5. Whether the phone number appears.

## Deployment

On 2026-12-09 Alan switched the existing Vercel project behind alangoncalves.com from the old placeholder repository to this one (framework preset Next.js, production branch `main`); the domain did not move. Until the first push to `main`, the live site is still the last deployment of the old repository. Pushes to `develop` or a step branch only create preview links. Ask Alan before any push and before touching domain or Vercel settings, and walk him through it if he prefers to click it himself. If a release goes wrong, roll back in Vercel: Deployments, the previous production deployment, Promote to Production (or Instant Rollback).

## Prototype

`prototype/` is the static HTML prototype of the home (`a-poster.html`), where the visual is settled before it is ported to Next.js. Serve it with `python -m http.server 5180 --bind 127.0.0.1` from that folder and open http://127.0.0.1:5180/a-poster.html; `phone.html` shows it at 390px in dark and light. It is not deployed and not committed until Alan asks. Options to choose from never become its default before Alan picks.

## Reference images

`reference/old-home-mock-red-star.png` is an older home mock. It still has a red star, a red underline and a pack game as featured work, none of which is current; it is there only for layout ideas. The renders of the identity decisions live in `../design-system/reference/`.
