'use client';

import { Lock } from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';

interface Props {
  /** ISO date the section unlocks. Undefined unlocks immediately. */
  revealDate?: string;
  /** Human label for the unlock date, e.g. "June 29, 2026". */
  revealLabel?: string;
  children: ReactNode;
}

/**
 * Renders its children blurred and non-interactive until {@link revealDate} arrives.
 * Starts locked on the server render (so there's never a hydration mismatch) and
 * unlocks on the client once the date has passed.
 */
export default function SectionReveal({ revealDate, revealLabel, children }: Props) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!revealDate) {
      setRevealed(true);
      return;
    }
    setRevealed(new Date() >= new Date(revealDate));
  }, [revealDate]);

  if (revealed) {
    return <>{children}</>;
  }

  return (
    <div className="relative overflow-hidden rounded-xl">
      <div aria-hidden className="pointer-events-none select-none blur-md" style={{ filter: 'blur(8px)' }}>
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-sm">
        <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/90 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm">
          <Lock className="h-4 w-4 text-gray-500" />
          {revealLabel ? `Unlocks ${revealLabel}` : 'Coming soon'}
        </span>
      </div>
    </div>
  );
}
