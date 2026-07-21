'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export default function PromptBlock({ prompt }: { prompt: string }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = textRef.current;
    if (el) setIsOverflowing(el.scrollHeight > el.clientHeight + 1);
  }, [prompt]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be denied by the browser; nothing to recover here.
    }
  };

  return (
    <div className="flex flex-1 flex-col rounded-lg border border-[#315f78]/12 bg-white p-4">
      <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d77d68]">The Prompt</p>

      {/*
        min-h-0 is required here: without it, a flex item's default min-height:auto lets its content
        (the prompt text) grow past the space flex-1 allocates, which is exactly what used to push the
        metadata/creator cards below it down for longer prompts.
      */}
      <div className="relative mt-2 min-h-0 flex-1">
        <p
          ref={textRef}
          className="h-full overflow-y-auto whitespace-pre-wrap pr-1 font-mono text-sm leading-6 text-[#1d3445]"
        >
          {prompt}
        </p>
        {isOverflowing && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white to-transparent" />
        )}
      </div>

      <div className="mt-3 flex shrink-0 items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center rounded-full bg-[#1B3A4B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#244C61]"
        >
          {copied ? 'Copied ✓' : 'Copy prompt'}
        </button>
        <Link
          href="/docs/platform-quickstart"
          className="text-xs font-medium text-[#d77d68] transition-colors hover:text-[#142838]"
        >
          Build in Archestra →
        </Link>
      </div>
    </div>
  );
}
