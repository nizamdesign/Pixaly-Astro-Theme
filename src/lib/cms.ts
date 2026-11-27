import { getCollection, type CollectionEntry } from 'astro:content';
import { marked } from 'marked';
import { absoluteMediaUrl } from '@/lib/strapi';

export type BlogEntry = CollectionEntry<'blogs'>['data'] & {
  /** Rich text rendered to HTML. */
  contentHtml: string;
  /** Plain-text summary of the content, used for meta descriptions. */
  excerpt: string;
  /** Post date as shown in the design, e.g. "October 5, 2025". */
  dateLabel: string;
};

/** Rich text is Markdown (raw HTML is passed through). Media paths point at Strapi. */
function renderRichText(source: string): string {
  const html = marked.parse(source, { async: false, gfm: true }) as string;
  return html.replace(/(src|href)="(\/uploads\/[^"]+)"/g, (_, attr, url) => `${attr}="${absoluteMediaUrl(url)}"`);
}

function excerpt(html: string, max = 160): string {
  const paragraph = html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? html;
  const text = paragraph.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : text;
}

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

let cache: Promise<BlogEntry[]> | undefined;

/** Published blog posts, newest first (the order of the original lists). */
export function getBlogs(): Promise<BlogEntry[]> {
  cache ??= getCollection('blogs').then((entries) =>
    entries
      .map((e) => {
        const contentHtml = renderRichText(e.data.content);
        return { ...e.data, contentHtml, excerpt: excerpt(contentHtml), dateLabel: dateFormat.format(e.data.date) };
      })
      .sort((a, b) => a.order - b.order),
  );
  return cache;
}

/** The featured slot on /blog: posts marked "Is featured". */
export async function getFeaturedBlogs(): Promise<BlogEntry[]> {
  return (await getBlogs()).filter((b) => b.isFeatured);
}

/** The "Our all blogs" grid on /blog: every post that is not featured. */
export async function getUnfeaturedBlogs(): Promise<BlogEntry[]> {
  return (await getBlogs()).filter((b) => !b.isFeatured);
}

/** "Related blogs" on a post page: the newest other posts. */
export async function getRelatedBlogs(slug: string, limit = 2): Promise<BlogEntry[]> {
  return (await getBlogs()).filter((b) => b.slug !== slug).slice(0, limit);
}
