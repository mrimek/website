'use client';

import { Calendar } from 'lucide-react';
import Image from 'next/image';
import { usePostHog } from 'posthog-js/react';

import { GitHubIcon } from '@components/BrandIcons';
import Footer from '@components/Footer';
import Header from '@components/Header';
import PlatformPyramid from '@components/PlatformPyramid';
import QuickStartBlock from '@components/QuickStartBlock';

export default function HomePage() {
  const phClient = usePostHog();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="flex min-h-screen -mt-16 items-center py-12 lg:py-20 relative bg-[#fafafa] overflow-hidden">
          {/* Grid background — hairline lines, radial mask */}
          <div
            className="absolute inset-0 pointer-events-none opacity-60"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)',
              backgroundSize: '80px 80px',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent)',
              maskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent)',
            }}
          ></div>
          {/* Soft teal glow behind the heading */}
          <div
            className="absolute pointer-events-none -top-24 -left-32 h-[420px] w-[560px] rounded-full opacity-50 blur-3xl"
            style={{ background: 'radial-gradient(closest-side, rgba(13,148,136,0.12), transparent)' }}
          ></div>

          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14 relative">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center gap-10 lg:gap-16">
              {/* Left: Heading */}
              <div className="text-center lg:text-left min-w-0">
                <h1
                  className="font-bold m-0"
                  style={{
                    fontSize: 'clamp(28px, 3.4vw, 48px)',
                    lineHeight: 1.1,
                    letterSpacing: '-0.03em',
                    textWrap: 'balance',
                  }}
                >
                  <span className="text-gray-400 font-semibold">Building an AI platform is hard.</span>{' '}
                  <span className="text-gray-950">
                    We{' '}
                    <span
                      style={{
                        backgroundImage: 'linear-gradient(#0d9488, #0d9488)',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: '0 95%',
                        backgroundSize: '100% 6px',
                        paddingBottom: '2px',
                      }}
                    >
                      did it for you
                    </span>
                    .
                  </span>
                </h1>
                <p className="mt-4 text-lg text-gray-600 max-w-md mx-auto lg:mx-0">
                  Open source, self-hosted, tested with Fortune&nbsp;50s.
                </p>
                <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-3">
                  <a
                    href="https://github.com/archestra-ai/archestra"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      phClient?.capture('hero_cta_clicked', {
                        label: 'self_host_for_free',
                        destination: 'github_repo',
                      })
                    }
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-teal-600/25 text-base"
                  >
                    <GitHubIcon className="w-5 h-5" />
                    Self-Host for Free
                  </a>
                  <a
                    href="https://archestra.ai/book-demo"
                    onClick={() =>
                      phClient?.capture('hero_cta_clicked', {
                        label: 'book_demo',
                        destination: 'book_demo',
                      })
                    }
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-white hover:bg-gray-50 text-gray-900 font-semibold rounded-lg border border-gray-300 transition-colors shadow-sm text-base"
                  >
                    <Calendar className="w-5 h-5" />
                    Book demo
                  </a>
                </div>
              </div>

              {/* Right: Platform Architecture Diagram */}
              <div className="w-full min-w-0">
                <PlatformPyramid />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-24 bg-white">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14">
            <figure className="grid grid-cols-1 md:grid-cols-[auto_1fr] items-center gap-10 md:gap-14 max-w-5xl mx-auto">
              <div className="relative mx-auto md:mx-0">
                <div className="absolute -inset-3 bg-gradient-to-br from-blue-200/60 to-indigo-200/60 rounded-full blur-2xl opacity-70"></div>
                <Image
                  src="/santi-barclay.jpeg"
                  alt="Santiago Barclay"
                  width={240}
                  height={240}
                  className="relative h-48 w-48 md:h-56 md:w-56 rounded-full object-cover shadow-xl ring-1 ring-gray-200"
                />
              </div>
              <div className="text-center md:text-left">
                <blockquote>
                  <p className="text-xl md:text-2xl leading-[1.5] text-gray-800 tracking-[-0.015em] font-light">
                    “We came across Archestra while searching for an infrastructure layer to scale and secure our
                    internal agents. From our very first interactions, the energy, depth of knowledge, and speed of the
                    Archestra team made the potential obvious. Archestra stood out for the team's{' '}
                    <span className="text-gray-900 font-normal">security-first mindset</span>, its{' '}
                    <span className="text-gray-900 font-normal">open-source nature</span>, an intuitive UI, and a
                    deployment experience that just works.”
                  </p>
                </blockquote>
                <figcaption className="mt-6 flex flex-col md:flex-row md:items-baseline md:gap-3">
                  <a
                    href="https://www.linkedin.com/in/santibarclay/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-medium text-gray-900 hover:text-blue-600 transition-colors"
                  >
                    Santiago Barclay
                  </a>
                  <span className="hidden md:inline text-gray-300">·</span>
                  <span className="text-sm text-gray-500">
                    Head of Cybersecurity at{' '}
                    <a
                      href="https://akua.la"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      Akua
                    </a>
                    , payments infrastructure for Latin America
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        {/* Launch Section */}
        <section className="py-16 bg-gray-50">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-medium text-gray-900 tracking-[-0.02em]">Quick Start</h2>
              </div>
              <QuickStartBlock />
            </div>
          </div>
        </section>

        {/* Contributors Section */}
        <section className="py-16 bg-white">
          <div className="container px-4 md:px-6 max-w-7xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-medium text-gray-900 mb-4 tracking-[-0.02em]">Contributors</h2>
              <p className="text-lg text-gray-600 mb-8">
                Thank you for contributing and continuously making <b>Archestra</b> better, <b>you're awesome</b> 🫶
              </p>
              <div className="flex justify-center">
                <a
                  href="https://github.com/archestra-ai/archestra/graphs/contributors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://contrib.rocks/image?repo=archestra-ai/archestra"
                    alt="Contributors"
                    className="max-w-full"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
