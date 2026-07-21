import Link from 'next/link';

import Footer from '@components/Footer';
import Header from '@components/Header';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-[#1d3445]">
      <Header />
      <main className="mx-auto flex w-full max-w-[1320px] flex-col items-center px-5 py-24 text-center sm:px-8 lg:px-14">
        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#142838]">App not found</h1>
        <p className="mt-3 max-w-md text-base leading-6 text-[#526979]">
          That gallery entry doesn&apos;t exist, or hasn&apos;t been published yet.
        </p>
        <Link
          href="/apps-hackathon/gallery"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-[#1B3A4B] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(27,58,75,0.22)] transition hover:bg-[#244C61]"
        >
          Back to gallery
        </Link>
      </main>
      <Footer />
    </div>
  );
}
