'use client';

import { Link2 } from 'lucide-react';
import { useMemo, useState } from 'react';

import { LinkedInIcon, XIcon } from '@components/BrandIcons';

// X always counts any URL as this many characters against the 280-char limit, regardless of its real length.
const TWITTER_URL_RESERVED_CHARS = 23;
const TWITTER_CHAR_LIMIT = 280;

function truncateAtWordBoundary(text: string, maxLength: number): string {
  if (maxLength <= 0) return '';
  if (text.length <= maxLength) return text;

  const sliced = text.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const base = lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced;
  return `${base}…`;
}

export default function ShareRow({ appName, prompt, pageUrl }: { appName: string; prompt: string; pageUrl: string }) {
  const [copied, setCopied] = useState(false);

  const { twitterUrl, linkedinUrl } = useMemo(() => {
    const prefix = 'Here\'s the MCP app I built with @archestra_ai. I used the prompt: "';
    const suffix = '"';

    const excerptBudget = TWITTER_CHAR_LIMIT - TWITTER_URL_RESERVED_CHARS - prefix.length - suffix.length - 1; // -1 safety margin
    const excerpt = truncateAtWordBoundary(prompt, excerptBudget);
    const tweetText = `${prefix}${excerpt}${suffix}`;

    const fullText = `${prefix}${prompt}${suffix}`;

    return {
      twitterUrl: `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(pageUrl)}`,
      // LinkedIn's current share-offsite endpoint only accepts `url` (it scrapes OG tags for the rest); the legacy
      // shareArticle endpoint is the only one that still accepts prefilled text, so we use it for the untruncated text.
      linkedinUrl: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(pageUrl)}&title=${encodeURIComponent(appName)}&summary=${encodeURIComponent(fullText)}`,
    };
  }, [appName, prompt, pageUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be denied by the browser; nothing to recover here.
    }
  };

  const iconClass =
    'flex h-7 w-7 items-center justify-center rounded-full text-[#9aa5ad] transition hover:text-[#5e7080]';

  return (
    <div className="flex items-center gap-1">
      <a href={twitterUrl} target="_blank" rel="noopener noreferrer" aria-label="Share on X" className={iconClass}>
        <XIcon size={13} />
      </a>
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className={iconClass}
      >
        <LinkedInIcon size={15} />
      </a>
      <button type="button" onClick={handleCopy} aria-label="Copy link" className={iconClass}>
        <Link2 className="h-3.5 w-3.5" />
      </button>
      {copied && <span className="ml-1 text-xs font-medium text-[#d77d68]">Copied</span>}
    </div>
  );
}
