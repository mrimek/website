export interface MonthlyReleaseCount {
  /** First day of the month, ISO date e.g. "2026-06-01". */
  month: string;
  /** Short human label e.g. "Jun" (with year appended in January for clarity). */
  label: string;
  count: number;
}

export interface ReleaseStats {
  monthly: MonthlyReleaseCount[];
  /** Total releases counted across the window. */
  total: number;
  /** Whether the GitHub data could be fetched. When false the page shows a graceful fallback. */
  ok: boolean;
}

export interface LaunchWeekSection {
  /** Section heading, e.g. "Apps". */
  title: string;
  /** Optional one-line teaser shown even while the section is locked. */
  teaser?: string;
  /** ISO date the section unlocks. When in the future the body renders blurred. */
  date?: string;
  /** Markdown body revealed once the date arrives. */
  body: string;
}

export interface LaunchWeek {
  slug: string;
  title: string;
  date?: string;
  author: string;
  excerpt: string;
  content: string;
  readingTime: string;
  image?: string;
  imageHeight?: number;
  imageWidth?: number;
  /** Themes covered in this launch week, e.g. ["Apps", "Sandboxes"]. */
  topics: string[];
  /** Per-day sections that unlock on their own dates. */
  sections: LaunchWeekSection[];
  /** "upcoming" renders a teaser card; "published" means the week has fully landed. */
  status: 'upcoming' | 'published';
}
