export interface GithubBuilder {
  handle: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  profileUrl: string;
}

/** Looks up a builder's public GitHub profile at build time, falling back to the raw handle if it can't be found. */
export async function getGithubBuilder(handle: string): Promise<GithubBuilder> {
  const profileUrl = `https://github.com/${handle}`;

  try {
    const response = await fetch(`https://api.github.com/users/${handle}`, {
      headers: { Accept: 'application/vnd.github+json' },
      // Cached across the build/ISR window so a rebuild doesn't re-hit the GitHub API for every page.
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return { handle, displayName: handle, profileUrl };
    }

    const data = await response.json();
    return {
      handle,
      displayName: typeof data.name === 'string' && data.name.trim() ? data.name : handle,
      avatarUrl: typeof data.avatar_url === 'string' ? data.avatar_url : undefined,
      bio: typeof data.bio === 'string' && data.bio.trim() ? data.bio : undefined,
      profileUrl,
    };
  } catch {
    return { handle, displayName: handle, profileUrl };
  }
}
