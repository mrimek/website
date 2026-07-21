import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ReactNode } from 'react';

import Footer from '@components/Footer';
import Header from '@components/Header';
import constants from '@constants';

import CtaBand from '../CtaBand';
import { formatBuildDate, formatIso8601Duration } from '../lib/format';
import { getGithubBuilder } from '../lib/github';
import {
  HackathonMcpServer,
  getAdjacentSubmissions,
  getRelatedSubmissions,
  getSubmissionBySlug,
  getSubmissions,
} from '../lib/submissions';
import DemoVideo from './DemoVideo';
import PromptBlock from './PromptBlock';
import ShareRow from './ShareRow';

const {
  website: { urls: websiteUrls },
} = constants;

const toAbsoluteUrl = (path: string) => (path.startsWith('http') ? path : `${websiteUrls.base}${path}`);

function getMcpServerHref(server: HackathonMcpServer): string | undefined {
  if (server.catalogSlug) return `/mcp-catalog/${server.catalogSlug}`;
  if (server.url) return server.url;
  if (server.name.trim()) return `/mcp-catalog?search=${encodeURIComponent(server.name)}`;
  return undefined;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getSubmissions().map((submission) => ({ slug: submission.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const submission = getSubmissionBySlug(slug);

  if (!submission) {
    return {
      title: 'App Not Found — Archestra Apps Hackathon',
    };
  }

  const title = `${submission.appName} - built with Archestra Apps`;
  const pageUrl = `${websiteUrls.base}/apps-hackathon/gallery/${submission.slug}`;

  return {
    title,
    description: submission.description,
    openGraph: {
      title,
      description: submission.description,
      url: pageUrl,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: submission.description,
    },
    alternates: {
      canonical: pageUrl,
    },
  };
}

export default async function AppsHackathonGalleryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const submission = getSubmissionBySlug(slug);

  if (!submission) {
    notFound();
  }

  const builder = await getGithubBuilder(submission.builder.githubHandle);
  const adjacent = getAdjacentSubmissions(submission.slug);
  const relatedSubmissions = getRelatedSubmissions(submission.slug, submission.category, 3);

  const pageUrl = `${websiteUrls.base}/apps-hackathon/gallery/${submission.slug}`;
  const posterUrl = submission.screenshotUrl ?? submission.demo.thumbnailUrl;

  const creativeWorkJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: submission.appName,
    description: submission.description,
    author: {
      '@type': 'Person',
      name: builder.displayName,
      url: builder.profileUrl,
    },
  };

  const videoJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: submission.appName,
    description: submission.description,
    thumbnailUrl: [toAbsoluteUrl(posterUrl)],
    uploadDate: submission.buildDate,
    duration: formatIso8601Duration(submission.demo.durationSeconds),
    contentUrl: toAbsoluteUrl(submission.demo.videoUrl),
  };

  const facts: { label: string; content: ReactNode }[] = [
    {
      label: 'MCP Servers Used',
      content: (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {submission.mcpServers.map((server) => {
            const href = getMcpServerHref(server);
            const chipClass = 'rounded-full bg-[#fff1ec] px-2 py-0.5 text-[11px] font-medium text-[#b1503c] transition';
            if (!href) {
              return (
                <span key={server.name} className={chipClass}>
                  {server.name}
                </span>
              );
            }
            const isExternal = Boolean(server.url) && !server.catalogSlug;
            return isExternal ? (
              <a
                key={server.name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${chipClass} hover:bg-[#ffe4d9]`}
              >
                {server.name}
              </a>
            ) : (
              <Link key={server.name} href={href} className={`${chipClass} hover:bg-[#ffe4d9]`}>
                {server.name}
              </Link>
            );
          })}
        </div>
      ),
    },
    {
      label: 'Built',
      content: <p className="mt-2 text-sm text-[#1d3445]">{formatBuildDate(submission.buildDate)}</p>,
    },
  ];
  if (submission.iterationCount) {
    facts.push({
      label: 'Iterations',
      content: <p className="mt-2 text-sm text-[#1d3445]">{submission.iterationCount} prompts</p>,
    });
  }
  if (submission.modelUsed) {
    facts.push({
      label: 'Model Used',
      content: <p className="mt-2 text-sm text-[#1d3445]">{submission.modelUsed}</p>,
    });
  }

  return (
    <div className="flex flex-col bg-white text-[#1d3445]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }} />
      <Header />
      <main className="flex flex-col">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col px-5 py-6 sm:px-8 lg:min-h-[calc(100vh-4rem)] lg:px-14 lg:py-6">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/apps-hackathon/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d77d68] transition-colors hover:text-[#142838]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to gallery
            </Link>
            <span className="text-[#315f78]/15">|</span>
            <h1 className="text-xl font-semibold tracking-[-0.02em] text-[#142838] sm:text-2xl">
              {submission.appName}
            </h1>

            <div className="ml-auto flex items-center gap-3">
              <ShareRow appName={submission.appName} prompt={submission.prompt} pageUrl={pageUrl} />
              {adjacent && (
                <div className="flex items-center gap-1 border-l border-[#315f78]/12 pl-3">
                  <Link
                    href={`/apps-hackathon/gallery/${adjacent.prev.slug}`}
                    aria-label={`Previous app: ${adjacent.prev.appName}`}
                    title={adjacent.prev.appName}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#315f78]/15 text-[#5e7080] transition hover:border-[#315f78]/35 hover:text-[#142838]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/apps-hackathon/gallery/${adjacent.next.slug}`}
                    aria-label={`Next app: ${adjacent.next.appName}`}
                    title={adjacent.next.appName}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#315f78]/15 text-[#5e7080] transition hover:border-[#315f78]/35 hover:text-[#142838]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#526979]">{submission.description}</p>

          <div className="mt-4 grid grid-cols-1 gap-8 lg:mt-5 lg:min-h-0 lg:flex-1 lg:grid-cols-[62%_1fr] lg:items-stretch lg:gap-8">
            <div className="flex flex-col lg:h-full lg:justify-center">
              <DemoVideo
                videoUrl={submission.demo.videoUrl}
                posterUrl={posterUrl}
                appName={submission.appName}
                category={submission.category}
              />
              <Link
                href="/docs/platform-apps"
                className="mt-2 self-start text-xs font-medium text-[#9aa5ad] transition-colors hover:text-[#d77d68]"
              >
                How MCP apps work →
              </Link>
            </div>

            <div className="flex flex-col gap-3 lg:h-full">
              <PromptBlock prompt={submission.prompt} />

              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#315f78]/12 bg-[#315f78]/12">
                {facts.map((fact) => (
                  <div key={fact.label} className="bg-white p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d77d68]">{fact.label}</p>
                    {fact.content}
                  </div>
                ))}
              </div>

              <a
                href={builder.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-lg border border-[#315f78]/12 bg-white p-3 transition hover:border-[#315f78]/30"
              >
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#f4f3f1]">
                  {builder.avatarUrl && (
                    <Image src={builder.avatarUrl} alt="" fill sizes="44px" className="object-cover" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#142838] group-hover:text-[#d77d68]">
                    {builder.displayName}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#d77d68]">@{builder.handle}</p>
                  {builder.bio && <p className="mt-0.5 line-clamp-2 text-xs text-[#708492]">{builder.bio}</p>}
                </div>
              </a>
            </div>
          </div>
        </div>

        {relatedSubmissions.length > 0 && (
          <div className="border-t border-[#315f78]/10 py-10">
            <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5e7080]">
                More {submission.category}
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                {relatedSubmissions.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/apps-hackathon/gallery/${other.slug}`}
                    className="group w-[180px] overflow-hidden rounded-lg border border-[#315f78]/12 bg-white transition hover:border-[#315f78]/30"
                  >
                    <div className="relative aspect-[6/7] w-full overflow-hidden bg-[#f4f3f1]">
                      <Image
                        src={other.demo.thumbnailUrl}
                        alt=""
                        fill
                        sizes="180px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute right-2 top-2 rounded-full bg-[#eaf1f5] px-2 py-0.5 text-[10px] font-medium text-[#2c4a5c] shadow-sm">
                        {other.category}
                      </span>
                    </div>
                    <div className="p-3">
                      <p className="truncate text-sm font-medium text-[#142838]">{other.appName}</p>
                      <p className="mt-0.5 line-clamp-2 text-xs leading-4 text-[#708492]">{other.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        <CtaBand
          heading="Join Hackathon"
          subtext={undefined}
          buttonLabel="Join Hackathon"
          href="/apps-hackathon"
          compact
        />
      </main>
      <Footer />
    </div>
  );
}
