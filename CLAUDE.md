# CLAUDE.md

Personal portfolio of **V64 Digital — Mr Damilare**, a senior web developer in Nigeria. Its job is to present the nine live V64digital service websites, prove senior-level delivery, and make contact effortless.

- **Design authority and engineering rules:** `AGENTS.md` (imported below). Read §0 before any task.
- **Product truth and copy:** `PRODUCT.md` and `src/content/portfolio.ts`. Never invent copy, claims, metrics or links.
- **Jarvis truth:** `src/data/jarvisKnowledge.js`.
- **Production:** Hostinger Node.js app at `https://portfolio.v64digital.com/`, built with `NITRO_PRESET=node-server`.

@AGENTS.md

## Current shape

- Hero: V64 Digital wordmark, senior developer role, Nigeria/WAT clock, `Email me`, `View projects`, CV and GitHub actions, flip card with V64 Digital mark and Telegram QR.
- About, Skills, Projects, Experience, Education and Contact all read from `src/content/portfolio.ts`.
- Projects: nine service sites with exact live URLs, including the intentional `lanscape.v64digital.com` spelling.
- Footer and design system: link to `https://v64digital.com` and `/design-system`.
- Jarvis: V64 Digital facts only; Khmer/Chinese are visitor courtesy, not a claim about Mr Damilare.

## Rules

- Do not change identity, location, education, project names or URLs without an explicit owner request.
- Keep SSR readable without JavaScript; motion is progressive enhancement.
- Keep `server/` and `public/` together in `.output`.
- The owner runs `npx tsc --noEmit`, `npm test` and the production build. The assistant does not run npm unless asked.

## Verification reminders

- Tests assert the V64 identity, nine service-site URLs, contact routes and CV path `/Mr-Damilare-Cv.pdf`.
- Change a test only when the owner asks for that copy change.
- After any deploy, confirm local assets return 200 before diagnosing rendering code.
