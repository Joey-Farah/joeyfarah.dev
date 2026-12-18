# CLAUDE.md — joeyfarah.dev

Personal portfolio site for Joey Farah, live at https://joeyfarah.dev. React + Vite client, Express server, MongoDB Atlas, shared Zod schemas; deployed on Vercel (project `joeyfarah-dev`), where `api/index.ts` wraps Express as one serverless function. Moved off Railway on 2026-07-19; ignore any Railway instructions found elsewhere.

Key docs: `PRD.md` (user stories, tile types), `ARCHITECTURE.md` (module map, data flow), `CHANGELOG.md` (history).

## Updating the live site

Two independent paths; don't confuse them:

- **Code changes:** push or merge to `main`; Vercel deploys production automatically and every PR gets a preview. Verify on https://joeyfarah.dev. Env vars already live in the Vercel project; never re-add them by reading `server/.env`.
- **Content changes** (`server/seed/blocks.seed.json`): `git push` does not update what visitors see, because tiles are read from Atlas. Run `MONGODB_URI="<prod-atlas-uri>" npm run seed` (Joey supplies the URI), verify on the site, then commit and push the JSON so the repo and the DB don't drift.

The seed script reads `server/.env`; locally both `.env` and `server/.env` are needed.

## Client page (`/work`)

A standalone business-card QR target at `client/public/work/index.html`; the URL is fixed.

- Plain HTML + inline CSS/SVG, no JS, no third-party requests: it has to load fast on a phone.
- Deliberately not portfolio-styled: white / ink / teal `#0e7490`, no Oracle, Melee, Patreon or employer content, no link back to the portfolio. One contact: `joey@joeyfarah.dev`. Guarded by `client/src/workPage.test.ts`.
- `noindex` (meta + `X-Robots-Tag`). `lighthouserc.json` turns off the SEO gate for `/work` only; restore it if noindex is dropped.
- Its rewrites in `vercel.json` must stay before the SPA catch-all. Bump the `-vN` suffix on the font file if it changes (cached immutable).

The portfolio's email is `hello@joeyfarah.dev`, not `joey@`.

## Architecture constraints

- No admin UI and no write endpoints: content changes only through the seed file.
- No `layoutId` in AnimatePresence (scroll transition is Option B only).
- Import shared types as `from 'shared/types'`, never a relative `../../shared/`.
- Vitest, not Jest. Server builds with `tsc --build` (project references).
- Lighthouse CI fails a PR if accessibility or SEO drops below 0.9.

## Open ideas (need Joey's call)

Light mode (may break the terminal brand), testimonial tile (needs quotes), blog tile (needs a platform), an `rslp` card image, self-hosted JetBrains Mono, error boundaries.

## Git

Joey Farah is the sole author. Don't add Co-Authored-By lines to commits.
