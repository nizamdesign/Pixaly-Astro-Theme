# Project architecture

Pixaly is a static Astro site. The interaction runtime (`public/js/interactions.js` + jQuery) drives the animations, the mobile menu, the "Pages" dropdown, the pricing FAQ accordion, background videos, Lottie animations and form states.

## Data flow

```
Strapi (REST /api/blogs)  or  src/data/demo-content.json (when STRAPI_URL is unset)
  └─ src/lib/strapi.ts          fetchCollection(), toMedia(): query from strapi-queries.mjs, pagination, auth, media URLs
      └─ src/content.config.ts  collection: blogs (loaded at build / dev start)
          └─ src/lib/cms.ts      getBlogs(), getFeaturedBlogs(), getUnfeaturedBlogs(), getRelatedBlogs(): order, dateLabel, Markdown → HTML, excerpt
              └─ /blog (MainBlogSection, AllBlogsSection), /blog/[slug] (BlogDetailsSection, RelatedBlogSection), Navbar ("Blog Details" link)
```

- Build output is fully static. Content changes need a rebuild (Strapi webhook → host build hook).
- `STRAPI_URL` unset → bundled demo content (`npm run export:demo` refreshes it). Set but unreachable or unauthorised → the build fails on purpose.

## Folders

| Path | Purpose |
| --- | --- |
| `src/pages/` | Routes. `blog/[slug]` uses `getStaticPaths()`; `utilities/*` are the license, changelog and style guide pages; `robots.txt.ts` |
| `src/layouts/BaseLayout.astro` | `<html data-wf-page>`, head, SEO, CSS, runtime scripts, demo form handler |
| `src/components/global/` | Navbar, Footer, CtaSection, SeoMeta, SocialIcon |
| `src/components/sections/<page>/` | One component per original page section |
| `src/components/blog/` | BlogCard, EmptyState |
| `src/config/*.json` | Site settings and menus |
| `src/styles/` | `normalize.css`, `framework.css`, `pixaly.css` |
| `public/images`, `public/videos`, `public/documents`, `public/uploads`, `public/js` | Theme assets, Lottie JSON, demo content media, interaction runtime |
| `strapi/` | Strapi 5 backend |

## Interaction runtime contract

- `BaseLayout` sets `data-wf-page` per page. `interactions.js` looks up each page's animations by this id.
- Elements with `data-w-id` are interaction targets. Inline `style="opacity:0; transform…"` on them are the animation start states.
- `id="w-node-…"` attributes place elements in CSS grids (`pixaly.css`); keep them.
- `w--current` / `aria-current` are computed with `linkAttrs()` in `src/lib/utils.ts`.
- `compressHTML` is off in `astro.config.mjs`: inline elements depend on the original whitespace.
- Forms without an `action` show their success state (or error state on `/401`) instead of submitting; see the script in `BaseLayout`.
