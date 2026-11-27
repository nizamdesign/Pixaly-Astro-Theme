# Content management (Strapi)

All CMS content lives in Strapi (`strapi/`). There is no Markdown content in the theme.

| Strapi type | Theme collection | CMS sections |
| --- | --- | --- |
| Blog | `blogs` | 1. Blog listing (`/blog`): featured post + "Our all blogs" grid. 2. Blog post (`/blog/[slug]`): article + "Related blogs" |

Everything else (features, pricing, FAQ, gallery, testimonials) is static markup in the section components, as in the original template.

## Editing

1. Strapi admin → Content Manager → Blog → edit → **Publish**. Drafts never reach the site.
2. Rebuild the site (locally `npm run build`, or restart `npm run dev`; in production a Strapi webhook triggers the host build).

Field guide:

| Field | Shown as |
| --- | --- |
| `title` | Card title, post heading, `<title>` |
| `slug` | URL: `/blog/<slug>` |
| `image` | Card image, post hero image, Open Graph image |
| `authorName` | "David Backham" on cards; "Author:" on the post |
| `date` | "October 5, 2025" on cards; "Published:" on the post. Also the sort order (newest first) |
| `readTime` | "Reading Time:" on the post, e.g. `04 min` |
| `isFeatured` | On: shown in the large featured card at the top of `/blog`, and left out of "Our all blogs". Mark one post. |
| `content` | Article body, Markdown. `###` headings, paragraphs, lists and bold text match the design; HTML is allowed |

Posts with the same date keep their creation order (newest first). "Related blogs" shows the 2 newest other posts.

## Adding a field

1. Edit `strapi/src/api/blog/content-types/blog/schema.json` (or use the Content-Type Builder in development) and restart Strapi.
2. Add media/relations/components to `populate` in `src/lib/strapi-queries.mjs`, map the field in the loader in `src/content.config.ts` and add it to the collection `schema`.
3. Render it in the relevant component.

## Demo content and MCP

`cd strapi && npm run seed` restores the demo content through the Strapi MCP server. AI clients can manage entries through the same server (`/mcp`, Admin token). `npm run export:demo` (theme folder) refreshes the bundled copy used when `STRAPI_URL` is unset. See `strapi/README.md`.
