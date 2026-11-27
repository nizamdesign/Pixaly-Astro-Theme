# Pixaly CMS (Strapi 5)

The Strapi backend for the Pixaly Astro theme. It holds the theme's CMS content: blog posts.

Strapi 5.64, SQLite by default, Node.js 22–26.

## Quick start

```bash
npm install
cp .env.example .env        # replace every "tobemodified" secret
npm run develop             # admin panel: http://localhost:1357/admin
```

Create your admin user in the browser on first start (or `npx strapi admin:create-user`).

Port 1357 is set in `.env` (`PORT`). Change it there and in the theme's `STRAPI_URL` if you need another port.

## Content model

One collection type, **Blog** (`api::blog.blog`). It feeds the two CMS sections of the theme:

| Section | Page | Entries |
| --- | --- | --- |
| Blog listing: featured card + "Our all blogs" | `/blog` | Featured card: posts with `isFeatured` on. Grid: all other posts, newest first |
| Blog post + "Related blogs" | `/blog/[slug]` | One page per entry; related shows the 2 newest other posts |

| Field        | Type                       | Used for                                                       |
| ------------ | -------------------------- | -------------------------------------------------------------- |
| `title`      | Text, required             | Card title, post heading, `<title>`                            |
| `slug`       | UID from `title`, required | `/blog/[slug]`                                                 |
| `image`      | Media (image)              | Card image, post hero image, Open Graph image                  |
| `authorName` | Text                       | Author on cards and the post                                   |
| `date`       | Date                       | Date shown on cards and the post ("Published:"); sort order    |
| `readTime`   | Text                       | "Reading Time:" on the post, e.g. `04 min`                     |
| `isFeatured` | Boolean, default off       | Shows the post in the featured card instead of the grid        |
| `content`    | Rich text (Markdown)       | Article body. `###` headings, paragraphs and lists match the design |

Posts are listed newest first by `date`, then by creation date. Draft & Publish is on: only published entries reach the site.

The schema lives in `src/api/blog/content-types/blog/schema.json`.

## Connecting the Astro theme

1. Admin → **Settings → API Tokens → Create new API token**, type **Read-only**, duration **Unlimited**.
2. Put it in the theme's `.env` (one folder up):

   ```
   STRAPI_URL=http://localhost:1357
   STRAPI_TOKEN=<read-only token>
   ```

3. Rebuild the theme. On a production host, add a webhook (Settings → Webhooks) that calls your host's build hook on entry publish, unpublish and update.

## Strapi MCP server

The [Strapi MCP server](https://docs.strapi.io/cms/features/strapi-mcp-server) lets AI clients read and edit content through generated tools (`list_blog`, `get_blog`, `create_blog`, `update_blog`, `publish_blog`, `media_list_assets`, …). It is enabled in `config/server.ts` when `MCP_ENABLED=true`, and served at `/mcp` over Streamable HTTP.

1. Admin → **Settings → Admin Tokens → Create new Admin Token**. Give it only the permissions the client needs. Tools the token can't use are hidden. For the demo seed: Content Manager create, read, update, delete and publish on Blog, plus Media Library read.
2. Connect an MCP client to `http://localhost:1357/mcp` with the header `Authorization: Bearer <admin token>`.

The MCP server cannot create content types or upload files. Content types are defined in code here, and media is uploaded through the Media Library or the upload API.

## Demo content

`npm run seed` loads the original Pixaly demo posts (7 posts and their images) from `data/seed/`:

- images are uploaded to the Media Library (skipped if a file with the same name is already there);
- every entry is created or updated by slug and published **through the MCP server** tools.

It needs Strapi running with `MCP_ENABLED=true`, plus:

| Variable | Purpose |
| --- | --- |
| `STRAPI_MCP_TOKEN` (or a `.mcp-token` file) | Admin token for the MCP server |
| `STRAPI_ADMIN_EMAIL`, `STRAPI_ADMIN_PASSWORD` (or a `.admin-credentials` file) | Admin login, used only to upload images |
| `STRAPI_URL` | Optional; defaults to `http://localhost:$PORT` |

Running it again is safe: it updates existing entries instead of duplicating them. `.mcp-token` and `.admin-credentials` are git-ignored.

## Uploads

`config/plugins.ts` blocks SVG and executable uploads. Blog images are raster files (WebP, JPEG, PNG); Strapi generates the small, medium and large formats the theme uses for `srcset`.

## Production

- Use PostgreSQL or MySQL instead of SQLite (`config/database.ts`, `DATABASE_*` variables).
- Use an upload provider (S3, Cloudinary, …) so media survives redeploys. The theme reads absolute media URLs as they are.
- Set `MCP_ENABLED=false` unless you need the MCP server in production, and give each MCP client its own narrowly scoped Admin token.
