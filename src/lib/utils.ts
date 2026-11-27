/** Normalise a path for comparison: no trailing slash, no .html, "/" for the root. */
export function normalizePath(path: string): string {
  const clean = path.split(/[?#]/)[0].replace(/\.html$/, '').replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

/**
 * Links that point at the current page get `w--current` and aria-current="page",
 * computed at build time (the original marks them the same way).
 */
export function isCurrentPath(pathname: string, href: string): boolean {
  if (!href.startsWith('/')) return false;
  return normalizePath(pathname) === normalizePath(href);
}

/** href, class (with `w--current` on the current page) and aria-current for a nav link. */
export function linkAttrs(pathname: string, href: string, base: string) {
  const current = isCurrentPath(pathname, href);
  return { href, class: current ? `${base} w--current` : base, 'aria-current': current ? ('page' as const) : undefined };
}
