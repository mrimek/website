/**
 * Placeholder Apps Hackathon gallery data.
 *
 * The real submission mechanism and storage are being built separately. Every page in
 * this section reads through `getSubmissions()` / `getSubmissionBySlug()` so swapping
 * in the real data source later means changing this file only, not the pages.
 */

export interface HackathonMcpServer {
  name: string;
  /** Slug of an existing /mcp-catalog/[name] entry, e.g. "slack__remote-mcp". Omit if there's no catalog match. */
  catalogSlug?: string;
  /** Direct URL for servers that aren't in the catalog. Omit if there's no reliable link. */
  url?: string;
}

export const HACKATHON_CATEGORIES = ['Games & Experiments', 'Workflows', 'Data & Dashboards'] as const;
export type HackathonCategory = (typeof HACKATHON_CATEGORIES)[number];

export interface HackathonSubmission {
  slug: string;
  appName: string;
  /** One sentence. */
  description: string;
  category: HackathonCategory;
  /** One paragraph. */
  prompt: string;
  mcpServers: HackathonMcpServer[];
  demo: {
    videoUrl: string;
    durationSeconds: number;
    thumbnailUrl: string;
  };
  /** Dedicated share/OG image. Falls back to demo.thumbnailUrl (poster) or a generic card (og:image) when absent. */
  screenshotUrl?: string;
  builder: {
    githubHandle: string;
  };
  /** ISO date, e.g. "2026-07-23". */
  buildDate: string;
  /** Number of prompts/iterations it took to build the app. */
  iterationCount?: number;
  /** Free text, e.g. "Claude Sonnet". */
  modelUsed?: string;
}

const SUBMISSIONS: HackathonSubmission[] = [
  {
    slug: 'portfolio-dashboard',
    appName: 'Portfolio Dashboard',
    description: 'A live overview of revenue, margin, and expenses across every deal in the portfolio.',
    category: 'Data & Dashboards',
    prompt:
      'Build me a dashboard that shows revenue, margin, and expenses for each portfolio company, pulled from our ' +
      'finance spreadsheet. Group by quarter, flag anything where margin dropped more than 10% quarter over quarter, ' +
      'and let me click into a company to see its full expense breakdown.',
    mcpServers: [{ name: 'Google Sheets' }, { name: 'Slack', catalogSlug: 'slack__remote-mcp' }],
    demo: {
      videoUrl: '/apps-hackathon/gallery/demo/portfolio-dashboard.mp4',
      durationSeconds: 18,
      thumbnailUrl: '/blog/2026-07-10-new-apps-portfolio-dashboard.webp',
    },
    screenshotUrl: '/blog/2026-07-10-new-apps-portfolio-dashboard.webp',
    builder: {
      githubHandle: 'octocat',
    },
    buildDate: '2026-07-23',
    iterationCount: 14,
    modelUsed: 'Claude Sonnet',
  },
  {
    slug: 'pub-round-ledger',
    appName: 'Pub Round Ledger',
    description: "Tracks who's bought the last round so the London office stops arguing about it.",
    category: 'Workflows',
    prompt:
      "Build me an app that tracks pub round debts for the London office. Anyone can log a round they've bought " +
      'and who was there; split the cost evenly and keep a running balance per person. Post a weekly summary to ' +
      'Slack showing who owes the most.',
    mcpServers: [{ name: 'Slack', catalogSlug: 'slack__remote-mcp' }, { name: 'Google Sheets' }],
    demo: {
      videoUrl: '/apps-hackathon/gallery/demo/pub-round-ledger.mp4',
      durationSeconds: 14,
      thumbnailUrl: '/blog/2026-07-10-new-apps-beer-round.webp',
    },
    builder: {
      githubHandle: 'octocat',
    },
    buildDate: '2026-07-24',
    iterationCount: 9,
    modelUsed: 'Claude Opus',
  },
  {
    slug: 'neon-dodge',
    appName: 'Neon Dodge',
    description: 'A neon obstacle-dodging mini game that posts high scores straight to Slack.',
    category: 'Games & Experiments',
    prompt:
      'Build me a simple neon-styled dodge game - arrow keys to move, obstacles speed up over time, game over on ' +
      'collision. Keep a local high score, and when someone beats it, post their name and score to the ' +
      '#apps-hackathon Slack channel.',
    mcpServers: [{ name: 'Slack', catalogSlug: 'slack__remote-mcp' }],
    demo: {
      videoUrl: '/apps-hackathon/gallery/demo/neon-dodge.mp4',
      durationSeconds: 12,
      thumbnailUrl: '/blog/2026-07-10-new-apps-neon-dodge.webp',
    },
    builder: {
      githubHandle: 'octocat',
    },
    buildDate: '2026-07-25',
    iterationCount: 21,
  },
];

export function getSubmissions(): HackathonSubmission[] {
  return SUBMISSIONS;
}

export function getSubmissionBySlug(slug: string): HackathonSubmission | undefined {
  return SUBMISSIONS.find((submission) => submission.slug === slug);
}

/** Stable-order prev/next, wrapping at the ends. Undefined only if the slug itself isn't found. */
export function getAdjacentSubmissions(
  slug: string
): { prev: HackathonSubmission; next: HackathonSubmission } | undefined {
  const index = SUBMISSIONS.findIndex((submission) => submission.slug === slug);
  if (index === -1) return undefined;

  const prev = SUBMISSIONS[(index - 1 + SUBMISSIONS.length) % SUBMISSIONS.length];
  const next = SUBMISSIONS[(index + 1) % SUBMISSIONS.length];
  return { prev, next };
}

/** Other submissions in the same category, stable order, for the "Suggested apps" strip. */
export function getRelatedSubmissions(slug: string, category: HackathonCategory, limit = 3): HackathonSubmission[] {
  return SUBMISSIONS.filter((submission) => submission.slug !== slug && submission.category === category).slice(
    0,
    limit
  );
}
