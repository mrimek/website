'use client';

import { Play } from 'lucide-react';
import { useRef, useState } from 'react';

export default function DemoVideo({
  videoUrl,
  posterUrl,
  appName,
  category,
}: {
  videoUrl: string;
  posterUrl: string;
  appName: string;
  category: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    videoRef.current?.play();
    setIsPlaying(true);
  };

  return (
    <button
      type="button"
      onClick={handlePlay}
      aria-label={`Play demo video for ${appName}`}
      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#315f78]/12 bg-[#f4f3f1]"
    >
      <video
        ref={videoRef}
        src={videoUrl}
        poster={posterUrl}
        controls={isPlaying}
        playsInline
        className="h-full w-full object-cover"
      />
      <span className="absolute right-3 top-3 rounded-full bg-[#eaf1f5] px-2.5 py-1 text-[11px] font-medium text-[#2c4a5c] shadow-sm">
        {category}
      </span>
      {!isPlaying && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/15 transition group-hover:bg-black/25">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg">
            <Play className="ml-1 h-6 w-6 fill-[#142838] text-[#142838]" />
          </span>
        </span>
      )}
    </button>
  );
}
