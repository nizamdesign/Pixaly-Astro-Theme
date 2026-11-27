# Pixaly: AI image generator theme for Astro

Pixaly is a dark, premium Astro theme for AI image generators, studios and artists. Blog posts are managed in [Strapi](https://strapi.io) 5.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero with prompt demo, logo marquee, process, features, gallery, pricing, integrations |
| `/features` | Features |
| `/pricing` | Pricing plans and FAQ |
| `/contact` | Contact form |
| `/blog` | Featured post and all posts (Strapi) |
| `/blog/[slug]` | Blog post with related posts (Strapi) |
| `/utilities/license`, `/utilities/changelog`, `/utilities/style-guide` | Template utility pages |
| `/401`, `/404` | Password and not-found pages |

## Quick start

Requirements: Node.js 22.23.4 or later.

```bash
npm install
npm run dev          # http://localhost:4321
```

Without a `.env` file the site uses the bundled demo content, so it runs with no backend.

## Connect Strapi

```bash
cd strapi
npm install
cp .env.example .env   # replace every "tobemodified" secret
npm run develop        # http://localhost:1357/admin, create your admin user
```

Then create a **Read-only** API token (Settings → API Tokens) and, in this folder:

```bash
cp .env.example .env   # set STRAPI_URL and STRAPI_TOKEN
npm run dev
```

To load the demo posts into your Strapi, see `strapi/README.md` (`npm run seed`).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Dev server. Content loads when the server starts; restart it after editing in Strapi. |
| `npm run build` | Static build to `dist/`, with sitemap and robots.txt |
| `npm run preview` | Serve the build |
| `npm run check` | Type check |
| `npm run export:demo` | Refresh the bundled demo content from Strapi |

## Deploying

1. Set `site.base_url` in `src/config/config.json` (or `SITE_URL`).
2. Deploy Strapi (PostgreSQL or MySQL, and an upload provider such as S3 or Cloudinary; see `strapi/README.md`).
3. On your static host (Vercel, Netlify, Cloudflare Pages, …), set `STRAPI_URL` and `STRAPI_TOKEN`, build with `npm run build`, publish `dist/`.
4. In Strapi, add a webhook (Settings → Webhooks) that calls your host's build hook on entry publish, unpublish and update.

The contact form has no backend: it shows its success message. Add an `action` (Formspree, Netlify Forms, your API) to submit it for real.

## Customising

Colours, fonts, menus, footer links and social links: see `.agents/skills/astro-template-guidance/references/`, starting with `page-configuration.md` and `styling-and-theming.md`.

## Credits

Design by [Glimix Studio](https://glimix.studio). Fonts: Geist and Instrument Serif (Google Fonts, SIL Open Font License). Image and icon licenses: `/utilities/license`.
