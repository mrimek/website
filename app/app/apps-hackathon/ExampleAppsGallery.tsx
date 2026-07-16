'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

type ExampleApp = {
  src: string;
  alt: string;
  caption: string;
  rotate: string;
  shift: string;
  width: number;
  height: number;
};

export default function ExampleAppsGallery({ apps }: { apps: ExampleApp[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  const activeApp = selectedIndex === null ? null : apps[selectedIndex];

  return (
    <>
      <div className="flex flex-wrap items-start justify-center gap-x-6 gap-y-10 px-2 py-2">
        {apps.map((app, index) => (
          <button
            key={app.src}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className={`w-36 shrink-0 cursor-pointer sm:w-44 ${app.rotate} ${app.shift}`}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border-4 border-white shadow-lg transition-transform duration-300 hover:rotate-0 hover:scale-105 hover:shadow-xl">
              <Image src={app.src} alt={app.alt} fill sizes="176px" className="object-cover" />
            </div>
            <p className="mt-3 text-center text-xs leading-5 text-[#526979]">{app.caption}</p>
          </button>
        ))}
      </div>

      {activeApp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeApp.caption}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-4 bg-[#0c1922]/80 p-6 backdrop-blur-sm"
        >
          <Image
            src={activeApp.src}
            alt={activeApp.alt}
            width={activeApp.width}
            height={activeApp.height}
            className="h-auto max-h-[75vh] w-auto max-w-[90vw] rounded-lg object-contain shadow-2xl"
          />
          <p className="text-center text-sm font-medium text-white">{activeApp.caption}</p>
        </div>
      )}
    </>
  );
}
