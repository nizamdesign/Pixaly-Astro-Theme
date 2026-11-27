# Adding pages and sections

## New static page

1. Create `src/pages/<name>.astro`:

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import Navbar from '@/components/global/Navbar.astro';
import Footer from '@/components/global/Footer.astro';
import CtaSection from '@/components/global/CtaSection.astro';
import MySection from '@/components/sections/<name>/MySection.astro';
---

<BaseLayout pageId="68a7c3839c5730b36415eda0" title="Page title - Pixaly" description="Page description">
  <div class="page-wrapper">
    <Navbar />
    <div class="main">
      <MySection />
      <CtaSection />
    </div>
    <Footer />
  </div>
</BaseLayout>
```

2. `pageId`: reuse the id of the existing page whose sections (and animations) you copied. Animations are tied to the page id plus each element's `data-w-id`; with an unknown id the page renders, but its scroll/load animations won't run. Elements with an inline `opacity:0` or `translate3d(...)` start state would then stay hidden or shifted, so either reuse a matching page id or remove those inline start styles. Navbar, footer and CTA animations work on every page.
3. Add the link to `src/config/menu.json` if it belongs in the navigation.

Page ids: home `68a49e4ee297ad1856e8eb14`, features `68a7c3839c5730b36415eda0`, pricing `68a7db20587ab6d00cc40a6a`, contact `68a7e14d43232886dd7fb6a4`, blog `68a7ca8af4668cb853afd254`, blog post `68a7d2ca8be8413d61fbe8c7`, license `68a904d59eb46837b67389e0`, changelog `68a906c73f715f3abe6104c7`, style guide `68a58ab30d7ef8b6669c19b3`, 404 `68a90890da8e3041fff5714d`, 401 `68a909f6c6d1111144cfc1b5`.

## New section

Create `src/components/sections/<page>/<Name>.astro` and paste the section markup. Reuse classes from `src/styles/pixaly.css` so it matches the design system. Use `/images/...`, `/videos/...` and `/documents/...` (Lottie JSON) paths for assets in `public/`. Write `{` and `}` in text as `&#123;` / `&#125;` (Astro reads braces as expressions).

## New CMS-driven page type

1. Add a content type in Strapi (`strapi/src/api/<name>/...`), see `content-management.md`.
2. Add its query to `COLLECTION_QUERIES` in `src/lib/strapi-queries.mjs`, and a collection in `src/content.config.ts` with a loader calling `fetchCollection('<plural-api-id>')` that maps media with `toMedia()`.
3. Add an accessor in `src/lib/cms.ts`.
4. Create `src/pages/<route>/[slug].astro` with `getStaticPaths()` returning one path per entry (see `src/pages/blog/[slug].astro`).
5. Run `npm run export:demo` so the bundled demo content includes it.
