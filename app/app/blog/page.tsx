import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import Footer from '@components/Footer';
import Header from '@components/Header';
import constants from '@constants';

import { getAllLaunchWeeks } from '../releases/utils';
import { formatDate, getAllPosts } from './utils';

interface FeedItem {
  slug: string;
  href: string;
  title: string;
  date?: string;
  readingTime: string;
  excerpt: string;
  image?: string;
  /** Category tag shown on the card, e.g. "Releases". Posts have none. */
  tag?: string;
}

const {
  company: { name: companyName },
} = constants;

export const metadata: Metadata = {
  title: 'Blog',
  description: `Latest news, updates, and insights from the ${companyName} team about MCP, AI agents, and enterprise platforms.`,
  keywords: ['MCP blog', 'enterprise AI blog', 'Model Context Protocol insights'],
  alternates: {
    canonical: 'https://archestra.ai/blog',
  },
};

export default function BlogPage() {
  const allPosts = getAllPosts();
  const notes = allPosts.filter((p) => p.isNote);

  // Launch weeks are treated as regular blog entries, interleaved by date. Their slug
  // points at the /releases article; the start date doubles as the post date.
  const feed: FeedItem[] = [
    ...allPosts
      .filter((p) => !p.isNote)
      .map((p) => ({
        slug: p.slug,
        href: `/blog/${p.slug}`,
        title: p.title,
        date: p.date,
        readingTime: p.readingTime,
        excerpt: p.excerpt,
        image: p.image,
      })),
    ...getAllLaunchWeeks().map((lw) => ({
      slug: lw.slug,
      href: `/releases/${lw.slug}`,
      title: lw.title,
      date: lw.date,
      readingTime: lw.readingTime,
      excerpt: lw.excerpt,
      image: lw.image,
      tag: 'Releases',
    })),
  ].sort((a, b) => {
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(b.date).getTime() - new Date(a.date).getTime(); // Newest first
  });

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://archestra.ai' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://archestra.ai/blog' },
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

        <div className="container relative z-10 px-4 md:px-6 py-16 max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h1
              className="font-medium text-gray-950 m-0 mb-6"
              style={{
                fontSize: 'clamp(40px, 5.4vw, 64px)',
                lineHeight: 1.02,
                letterSpacing: '-0.028em',
                textWrap: 'balance',
              }}
            >
              Blog
            </h1>
            <p className="text-xl text-gray-700">Latest news, updates, and insights from the {companyName} team</p>
          </div>

          {feed.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">No blog posts yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {feed.map(({ slug, href, title, date, readingTime, excerpt, image, tag }) => (
                <article
                  key={slug}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                >
                  <Link href={href} className="flex flex-col h-full">
                    {image && (
                      <div className="aspect-video relative overflow-hidden bg-gray-100">
                        <Image
                          src={image}
                          alt={title}
                          fill
                          className="object-cover"
                          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                        />
                      </div>
                    )}
                    <div className="p-6 flex flex-col flex-grow">
                      {tag && (
                        <span className="mb-2 inline-flex w-fit items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                          {tag}
                        </span>
                      )}
                      <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors line-clamp-2">
                        {title}
                      </h2>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600 mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {readingTime}
                        </span>
                      </div>

                      <p className="text-gray-700 text-sm mb-4 line-clamp-3 flex-grow">{excerpt}</p>

                      <div className="mt-auto">
                        <span className="inline-flex items-center gap-1 text-blue-600 font-medium text-sm hover:gap-2 transition-all">
                          Read more
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}

          {notes.length > 0 && (
            <section className="mt-20">
              <h2 className="text-sm font-medium tracking-wide uppercase text-gray-500 mb-4">Notes</h2>
              <div className="flex flex-wrap gap-2">
                {notes.map(({ slug, title }) => (
                  <Link
                    key={slug}
                    href={`/blog/${slug}`}
                    className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-sm text-gray-700 hover:border-gray-300 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                  >
                    {title}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
