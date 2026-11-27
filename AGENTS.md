# Pixaly Astro theme

Read `.agents/skills/astro-template-guidance/SKILL.md` before changing pages, components, content, styles or scripts. It routes to the reference for each task.

Two rules apply everywhere:

- Never remove `data-w-id` attributes or inline animation start styles: the interaction runtime (`public/js/interactions.js`) drives every animation, menu, dropdown, accordion and form state through them.
- Keep each page's `pageId` on `BaseLayout`.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Blog content comes from Strapi (`strapi/`, port 1357) when `STRAPI_URL` is set in `.env`, otherwise from the bundled demo content.

## Documentation

Full documentation: https://docs.astro.build
