# will-ward.com

Will Ward's own site: websites and computer help in Mount Pleasant, SC. Plain Astro pages, hand-written CSS, no framework in the browser.

Read `design-system.md` before changing how anything looks.

## Where things are

| What | Where |
| :-- | :-- |
| Every shared fact (phone, prices, times, reviews, links) | `src/data/site.js` |
| The pages | `src/pages/` (Home, Websites, Computer help, About, Contact, 404) |
| Header, footer, Call / Text bar, search and share tags | `src/layouts/Base.astro` |
| All the CSS | `src/styles/site.css` |
| Fonts, photos, icons, share picture | `public/` |
| Old addresses that redirect | `public/_redirects` |

`/index.md` and `/llms.txt` are built from the facts file (`src/pages/index.md.js`, `src/pages/llms.txt.js`).

## Commands

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Live preview while editing, on localhost:4321 |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Builds, then serves `dist/` the way Cloudflare does (redirects and the 404 page work) |
| `scripts/mockup-build.sh` | Rebuilds `dist/` while a preview server keeps running (a plain build empties `dist/` first and the server then answers 404) |
| `node scripts/make-pictures.mjs` | Redraws the share picture and every icon size |
| `node scripts/form-test.mjs <address>` | Tests the note form without sending anything |

## Going live

A push to `master` on GitHub goes live by itself: Cloudflare runs `npm run build`, then `npx wrangler deploy`. Work on a branch and only merge when it's checked.

The checks (34 rules on 15 iPhone sizes) live outside this repo in `~/Desktop/Will's Portfolio/checks/`.
