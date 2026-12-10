# robertjohnlora.com

Robert Lora's personal site: who he is, case studies, builds, Umbra, a few games, and notes. It's built with Astro 5 and styled as a Rex terminal window in his ClaudeNight and ClaudeDay themes: the sections are a left sidebar and each page sits in a pane. Every page works without JavaScript. The command prompt and the homepage's movable panes are layers on top, and the scripts only move panes: they never add, remove or hide content.

## Run it

```sh
npm ci
npm run dev      # local dev server at http://localhost:4321
npm run build    # static site into dist/
npm run preview  # serve dist/ locally
```

## Where things live

* `src/layouts/Layout.astro` holds the head (SEO tags, canonical, JSON-LD), the sidebar and the command pane.
* `src/styles/global.css` holds the theme tokens and every shared style. The game pages under `src/pages/play/` read the older variable names, which are mapped onto the theme there.
* `src/scripts/terminal.ts` is the prompt, theme toggle, clock, copy action and the layered portrait.
* `src/scripts/pane-layout.ts` is the homepage's pane swap, resize and zoom (desktop only).
* `src/data/` holds the case studies and quotes, each used by a page and by the prompt.

## Deploy

Deploys go to the Cloudflare Pages project `robertjohnlora-com`, from the built `dist/` folder only. Run `npm run build` first and publish `dist/`, never the project folder.
