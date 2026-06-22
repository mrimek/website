import 'highlight.js/styles/github.css';
import { Calendar } from 'lucide-react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import BlogContent from '@components/BlogContent';
import Footer from '@components/Footer';
import Header from '@components/Header';
import constants from '@constants';

import SectionReveal from '../SectionReveal';
import { formatDate, getAllLaunchWeeks, getLaunchWeekBySlug } from '../utils';

const {
  company: { name: companyName },
} = constants;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const launchWeek = getLaunchWeekBySlug(slug);

  if (!launchWeek) {
    return { title: `Launch Week Not Found | ${companyName}` };
  }

  const absoluteImage = launchWeek.image
    ? launchWeek.image.startsWith('http')
      ? launchWeek.image
      : `https://archestra.ai${launchWeek.image}`
    : undefined;

  return {
    title: `${launchWeek.title} | Releases`,
    description: launchWeek.excerpt,
    keywords: ['Archestra', 'launch week', 'releases', launchWeek.title],
    openGraph: {
      title: launchWeek.title,
      description: launchWeek.excerpt,
      type: 'article',
      publishedTime: launchWeek.date,
      authors: [launchWeek.author],
      images: absoluteImage ? [{ url: absoluteImage, width: 1200, height: 630 }] : undefined,
    },
    alternates: {
      canonical: `https://archestra.ai/releases/${slug}`,
    },
  };
}

// Refresh hourly so locked sections unlock close to their date even on cached pages.
export const revalidate = 3600;

export function generateStaticParams() {
  // Every launch week — including upcoming ones — gets an openable page.
  return getAllLaunchWeeks().map((lw) => ({ slug: lw.slug }));
}

export default async function LaunchWeekPage({ params }: Props) {
  const { slug } = await params;
  const launchWeek = getLaunchWeekBySlug(slug);

  if (!launchWeek) {
    notFound();
  }

  const url = `https://archestra.ai/releases/${slug}`;
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://archestra.ai' },
      { '@type': 'ListItem', position: 2, name: 'Releases', item: 'https://archestra.ai/releases' },
      { '@type': 'ListItem', position: 3, name: launchWeek.title, item: url },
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

        <div className="container relative z-10 px-4 md:px-6 py-16 max-w-4xl mx-auto">
          <Link href="/releases" className="mb-8 inline-flex items-center text-sm text-blue-600 hover:text-blue-700">
            ← All releases
          </Link>

          <article>
            <header className="mb-12 text-center">
              {launchWeek.date && (
                <div className="mb-4 flex items-center justify-center gap-1 text-base text-blue-600">
                  <Calendar className="h-4 w-4" />
                  {formatDate(launchWeek.date)}
                </div>
              )}
              <h1 className="mb-6 text-3xl font-medium leading-tight text-gray-900 md:text-4xl">{launchWeek.title}</h1>
              <p className="mx-auto mb-8 max-w-3xl text-xl leading-relaxed text-gray-700">{launchWeek.excerpt}</p>

              {launchWeek.topics.length > 0 && (
                <div className="flex flex-wrap justify-center gap-2">
                  {launchWeek.topics.map((topic) => (
                    <span
                      key={topic}
                      className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-sm text-gray-700"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              {launchWeek.image && (
                <div className="mx-auto mt-8 max-w-4xl">
                  {launchWeek.imageWidth && launchWeek.imageHeight ? (
                    <Image
                      src={launchWeek.image}
                      alt={launchWeek.title}
                      width={launchWeek.imageWidth}
                      height={launchWeek.imageHeight}
                      className="h-auto w-full rounded-lg"
                      sizes="(min-width: 1280px) 896px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 32px)"
                      priority
                    />
                  ) : (
                    <img src={launchWeek.image} alt={launchWeek.title} className="w-full rounded-lg" />
                  )}
                </div>
              )}
            </header>

            <div className="mx-auto max-w-3xl text-left">
              <BlogContent content={launchWeek.content} />

              {launchWeek.sections.length > 0 && (
                <div className="mt-12 space-y-10">
                  {launchWeek.sections.map((section, i) => (
                    <section key={section.title || i}>
                      <h2 className="mb-2 text-2xl font-medium text-gray-900">
                        <span className="mr-2 text-gray-400">Day {i + 1}</span>
                        {section.title}
                      </h2>
                      {section.date && (
                        <p className="mb-4 flex items-center gap-1.5 text-sm text-gray-500">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(section.date)}
                          {section.teaser && <span className="text-gray-400">· {section.teaser}</span>}
                        </p>
                      )}
                      <SectionReveal revealDate={section.date} revealLabel={formatDate(section.date)}>
                        <div className="rounded-xl border border-gray-200 bg-white p-6">
                          <BlogContent content={section.body} />
                        </div>
                      </SectionReveal>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
