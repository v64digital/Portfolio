# V64 Digital Portfolio — Roadmap

## Completed

- [x] Identity and copy aligned to V64 Digital — Mr Damilare, senior web developer in Nigeria.
- [x] Nine live service sites documented with exact URLs and local screenshots.
- [x] Jarvis knowledge rebuilt around V64 Digital facts, contacts and the nine-site network.
- [x] Hostinger Node.js target: Nitro `node-server` preset, app root `.output`, startup `server/index.mjs`.
- [x] Shared React/TypeScript/Tailwind component language across all service-site case material.
- [x] Mobile navigation, responsive project details and reduced-motion behaviour.
- [x] Local identity assets: V64 photo, V64 Digital mark, Osun State school logo, CV PDF.

## Active

- [x] Pin `node-server` and `serveStatic: "inline"` so CSS/JS/images are embedded in the server bundle.
- [x] Add `postbuild` to generate `.output/package.json` with a `start` script for Hostinger.
- [ ] Re-run type check, tests and `npm run build` locally, then re-upload the fresh `.output`.
- [ ] Confirm `/robots.txt` and `/assets/*.css` return 200 on the live domain.
- [ ] Verify the contact form provider/API key is configured in production.

## Next

- [ ] Add lightweight analytics that respects the site's fast-page goal.
- [ ] Keep project screenshots current as the nine service sites change.
- [ ] Review page speed after each site launch; protect the mobile-first layout.
- [ ] Extend `/design-system` only when a new token or component is actually introduced.
- [ ] Keep `PRODUCT.md`, `src/content/portfolio.ts` and `src/data/jarvisKnowledge.js` in sync.
