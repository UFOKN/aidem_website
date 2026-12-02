# AidEM Website

## Project Structure

Site built with [Astro](https://astro.build). Relevant folders for content updates are:

```text
├── src
│   ├── assets
│   │   └── content-images <- Images
│   ├── components
│   └── pages              <- Individual pages
```

## Commands

All commands are run from the root of the project

| Command             | Action                                           |
| :------------------ | :----------------------------------------------- |
| `./script/update`   | Installs dependencies                            |
| `./script/server`   | Starts local dev server at `localhost:4321`      |
| `./script/build`    | Build production site to `./dist/`               |
| `./script/preview`  | Preview your build locally, before deploying     |
| `npm run astro ...` | Run CLI commands like `astro add`, `astro check` |

## Deployment

The site is hosted on Netlify at https://aid-em.org. Every push to `main` builds and deploys it; build settings are in `netlify.toml`.

The contact form uses [Netlify Forms](https://docs.netlify.com/manage/forms/setup/). Submissions show up under the site's Forms tab in Netlify, and email notifications are set there too.

## Typography

The website uses [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) (SIL Open Font License), installed from npm as `@fontsource-variable/hanken-grotesk`.
