# Owner notes — V64 Digital

Internal notes for keeping the portfolio aligned with Mr Damilare's published facts.

## Identity

- Name used on the site: **V64 Digital — Mr Damilare**
- Short name / brand: **V64 Digital**
- Role: **Senior Web Developer**
- Location: Esa-Oke, Osun State, Nigeria
- Timezone: Africa/Lagos, WAT, UTC+1

## Contact (exact strings)

- Email: `info@v64digital.com`
- Phone / WhatsApp: `+2348071038973`
- Telegram: `@v64digital` / `https://t.me/v64digital`
- GitHub: `V64digital` / `https://github.com/V64digital`
- Facebook: `@v64digital` / `https://www.facebook.com/v64digital`
- Business site: `https://v64digital.com`
- CV: `/Mr-Damilare-Cv.pdf`

## Education

- Civil Engineering — ND, National Diploma
- Osun State College of Technology, Esa-Oke, Osun State, Nigeria

## Service sites (exact URLs)

1. `https://tiling.v64digital.com/`
2. `https://roofing.v64digital.com/`
3. `https://electrical.v64digital.com/`
4. `https://plumbing.v64digital.com/`
5. `https://lanscape.v64digital.com/`
6. `https://cleaning.v64digital.com/`
7. `https://catering.v64digital.com/`
8. `https://carpenters.v64digital.com/`
9. `https://builders.v64digital.com/`

The `lanscape` spelling is intentional. Do not correct it in copy, tests or Jarvis answers.

## Build and deploy reminders

- Build for Hostinger with `$env:NITRO_PRESET="node-server"; npm run build`.
- Upload the full `.output` directory with `server/` and `public/` as siblings.
- hPanel: Node 22.x, application root `.output`, startup file `server/index.mjs`, `NODE_ENV=production`, `PORT` from hPanel.
- After upload, restart the app and confirm `/robots.txt` and `/assets/*.css` return 200.
- Jarvis knowledge is dated in `src/data/jarvisKnowledge.js`; update that date when facts change.
