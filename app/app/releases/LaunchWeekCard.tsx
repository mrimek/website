import { ArrowRight, Calendar } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { LaunchWeek } from './types';
import { formatDate } from './utils';

interface Props {
  launchWeek: LaunchWeek;
  /** "banner" = full-width feature row (releases page); "compact" = grid card (blog). */
  variant?: 'banner' | 'compact';
}

export default function LaunchWeekCard({ launchWeek: lw, variant = 'banner' }: Props) {
  const isUpcoming = lw.status === 'upcoming';

  const meta = (
    <div className="mb-3 flex items-center gap-3">
      {isUpcoming ? (
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          Coming {formatDate(lw.date)}
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 text-xs text-gray-600">
          <Calendar className="h-3 w-3" />
          {formatDate(lw.date)}
        </span>
      )}
    </div>
  );

  const topics = lw.topics.length > 0 && (
    <div className="mb-5 flex flex-wrap gap-2">
      {lw.topics.map((topic) => (
        <span
          key={topic}
          className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-700"
        >
          {topic}
        </span>
      ))}
    </div>
  );

  const cta = (
    <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 transition-all group-hover:gap-2">
      {isUpcoming ? 'Preview Launch Week' : 'Read more'}
      <ArrowRight className="h-4 w-4" />
    </span>
  );

  if (variant === 'compact') {
    return (
      <Link
        href={`/releases/${lw.slug}`}
        className={`group flex h-full flex-col rounded-lg border bg-white p-6 transition-shadow hover:shadow-lg ${
          isUpcoming ? 'border-dashed border-gray-300' : 'border-gray-200'
        }`}
      >
        {meta}
        <h3 className="mb-2 text-xl font-bold text-gray-900">{lw.title}</h3>
        <p className="mb-4 line-clamp-3 flex-grow text-sm leading-relaxed text-gray-700">{lw.excerpt}</p>
        {topics}
        <div className="mt-auto">{cta}</div>
      </Link>
    );
  }

  return (
    <Link
      href={`/releases/${lw.slug}`}
      className={`group block w-full overflow-hidden rounded-xl border bg-white transition-shadow hover:shadow-lg ${
        isUpcoming ? 'border-dashed border-gray-300' : 'border-gray-200'
      }`}
    >
      <article className="flex flex-col gap-6 p-8 md:flex-row md:items-center md:p-10">
        <div className="flex-1">
          {meta}
          <h3 className="mb-3 text-2xl font-bold text-gray-900 md:text-3xl">{lw.title}</h3>
          <p className="mb-5 max-w-2xl text-base leading-relaxed text-gray-700">{lw.excerpt}</p>
          {topics}
          {cta}
        </div>

        {lw.image && (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-gray-100 md:w-80 md:shrink-0">
            <Image
              src={lw.image}
              alt={lw.title}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 20rem, 100vw"
            />
          </div>
        )}
      </article>
    </Link>
  );
}
