import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import Footer from '@components/Footer';
import Header from '@components/Header';
import constants from '@constants';

import { getGithubBuilder } from './lib/github';
import { getSubmissions } from './lib/submissions';

const {
  website: { urls: websiteUrls },
} = constants;

const TITLE = 'Archestra Apps Hackathon Gallery';
const DESCRIPTION =
  'New Archestra apps are landing all week. Explore the demos, steal a prompt, or build and submit your own.';
const PAGE_URL = `${websiteUrls.base}/apps-hackathon/gallery`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: PAGE_URL,
  },
};

export default async function AppsHackathonGalleryPage() {
  const submissions = getSubmissions();
  const builders = await Promise.all(
    submissions.map((submission) => getGithubBuilder(submission.builder.githubHandle))
  );

  return (
    <div className="min-h-screen bg-white text-[#1d3445]">
      <Header />
      <main>
        <section className="bg-[linear-gradient(180deg,#fff6f2_0%,#ffffff_100%)] py-16 sm:py-20">
          <div className="mx-auto w-full max-w-[1320px] px-5 text-center sm:px-8 lg:px-14">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#5e7080]">Gallery</p>
            <h1 className="text-3xl font-semibold tracking-[-0.02em] text-[#142838] sm:text-4xl md:text-5xl">
              Archestra Apps Hackathon Gallery
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-7 text-[#415768]">{DESCRIPTION}</p>
            <Link
              href="/apps-hackathon"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-[#1B3A4B] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(27,58,75,0.22)] transition hover:bg-[#244C61]"
            >
              Join Hackathon
            </Link>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {submissions.map((submission, index) => (
                <Link
                  key={submission.slug}
                  href={`/apps-hackathon/gallery/${submission.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#315f78]/12 bg-white transition hover:border-[#315f78]/30"
                >
                  <div className="relative aspect-[6/7] w-full shrink-0 overflow-hidden bg-[#f4f3f1]">
                    <Image
                      src={submission.demo.thumbnailUrl}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-2 top-2 rounded-full bg-[#eaf1f5] px-2.5 py-1 text-[11px] font-medium text-[#2c4a5c] shadow-sm">
                      {submission.category}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-5">
                    <h2 className="text-[18px] font-medium text-[#142838]">{submission.appName}</h2>
                    <p className="text-base leading-6 text-[#5e7080]">{submission.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {submission.mcpServers.map((server) => (
                        <span
                          key={server.name}
                          className="rounded-full bg-[#fff1ec] px-2 py-0.5 text-[11px] font-medium text-[#b1503c]"
                        >
                          {server.name}
                        </span>
                      ))}
                    </div>
                    <p className="mt-auto truncate text-xs text-[#708492]">{builders[index].displayName}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
