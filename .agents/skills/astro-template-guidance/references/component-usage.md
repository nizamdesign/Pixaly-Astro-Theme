# Components

## Global (`src/components/global/`)

| Component | Props | Notes |
| --- | --- | --- |
| `Navbar` | – | Links from `menu.json`. `/blog/:latest` resolves to the newest blog post. Links to the current page get `w--current`. |
| `Footer` | – | Link columns from `menu.json`, social links and credits from `config.json`. |
| `CtaSection` | – | The "Ready to turn your ideas into stunning images?" block shown above the footer on every content page. |
| `SocialIcon` | `name` (`x`, `facebook`, `instagram`, `linkedin`) | Inline SVG icons for the footer. |
| `SeoMeta` | `title`, `description`, `image`, `type`, `noindex` | Rendered by `BaseLayout`; pass these props to `BaseLayout`. |

## Layout

`BaseLayout` props: `pageId` (required), plus all `SeoMeta` props. Slots: default, `head`, `scripts`.

## Sections (`src/components/sections/<page>/`)

One file per section of each page, e.g. `home/HeroSection.astro`, `pricing/FaqSection.astro`. The markup is the original template's; keep its classes, `id="w-node-…"` attributes (grid placement) and `data-w-id`s (animations).

## CMS components

| Component | Used on | Data |
| --- | --- | --- |
| `sections/blog/MainBlogSection` | `/blog` | Page header + featured post(s) (`getFeaturedBlogs()`) |
| `sections/blog/AllBlogsSection` | `/blog` | "Our all blogs" grid: posts not marked featured (`getUnfeaturedBlogs()`) |
| `sections/blog-details/BlogDetailsSection` | `/blog/[slug]` | `<BlogDetailsSection blog={blog} />`: title, image, author, date, reading time, rich text |
| `sections/blog-details/RelatedBlogSection` | `/blog/[slug]` | `<RelatedBlogSection slug={blog.slug} />`: the 2 newest other posts |
| `blog/BlogCard` | both grids | `<BlogCard blog={blog} wId="…" />`; `wId` is the card's animation target (each grid has its own) |
| `blog/EmptyState` | all CMS lists | "No items found." when a list is empty |

## Images from Strapi

Media objects are `{ url, alt, width?, height?, srcset? }` (see `toMedia()` in `src/lib/strapi.ts`):

```astro
<img src={blog.image?.url} srcset={blog.image?.srcset} sizes="(max-width: 767px) 100vw, (max-width: 991px) 726.625px, 939.15625px" alt={blog.image?.alt || blog.title} class="blog-card-image" loading="lazy">
```

`srcset` is built from the formats Strapi generates (small, medium, large).
