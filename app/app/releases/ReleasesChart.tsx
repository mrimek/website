import { MonthlyReleaseCount } from './types';

interface Props {
  monthly: MonthlyReleaseCount[];
  ok: boolean;
}

/**
 * Pure server-rendered bar chart of releases per month. Intentionally dependency-free
 * (plain flex columns) so it ships zero client JS.
 */
export default function ReleasesChart({ monthly, ok }: Props) {
  const max = Math.max(1, ...monthly.map((m) => m.count));

  if (!ok) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-600">
        Release data is taking a breather. Check{' '}
        <a
          href="https://github.com/archestra-ai/archestra/releases"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline hover:text-blue-700"
        >
          the releases on GitHub
        </a>{' '}
        in the meantime.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 md:p-8">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="text-sm font-medium uppercase tracking-wide text-gray-500">Releases per month</h2>
        <span className="text-xs text-gray-400">last {monthly.length} months · archestra-ai/archestra</span>
      </div>

      <div className="flex h-56 items-end justify-between gap-1.5 sm:gap-3">
        {monthly.map((m) => (
          <div key={m.month} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
            <span className="text-xs font-medium text-gray-700 tabular-nums">{m.count}</span>
            <div
              className="w-full rounded-t-md bg-blue-500 transition-colors group-hover:bg-blue-600"
              style={{ height: `${(m.count / max) * 100}%`, minHeight: m.count > 0 ? '4px' : '2px' }}
              title={`${m.count} release${m.count === 1 ? '' : 's'}`}
            />
            <span className="text-[11px] text-gray-500 whitespace-nowrap">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
