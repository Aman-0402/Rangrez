# Rangrez: agent rules, map and progress

Read this first, then open only the files your task touches.

## Rules

1. **Commit and push to `origin/main` after every change**, without waiting to be asked.
2. **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
3. Add an entry to "Progress" below with every change, and keep "Still to do" current.
4. Keep `noindex` (the owner removed the on-page "Sample website" banner). No real business's name, prices or photos, no invented
   reviews or ratings. No online payment.
5. This repository is public: no lead data, no secrets.
6. Respect `prefers-reduced-motion`. Keep the page free of sideways scroll from 320px to 2560px.
7. Content width is at most 1550px (`wrap` in `src/index.css`).

## Goal

A frontend-only sample website for clothing boutiques, shown to owners in Bokaro Steel City to sell them a website.
English. No backend.

- Live: https://aman-0402.github.io/Rangrez/
- Code: https://github.com/Aman-0402/Rangrez
- Stack: React 19, TypeScript, Vite 8, Tailwind CSS 4, lucide-react, Lenis (smooth scroll), three.js (3D views, loaded on demand).

## Pages

Separate HTML files, built by Vite (`build.rollupOptions.input` in `vite.config.ts`). Links between pages are normal links.

| URL | Page | Holds |
|---|---|---|
| `/` | Home | 3D atelier (pieces on forms, dye change), photo strip, shop by type, numbers, occasion picker, steps |
| `/shop/` | Main | Collection and the bag |
| `/about/` | About | Story, pictures, numbers, prints, FAQ |
| `/gallery/` | Gallery | Pictures of the pieces and fabrics with a viewer |
| `/contact/` | Contact | Hours, address, map link, WhatsApp |

To add a page: copy a `<slug>/index.html`, set `data-page`, add it to `input` in `vite.config.ts`, add it to `NAV` and `App`.

## What the site has

- 3D atelier on wide screens: every piece on a dress form on a turning stage; drag, pick by type, try house dyes
- "View in 3D" close-up on any screen (phones download Three.js only when asked)
- 4.6 second 3D dyeing opening (a lehenga on a hanger is dyed three times, then the name) once per visit (`?intro` replays, none with reduced motion)
- Collection with type and price filters
- Size choice, asked-for colour, and a bag with quantities that stays in the tab (sessionStorage `rangrez-bag`)
- Order form that sends on WhatsApp
- Visit section and phone action bar

## File map

| File | What it holds |
|---|---|
| `src/site.ts` | Name, phone, address, hours, prices, "Website by" line. Start here to adapt it for a client. |
| `src/App.tsx` | All four pages (home, shop, about, contact) plus the shared header, footer and phone bar. `page` decides which one renders. |
| `src/nav.ts` | `page` (read from `data-page` on the html element) and `href()` for links that work under the base path |
| `index.html`, `shop/index.html`, `about/index.html`, `contact/index.html` | One real HTML file per page, each with its own title and `data-page`. All load the same script. |
| `src/logic.js` | filters, bag, saved-bag check, order message. Tested in `test/`. |
| `src/Atelier.tsx`, `src/atelier3d.ts` | The first screen: controls, and the 3D stage with hanging dyed cloth |
| `src/Look.tsx`, `src/look3d.ts` | The close-up 3D dialog |
| `src/garments.ts`, `src/fabric.ts` | The pieces built in code, and the cloth material with prints, zari border and the climbing dye |
| `src/looks.ts`, `src/Dyes.tsx` | Which print each item has, the house dyes, and the colour buttons |
| `src/studio.ts` | Lights, reflections and clean-up shared by every 3D view |
| `src/Loader.tsx`, `src/loader3d.ts` | The opening (the 3D dyeing intro) |
| `src/real.tsx`, `src/real.css` | "Cloth with a story" photo bento on Home (public-domain stand-ins, credits in `PHOTOS.md`) |
| `src/stills.ts` | Dev only: renders `look-<id>.webp` from the 3D models |
| `src/fx.tsx` | Scroll reveal, card tilt, smooth scroll, headline words, photo strip, photo placeholder |
| `src/fx.css` | Shared animations and reduced-motion switch-off |
| `src/sections.tsx` | How-it-works steps, questions and closing band |
| `src/index.css` | Theme colours, fonts, buttons |
| `public/photos/` | hero, s1 to s6 (stock textiles), look-<id> (rendered from the 3D models) |
| `PHOTOS.md` | Source and licence of every photo |
| `vite.config.ts` | Base path `/Rangrez/` and the Content Security Policy added at build |
| `.github/workflows/pages.yml` | Test, type check, build and deploy on every push |

## Commands

`npm run dev` (port 5188), `npm test`, `npm run check`, `npm run build`.

If a deploy fails with "Fetching artifact metadata failed", re-run it: `gh run rerun <run id>`.

## Progress

- 2026-12-23: The 3D dyeing opening (`Loader.tsx` with `loader3d.ts`) is back at the owner's request; the instant SVG opening and `open.css` are removed.
- 2026-12-22: Upgrade. The 3D dyeing intro (`loader3d.ts`) is replaced by an instant SVG and CSS opening (lehenga dyed three times, zari drawn, name). Bigger type (106.25%). New "Cloth with a story" photo bento on Home (`real.tsx`). The six stand-in photos are now Indian craft photos (looms, bandhani, woven borders) from Wikimedia Commons, credits in `PHOTOS.md`.
- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-22: Retina and other high-density screens: the 3D canvases were drawn too big (zoomed and pushed to the bottom right, loading screen included). They now fit their boxes.
- 2026-12-22: the size dropdown on Home was unreadable in Safari; it now uses the dark dropdown style.
- 2026-12-21: Phone header. The row of page links that slid off the screen is gone. Below 768px one menu button opens a panel with every page, the opening hours, Call and WhatsApp (`src/PhoneMenu.tsx`, `src/menu.css`; page names, icons and hints are listed in `PhoneMenu.tsx`).
- 2026-12-18: added README.md (what the site is, live link, pages).
- First version of the boutique demo: features above, tests, GitHub Pages deploy.
- Added a Content Security Policy to the built page.
- Redesign: width up to 1550px, photo hero, CC0 stock photos, animated placeholders, scroll reveal,
  parallax-style motion, card tilt, photo strip, progress line, smooth scrolling.

- Section polish: sticky header, how-it-works steps, questions, closing photo band.

- Fixed sideways scrolling on phones before reveal animations ran (`overflow-x: clip` on html and body).

- Removed the scroll progress line at the top of the page.

- Split into four real pages (Home, shop, About, Contact) with a shared header, footer and phone bar.

- Added eye-catching extras on Home (`src/flair.tsx`, `src/extras.tsx`, styles at the end of `src/fx.css`): cursor glow, magnetic buttons, click burst and card spotlight (mouse devices only, off with reduced motion), shine on buttons, a word marquee, count-up numbers worked out from the site's own data (no invented claims), and an occasion picker with animated colour swatches that links to the matching shop filter.

- Design polish from the design-taste checklist: balanced headings, no scale-from-zero animations, no repeating stripe gradients, a quicker ease-out on scroll reveals, pressed and invalid-field states, and the counted numbers redone as a left-aligned strip in the text colour (they were accent-coloured and unreadable on pale pages for the yellow and lime themes). Product tiles now use plain linear gradients instead of repeating ones.

- 2026-12-20: 3D atelier hero, close-up 3D view with house dyes, dyeing intro, catalogue pictures rendered from the models,
  bag on every page, asked-for colour in the order message, new About and Contact sections. Cursor glow removed (owner did
  not like it). Fixed: hidden second word band and long headings cut off on phones. Accessibility checked with axe (no
  violations) and no sideways scroll from 320px to 2560px.

To retake the catalogue pictures after changing a model or colour: run `npm run dev`, then in the browser console
`(await import("/src/stills.ts")).shoot()` and save each data URL to `public/photos/`.
- 2026-12-20: Polish: outline words in the moving band are clean now (no stray lines inside letters).
- 2026-12-20: `PLACE.phone` in `src/site.ts` is now the owner's own number (their decision), so WhatsApp messages
  and the Call buttons reach them while this is a demo. Put the client's number there for a real business.

## Still to do

- Real business name, phone number, address and prices from the client (`src/site.ts`).
- The owner's own photos in place of the stock and rendered ones.
- Client to confirm whether pieces can really be dyed to order (remove the dye buttons if not).
- Speed budget and uptime monitoring are not set up; not yet tried with a screen reader.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
