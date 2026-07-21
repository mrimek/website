/** ISO 8601 duration (e.g. "PT18S", "PT1M30S") for structured data - not shown in the UI. */
export function formatIso8601Duration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.round(totalSeconds % 60);
  return `PT${minutes > 0 ? `${minutes}M` : ''}${seconds}S`;
}

export function formatBuildDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
