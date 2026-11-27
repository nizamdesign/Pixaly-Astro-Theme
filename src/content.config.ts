import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { fetchCollection, strapiUrl, toMedia, type StrapiMedia } from '@/lib/strapi';

/*
 * CMS collection, loaded from Strapi at build time (and on dev server start).
 *
 *   blogs  ← api::blog.blog
 *
 * Set STRAPI_URL (and STRAPI_TOKEN) in .env. Without STRAPI_URL the bundled
 * demo content is used (src/data/demo-content.json, see `npm run export:demo`).
 */

const media = z
  .object({
    url: z.string(),
    alt: z.string(),
    width: z.number().optional(),
    height: z.number().optional(),
    srcset: z.string().optional(),
  })
  .nullable();

interface StrapiBlog {
  slug: string;
  title: string;
  image?: StrapiMedia | null;
  authorName?: string | null;
  readTime?: string | null;
  date?: string | null;
  isFeatured?: boolean | null;
  content?: string | null;
  createdAt: string;
  publishedAt?: string | null;
}

const blogs = defineCollection({
  loader: async () => {
    if (!strapiUrl()) {
      console.info('[strapi] STRAPI_URL is not set: using the bundled demo content. Copy .env.example to .env to connect Strapi.');
    }
    const rows = await fetchCollection<StrapiBlog>('blogs');
    return rows.map((b, order) => ({
      id: b.slug,
      slug: b.slug,
      title: b.title,
      image: toMedia(b.image),
      authorName: b.authorName ?? '',
      readTime: b.readTime ?? '',
      // The post date shown on the site; falls back to the Strapi publish date.
      date: b.date ?? b.publishedAt ?? b.createdAt,
      isFeatured: b.isFeatured ?? false,
      content: b.content ?? '',
      // Position in the Strapi response, which is already sorted (see strapi-queries.mjs).
      order,
    }));
  },
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    image: media,
    authorName: z.string(),
    readTime: z.string(),
    date: z.coerce.date(),
    isFeatured: z.boolean(),
    content: z.string(),
    order: z.number(),
  }),
});

export const collections = { blogs };
