/**
 * ───────────────────────────────────────────────────────────────────────────
 *  AI ASSISTANT INSTRUCTIONS — READ BEFORE RENAMING OR DELETING ROUTES
 * ───────────────────────────────────────────────────────────────────────────
 *
 *  Permanent (301) redirects for URLs that no longer exist or were renamed.
 *  Imported by `next.config.mjs` and returned from `redirects()`.
 *
 *  Docs-page redirects (`/docs/<slug>`) live in `docs/redirects.json` in the
 *  archestra repo and are merged in below — only non-docs routes go here.
 *
 *  WHEN to add an entry here:
 *    - You renamed, moved, or deleted a public route (page, blog post,
 *      catalog slug, marketing URL, etc.) that may have inbound links or be
 *      indexed by search engines.
 *    - You fixed a typo in a route segment that was already shipped.
 *    - You consolidated two routes into one.
 *    - The Search Console 404 report flags a stale URL with an obvious
 *      modern equivalent.
 *
 *  WHEN NOT to add an entry:
 *    - The old URL never shipped publicly (no inbound links, never indexed).
 *      Just delete the route.
 *    - There is no clean modern equivalent — let it 404 so Google drops it.
 *      A redirect to an unrelated page is worse than a 404.
 *    - The 404 originates from junk paths scraped out of third-party
 *      content (e.g. relative paths inside MCP server READMEs that Google
 *      parsed as URLs). Adding redirects for these pollutes the table
 *      without SEO benefit.
 *
 *  HOW to add an entry:
 *    1. Append `{ source, destination, permanent: true }` to the array.
 *       `source` is the OLD path. `destination` is the CURRENT path.
 *       Use `permanent: true` (308 in Next, treated as 301 by Google) for
 *       renames. Use `permanent: false` (307) only for genuinely temporary
 *       moves.
 *    2. Group entries by reason with a short comment header.
 *    3. Do NOT chain redirects — point old URLs directly at the final
 *       destination, even if that means updating an older entry.
 *    4. Verify locally:
 *         curl -sI http://localhost:3001<source>
 *       Expected: HTTP 308 with `location: <destination>`.
 *
 *  Anything beyond simple path renames (regex sources, host-based rules,
 *  conditional redirects) belongs in `next.config.mjs` directly.
 * ───────────────────────────────────────────────────────────────────────────
 */
import fs from 'node:fs';
import path from 'node:path';

// Docs redirects from the archestra repo; path resolution mirrors app/docs/lib/get-docs-path.ts.
function loadDocsRedirects() {
  const candidates = [
    path.join(process.cwd(), '../../archestra/docs/redirects.json'),
    path.join(process.cwd(), '.platform-docs/redirects.json'),
  ];

  for (const file of candidates) {
    if (!fs.existsSync(file)) continue;
    let redirects;
    try {
      ({ redirects } = JSON.parse(fs.readFileSync(file, 'utf8')));
      if (!Array.isArray(redirects)) throw new Error('"redirects" is not an array');
    } catch (error) {
      // Fail the build loudly: silently dropping redirects would 404 indexed URLs.
      throw new Error(`old-links-redirect: invalid docs redirects file ${file}: ${error.message}`);
    }
    return redirects.map(({ source, destination, permanent }) => ({
      source,
      destination,
      permanent: permanent ?? true,
    }));
  }

  console.warn(
    'old-links-redirect: docs/redirects.json not found in archestra checkout or .platform-docs; docs redirects skipped'
  );
  return [];
}

/** @type {import('next').NextConfig['redirects'] extends () => Promise<infer R> ? R : never} */
const siteRedirects = [
  // Community calls page was removed when the careers page landed (#420);
  // the community stream is the current community hub.
  {
    source: '/community-calls',
    destination: '/community-stream',
    permanent: true,
  },

  // /state-of-mcp page was removed; the blog snapshot is the closest equivalent.
  {
    source: '/state-of-mcp',
    destination: '/blog/state-of-mcp-2026',
    permanent: true,
  },

  // Slack channels #social and #development were deleted; only #general remains.
  {
    source: '/community-stream/social/:path*',
    destination: '/community-stream/general',
    permanent: true,
  },
  {
    source: '/community-stream/development/:path*',
    destination: '/community-stream/general',
    permanent: true,
  },
];

export const oldLinksRedirects = [...loadDocsRedirects(), ...siteRedirects];
