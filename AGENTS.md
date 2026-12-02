# AidEM website

AidEM is a research project building AI agents that predict how flood damage cascades across critical infrastructure such as power, water and transportation. U.S. Army Corps of Engineers (USACE) staff and emergency managers can ask questions in plain language and get impact timelines, failure sequences, risk assessments and mitigation options. This website introduces the project, presents the team and links to the prototype.

## Commands

Requires Node 22.12 or newer. Use the scripts in `script/` instead of calling `npm`, `npx` or `astro` directly; each one installs dependencies first.

| Command                 | What it does                                                                   |
| :---------------------- | :----------------------------------------------------------------------------- |
| `script/update`         | Install dependencies                                                           |
| `script/server`         | Dev server at http://localhost:4321/aidem_website/ (also on the local network) |
| `script/build`          | Production build to `dist/`                                                    |
| `script/preview`        | Serve the production build locally                                             |
| `script/lint`           | Type-check `.astro`, `.svelte` and `.ts` files                                 |
| `script/format [paths]` | Format with Prettier                                                           |

## Checking your work

Run `script/format` on changed files, then `script/lint` and `script/build`. Both must pass with no errors. For visual changes, look at the page in a browser.

## Docs

Astro, Tailwind CSS 4 and Svelte 5 change quickly, so check current docs before writing framework code:

- Astro: the `astro-docs` MCP server in `.mcp.json`, or https://docs.astro.build
- Tailwind CSS: https://tailwindcss.com/docs
- Svelte: https://svelte.dev/docs/svelte (components use runes)

## Conventions

- Astro with static output; Svelte only where client-side state is needed, hydrated with `client:visible`.
- Tailwind CSS 4 has no config file. Theme tokens, utilities and shared styles are in `src/styles/global.css`.
- Component `<style>` blocks start with `@reference "../styles/global.css";`.
- Every page wraps its content in `Layout` and passes `title` and `description`, which also fill the social sharing tags and structured data. See the props in `Layout.astro`.
- Font sizes come from the theme: `text-xs` (12px, credits), `text-sm` (14px), `text-base` (17), `text-lg` (20), `text-xl` (24), `text-title` (34), `text-2xl` (45) and `text-3xl` (65). Don't write one-off sizes. Introductory paragraphs use `text-preset-lead`; phone-only changes to the scale are in `global.css`.
- Shared colors are theme tokens: `brand`, `graphic`, `panel`, `muted` (secondary text), `accent` and `surface-dark`. Use them instead of hex values or text opacity.
- Each page has one `h1`; headings below it don't skip levels.
- Buttons and button-style links use `Button.astro` (the `.btn` class in Svelte).
- Respect `prefers-reduced-motion` in new animations.
- Page layout uses named grid areas: `grid-area-full`, `grid-area-main` and `grid-area-text`.
- Images go in `src/assets` and are rendered with `Picture` or `Image` from `astro:assets`. Use `public/` only for files that need a fixed URL.
- The site is served under a base path (`base` in `astro.config.mjs`). Write internal links as `url("/about")` with `url` from `src/site.ts`. Redirect targets need the base too.
- Comment only what the code doesn't make obvious. Don't mention design frames or put links in comments.

## Repository

Don't commit local agent or editor settings. `.claude/` was removed and is listed in `.gitignore`.

## Deployment

Every push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`. The contact form relies on Netlify Forms and doesn't submit on GitHub Pages.
