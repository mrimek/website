import { Metadata } from 'next';

import Footer from '@components/Footer';
import Header from '@components/Header';
import constants from '@constants';

import LaunchWeekCard from './LaunchWeekCard';
import ReleasesChart from './ReleasesChart';
import { getAllLaunchWeeks, getReleaseStats } from './utils';

const {
  company: { name: companyName },
  github: {
    archestra: {
      archestra: { releasesUrl },
    },
  },
} = constants;

// Refresh the GitHub-backed chart roughly hourly.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: `Releases | ${companyName}`,
  description: `We build fast. Track ${companyName}'s release cadence and read the longer-form stories about what and why we build.`,
  keywords: ['Archestra releases', 'launch week', 'MCP platform updates', 'product releases'],
  alternates: {
    canonical: 'https://archestra.ai/releases',
  },
  openGraph: {
    title: `Releases | ${companyName}`,
    description: `We build fast. Track ${companyName}'s release cadence and read our Launch Week stories.`,
    type: 'website',
  },
};

export default async function ReleasesPage() {
  const stats = await getReleaseStats();
  const launchWeeks = getAllLaunchWeeks();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://archestra.ai' },
      { '@type': 'ListItem', position: 2, name: 'Releases', item: 'https://archestra.ai/releases' },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Header />

      <main className="flex-1 relative flex flex-col bg-[#fafafa] overflow-hidden">
        <div
          className="absolute inset-0 z-0 pointer-events-none opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            backgroundRepeat: 'repeat',
          }}
        />

        <div className="container relative z-10 px-4 md:px-6 py-16 max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <h1
              className="font-medium text-gray-950 m-0 mb-6"
              style={{
                fontSize: 'clamp(40px, 5.4vw, 64px)',
                lineHeight: 1.02,
                letterSpacing: '-0.028em',
                textWrap: 'balance',
              }}
            >
              Releases
            </h1>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-700">
              We build fast. If you want to keep up with every release, check{' '}
              <a
                href={releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 underline hover:text-blue-700"
              >
                our GitHub repo
              </a>
              . Otherwise, enjoy the longer-form stories below about what we build and why.
            </p>
          </div>

          <ReleasesChart monthly={stats.monthly} ok={stats.ok} />

          <section className="mt-20">
            <h2 className="mb-8 text-2xl font-medium text-gray-900">Launch Weeks</h2>

            {launchWeeks.length === 0 ? (
              <div className="rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center text-gray-600">
                Our first Launch Week is on the way. Check back soon.
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {launchWeeks.map((lw) => (
                  <LaunchWeekCard key={lw.slug} launchWeek={lw} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
