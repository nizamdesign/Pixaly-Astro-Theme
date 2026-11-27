# Page configuration

## `src/config/config.json`

- `site.title`: default `<title>` and social title (home page)
- `site.base_url`: production URL; used for canonical URLs, Open Graph image URLs and the sitemap. **Set this (or `SITE_URL`) before deploying.**
- `site.lang`, `site.favicon`, `site.apple_touch_icon`, `site.logo` (navbar and footer)
- `metadata.description`, `metadata.og_image` (path in `public/`), `metadata.twitter_card`
- `footer.credits[]` (`label`, `name`, `url`): the line under the footer
- `social[]` (`name`, `url`, `new_tab`): footer icons. `name` picks the icon in `SocialIcon.astro`

## `src/config/menu.json`

- `main[]`: navbar links before the "Pages" dropdown (`name`, `url`). The first entry is also the logo link.
- `dropdown.name` and `dropdown.groups[]` (`title`, `links[]`): the dropdown columns. `/blog/:latest` links to the newest blog post.
- `after_dropdown[]`: links after the dropdown
- `menu_button`: the button at the end of the mobile menu ("Sign up")
- `button`: the navbar button ("Contact us")
- `footer.left[]`, `footer.right[]`: the two footer link columns

The current page's links get `w--current` and `aria-current="page"` automatically.

## Per-page SEO

Pass `title`, `description`, `image`, `type`, `noindex` to `BaseLayout`. Blog post pages use the post title, the first paragraph as description and the post image. `/401` and `/404` are `noindex` and excluded from the sitemap.
