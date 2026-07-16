'use client';

import { ChevronDown } from 'lucide-react';

export default function ScrollHint({ targetId }: { targetId: string }) {
  return (
    <button
      type="button"
      onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })}
      aria-label="Scroll to next section"
      className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-[#315f78]/15 bg-white/50 p-2 text-[#315f78] shadow-sm backdrop-blur-md transition-colors hover:text-[#1B3A4B] motion-safe:animate-bounce"
    >
      <ChevronDown className="h-5 w-5" />
    </button>
  );
}
