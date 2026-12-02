# AI Agent Handoff — V64 Digital Portfolio

> Read this with `AGENTS.md` and `PRODUCT.md` before making changes.

## 1. Project summary

- Developer: **V64 Digital — Mr Damilare**
- Role: **Senior Web Developer**
- Location: Esa-Oke, Osun State, Nigeria; timezone Africa/Lagos (WAT, UTC+1)
- Network: `https://v64digital.com`
- Production: `https://portfolio.v64digital.com/` on Hostinger Node.js hosting
- Proof: nine live service websites; 6+ years building for the web
- Education: Civil Engineering — ND, National Diploma, Osun State College of Technology
- Source of truth: `src/content/portfolio.ts` for the site, `src/data/jarvisKnowledge.js` for Jarvis

## 2. Module map

| Area | Files | Notes |
| --- | --- | --- |
| Hero | `src/components/site/Hero.tsx`, `PortraitCard.tsx` | V64 wordmark, senior role, WAT clock, CV/GitHub actions, flip card with V64 Digital mark and V64 Telegram QR. |
| About / Skills | `About.tsx`, `Skills.tsx` | Copy from `PROFILE` and `SKILL_GROUPS`; real tech logos with token fallbacks. |
| Projects | `Projects.tsx`, `public/projects/` | Nine cards, short details dialog, local screenshots. Exact URLs matter. |
| Experience / Education | `Experience.tsx`, `Education.tsx` | Four senior roles; one civil engineering diploma with the Osun State logo. |
| Contact | `Contact.tsx` | Email, phone, Telegram, Facebook, GitHub, CV and a message form. |
| Jarvis | `src/data/jarvisKnowledge.js`, `src/services/jarvisApi.js`, `src/components/jarvis/` | V64 facts, instant answers and Gemini prompt. |
| Design system | `src/routes/design-system.tsx` | Standalone `/design-system` route; keep tokens synced. |
| Build output | `.output/` | Nitro `node-server` output; `vite.config.ts` + `nitro.config.ts` pin the preset and inline all public assets into the server bundle. `postbuild` writes `.output/package.json`. |

## 3. Canonical project URLs

- Tiling — `https://tiling.v64digital.com/`
- Roofing — `https://roofing.v64digital.com/`
- Electrical — `https://electrical.v64digital.com/`
- Plumbing — `https://plumbing.v64digital.com/`
- Landscape — `https://lanscape.v64digital.com/`
- Cleaning — `https://cleaning.v64digital.com/`
- Catering — `https://catering.v64digital.com/`
- Carpenters — `https://carpenters.v64digital.com/`
- Builders — `https://builders.v64digital.com/`

The `lanscape` spelling is intentional. Quote it exactly in copy, tests and Jarvis answers.

## 4. Guardrails

- No other developer identity, location, school, award, certificate or project set.
- No invented clients, prices, metrics or technology claims.
- SSR content must be readable before hydration; motion is a progressive enhancement.
- The assistant does not run npm, builds or tests unless the owner asks.

## 5. Done before reporting

- Owner runs `npx tsc --noEmit` and `npm test`.
- Owner builds with `npm run build` (preset and inline static serving are pinned in config).
- After deploying, `/robots.txt` and `/assets/*.css` must return 200. If they return 500, the old build is deployed; confirm the new `server/index.mjs` contains inlined asset `data` and that `.output/package.json` exists.
