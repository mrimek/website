import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';
import readingTime from 'reading-time';

import constants from '@constants';
import { getPublicImageSize } from '@lib/image-size';

import { LaunchWeek, LaunchWeekSection, MonthlyReleaseCount, ReleaseStats } from './types';

const {
  github: {
    archestra: {
      archestra: { releasesApiUrl },
    },
  },
} = constants;

/** How many trailing months to render in the chart. */
const MONTHS_WINDOW = 12;
/** Cap on GitHub API pages (100 releases each) to bound build-time requests. */
const MAX_PAGES = 6;

interface GitHubRelease {
  published_at: string | null;
  draft: boolean;
}

function monthKey(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${y}-${m}-01`;
}

function monthLabel(date: Date): string {
  const month = date.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });
  // Disambiguate year boundaries by tagging January with its year.
  return date.getUTCMonth() === 0 ? `${month} '${String(date.getUTCFullYear()).slice(2)}` : month;
}

/**
 * Fetch published releases from the Archestra product repo and bucket them into the
 * trailing {@link MONTHS_WINDOW} months. Falls back to `ok: false` (rendered as an
 * empty-state) if GitHub is unreachable or rate-limited so the build never breaks.
 */
export async function getReleaseStats(): Promise<ReleaseStats> {
  // Pre-seed every month in the window so the chart has no gaps.
  const buckets = new Map<string, MonthlyReleaseCount>();
  const now = new Date();
  for (let i = MONTHS_WINDOW - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    buckets.set(monthKey(d), { month: monthKey(d), label: monthLabel(d), count: 0 });
  }
  const windowStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (MONTHS_WINDOW - 1), 1));

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'archestra-website',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  let total = 0;
  try {
    for (let page = 1; page <= MAX_PAGES; page++) {
      const res = await fetch(`${releasesApiUrl}?per_page=100&page=${page}`, {
        headers,
        // Refresh roughly hourly; release cadence is daily so this is plenty fresh.
        next: { revalidate: 3600 },
      });
      if (!res.ok) {
        // First page failing means we have no data at all.
        if (page === 1) return { monthly: [...buckets.values()], total: 0, ok: false };
        break;
      }
      const releases: GitHubRelease[] = await res.json();
      if (releases.length === 0) break;

      let reachedWindowEnd = false;
      for (const release of releases) {
        if (release.draft || !release.published_at) continue;
        const published = new Date(release.published_at);
        if (published < windowStart) {
          reachedWindowEnd = true;
          continue;
        }
        const bucket = buckets.get(monthKey(published));
        if (bucket) {
          bucket.count++;
          total++;
        }
      }

      // Releases come newest-first; once a full page predates the window we can stop.
      if (reachedWindowEnd || releases.length < 100) break;
    }
  } catch {
    return { monthly: [...buckets.values()], total: 0, ok: false };
  }

  return { monthly: [...buckets.values()], total, ok: true };
}

// ---------------------------------------------------------------------------
// Launch Week articles (markdown-backed, mirrors the blog content pipeline).
// ---------------------------------------------------------------------------

const launchWeeksDirectory = path.join(process.cwd(), 'app/releases/content');

function parseLaunchWeek(fileName: string): LaunchWeek {
  const slug = fileName.replace(/\.md$/, '');
  const fullPath = path.join(launchWeeksDirectory, fileName);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const stats = readingTime(content);
  const imageSize = getPublicImageSize(data.image);

  const sections: LaunchWeekSection[] = Array.isArray(data.sections)
    ? data.sections.map((s: Record<string, unknown>) => ({
        title: String(s.title ?? ''),
        teaser: s.teaser ? String(s.teaser) : undefined,
        date: s.date ? String(s.date) : undefined,
        body: String(s.body ?? ''),
      }))
    : [];

  return {
    slug,
    title: data.title || slug,
    date: data.date,
    author: data.author || 'Archestra Team',
    excerpt: data.description || data.excerpt || content.slice(0, 200) + '...',
    content,
    readingTime: stats.text,
    image: data.image,
    imageHeight: imageSize?.height,
    imageWidth: imageSize?.width,
    topics: Array.isArray(data.topics) ? data.topics : [],
    sections,
    status: data.status === 'upcoming' ? 'upcoming' : 'published',
  };
}

export function getAllLaunchWeeks(): LaunchWeek[] {
  if (!fs.existsSync(launchWeeksDirectory)) {
    return [];
  }

  try {
    return fs
      .readdirSync(launchWeeksDirectory)
      .filter((fileName) => fileName.endsWith('.md'))
      .map(parseLaunchWeek)
      .sort((a, b) => {
        if (!a.date && !b.date) return 0;
        if (!a.date) return 1;
        if (!b.date) return -1;
        return new Date(b.date).getTime() - new Date(a.date).getTime(); // Newest first
      });
  } catch (error) {
    console.error('Error reading launch weeks:', error);
    return [];
  }
}

export function getLaunchWeekBySlug(slug: string): LaunchWeek | undefined {
  const fullPath = path.join(launchWeeksDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) {
    return undefined;
  }
  return parseLaunchWeek(`${slug}.md`);
}

export function formatDate(dateString: string | undefined): string {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
