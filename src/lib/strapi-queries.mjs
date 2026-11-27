/**
 * Strapi REST queries for the theme's collections. Shared by the content
 * loader (src/content.config.ts) and scripts/export-demo-content.mjs, so the
 * bundled demo content always has the same shape as live Strapi responses.
 */

/** Plural API id → query params (populate, sort). */
export const COLLECTION_QUERIES = {
  blogs: {
    // Newest first by publish date; posts with the same date keep their creation order.
    sort: ['date:desc', 'createdAt:desc'],
    populate: { image: true },
  },
};

/**
 * Serialise a nested object into Strapi's bracket query syntax.
 * @param {unknown} value
 * @param {string} [prefix]
 * @returns {string[]}
 */
export function toQuery(value, prefix = '') {
  if (value === undefined || value === null) return [];
  if (Array.isArray(value)) return value.flatMap((v, i) => toQuery(v, `${prefix}[${i}]`));
  if (typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => toQuery(v, prefix ? `${prefix}[${k}]` : k));
  }
  return [`${encodeURIComponent(prefix)}=${encodeURIComponent(String(value))}`];
}
