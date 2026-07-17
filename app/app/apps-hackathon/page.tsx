import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import Header from '@components/Header';
import constants from '@constants';

import ExampleAppsGallery from './ExampleAppsGallery';
import FaqAccordion from './FaqAccordion';
import HackathonSignupForm from './HackathonSignupForm';
import ScrollHint from './ScrollHint';

const {
  website: { urls: websiteUrls },
  github: {
    archestra: {
      archestra: { repoUrl: githubArchestraRepoUrl },
    },
  },
} = constants;

const TITLE = 'Archestra Apps Hackathon - July 22-29';
const DESCRIPTION =
  'Turn a workflow into an app your team could use tomorrow. July 22-29, online, free, $2,250 in prizes. Register now.';
const OG_TITLE = 'Archestra Apps Hackathon 🦄 July 22-29';
const OG_DESCRIPTION =
  'Turn a workflow into an app connected to your real data through MCP. $2,250 in prizes. Online, free, open worldwide.';
const OG_IMAGE = '/apps-hackathon-og.jpeg';
const PAGE_URL = `${websiteUrls.base}/apps-hackathon`;
const BLOG_POST_URL = 'https://archestra.ai/blog/new-apps';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: PAGE_URL,
    type: 'website',
    images: [
      {
        url: OG_IMAGE,
        width: 1184,
        height: 1188,
        alt: OG_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: PAGE_URL,
  },
};

const JOURNEY = [
  {
    date: 'Now',
    title: 'Register',
    description: "Drop your email. That's the whole form.",
  },
  {
    date: 'July 22',
    title: 'Get the brief',
    description:
      'We send the challenge brief, the quickstart, example apps, and an invite to the #apps-hackathon channel in our Slack community.',
  },
  {
    date: 'July 22-29',
    title: 'Build',
    description: (
      <>
        Pull Archestra from this{' '}
        <Link
          href={githubArchestraRepoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#315f78] underline decoration-[#315f78]/30 underline-offset-2 hover:text-[#1B3A4B]"
        >
          GitHub repo
        </Link>
        . Describe an app in chat - a workflow tool, a dashboard, a game, anything - and Archestra generates it,
        connected to your real tools through MCP servers. Solo or with a team.
      </>
    ),
  },
  {
    date: 'By July 29',
    title: 'Submit',
    description:
      "A video of your app (20 seconds or less), the prompt you used, and which MCP servers it talks to. Every eligible submission goes into the public gallery. Your video goes into the public gallery - use demo-safe data, not your company's real numbers.",
  },
  {
    date: 'August 4',
    title: 'Winners announced',
    description: 'Most Useful App, Best Weird App, and Community Buzz winners are announced.',
  },
];

const EXAMPLE_APPS = [
  {
    src: '/blog/2026-07-10-new-apps-portfolio-dashboard.webp',
    alt: 'A portfolio overview dashboard app with revenue, margin, and expenses charts',
    caption: 'Portfolio dashboard',
    rotate: '-rotate-3',
    shift: 'sm:translate-y-3',
    width: 1386,
    height: 1684,
  },
  {
    src: '/blog/2026-07-10-new-apps-cad-viewer.webp',
    alt: 'A 3D CAD viewer app showing a turbine manifold assembly with dimensions',
    caption: '3D CAD viewer',
    rotate: 'rotate-2',
    shift: 'sm:-translate-y-2',
    width: 1370,
    height: 1740,
  },
  {
    src: '/blog/2026-07-10-new-apps-beer-round.webp',
    alt: 'A pub round ledger app - yes, the London office actually uses this',
    caption: 'Pub round ledger (the London office really uses this)',
    rotate: '-rotate-1',
    shift: 'sm:translate-y-4',
    width: 1394,
    height: 1612,
  },
  {
    src: '/blog/2026-07-10-new-apps-neon-dodge.webp',
    alt: 'Neon Dodge, a mini game built as an app',
    caption: 'Neon Dodge (a mini game)',
    rotate: 'rotate-3',
    shift: 'sm:-translate-y-1',
    width: 1384,
    height: 1764,
  },
];

const FAQS = [
  {
    question: 'Does it cost anything?',
    answer:
      "No. Free to enter. If you don't have a paid LLM API key, Cerebras has a free tier and local Ollama works too.",
  },
  {
    question: 'What do I need to run it?',
    answer:
      'Docker and about 15 minutes. You run Archestra locally with one command, add an LLM API key (OpenAI, Anthropic, or Google Gemini), and install the MCP servers your workflow touches from the catalog of 900+. The quickstart on July 22 walks through every step.',
  },
  {
    question: 'Do I need to be a developer?',
    answer:
      "You need to run one Docker command and describe what you want in chat. Archestra generates the app; every edit is a new version, so you can't break anything. If something errors, the diagnostics attach to your next message and the model fixes it.",
  },
  {
    question: 'Who can participate?',
    answer: 'Anyone, anywhere, 18+. Solo or in a team.',
  },
  {
    question: 'Who owns what I build?',
    answer: "You do. We show your submission in the public gallery - name, video, prompt - that's it.",
  },
  {
    question: 'What does a submission look like?',
    answer:
      "A video of the app in action (20 seconds or less), the prompt you used, the MCP servers it uses, and a one-sentence description. We'll send submission instructions in the brief.",
  },
  {
    question: 'Will my submission be public?',
    answer:
      'Yes - your video, prompt, and app name go into the public gallery on our website. Your app runs on your data, but the recording is public: blur or swap anything sensitive before you hit record.',
  },
  {
    question: 'Can I submit more than one app?',
    answer: 'Yes. Each is judged separately.',
  },
];

const JUDGES = [constants.company.people.joey, constants.company.people.ildar, constants.company.people.matvey];

function SectionHeading({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mb-10 text-center">
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#5e7080]">{eyebrow}</p>}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#142838] md:text-3xl">{title}</h2>
    </div>
  );
}

export default function AppsHackathonPage() {
  return (
    <div className="min-h-screen bg-[#eef8f9] text-[#1d3445]">
      <Header />
      <main className="relative isolate overflow-hidden">
        <Image
          src="/apps-hackathon-lyra-clean.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-[88%_50%] md:object-[74%_50%]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,246,242,0.97)_0%,rgba(255,246,242,0.9)_38%,rgba(239,249,250,0.52)_66%,rgba(239,249,250,0.16)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_16%,rgba(255,210,201,0.65),transparent_28%),radial-gradient(circle_at_58%_88%,rgba(112,165,184,0.25),transparent_36%)]" />

        <section className="mx-auto flex min-h-[85vh] w-full max-w-[1320px] items-center px-5 py-8 sm:px-8 lg:px-14">
          <div className="w-full max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#315f78]/15 bg-white/45 px-4 py-2 text-sm font-medium text-[#315f78] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#d77d68] motion-safe:animate-pulse motion-safe:[animation-duration:3s]" />
              Upcoming
            </div>

            <h1 className="mt-5 max-w-3xl text-[40px] font-semibold leading-[0.98] text-[#142838] sm:text-6xl lg:text-[58px]">
              Join the Archestra Apps Hackathon 🦄
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-7 text-[#415768]">
              Take a workflow you deal with every week and turn it into an app your team could use tomorrow - connected
              to your real data through MCP. (Wonderfully weird apps welcome too)
            </p>

            <p className="mt-4 max-w-xl text-base font-semibold text-[#1B3A4B]">
              July 22-29 · $2,250 in prizes · online, free, open worldwide
            </p>

            <HackathonSignupForm />

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#526979]">
              Register now - we&apos;ll send the full brief, quickstart, and example apps on July 22.
            </p>
          </div>
        </section>

        <ScrollHint targetId="journey" />
      </main>

      {/* How it works & timeline */}
      <section id="journey" className="border-t border-[#315f78]/10 bg-white/60 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14">
          <SectionHeading eyebrow="How it works" title="Five steps, one timeline" />
          <div className="mx-auto max-w-2xl">
            {JOURNEY.map((item, index) => (
              <div key={item.title} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1B3A4B] text-sm font-semibold text-white">
                    {index + 1}
                  </div>
                  {index < JOURNEY.length - 1 && <div className="w-px flex-1 bg-[#315f78]/15" />}
                </div>
                <div className={index < JOURNEY.length - 1 ? 'pb-10' : ''}>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d77d68]">{item.date}</p>
                  <h3 className="mt-1 text-lg font-semibold text-[#142838]">{item.title}</h3>
                  <p className="mt-1 max-w-xl text-sm leading-6 text-[#526979]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prizes */}
      <section className="border-t border-[#315f78]/10 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14">
          <SectionHeading eyebrow="Prizes" title="$2,250 up for grabs" />
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="rounded-xl bg-[#1B3A4B] p-8 text-white shadow-lg sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#eaa58d]">Main event</p>
              <p className="mt-3 text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">$1,000</p>
              <h3 className="mt-2 text-xl font-semibold">Most Useful App</h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
                Turn a real internal workflow into an app your team would actually keep using. Judged by our panel.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-lg border border-[#315f78]/12 bg-white/80 p-6 shadow-sm backdrop-blur-md">
                <p className="text-3xl font-semibold tracking-[-0.02em] text-[#d77d68]">$750</p>
                <h3 className="mt-2 mb-2 text-lg font-semibold text-[#142838]">Best Weird App</h3>
                <p className="text-sm leading-6 text-[#526979]">
                  The app nobody asked for and everybody demos. Our judgment, no appeals. 🙂
                </p>
              </div>

              <div className="rounded-lg border border-[#315f78]/12 bg-white/80 p-6 shadow-sm backdrop-blur-md">
                <p className="text-3xl font-semibold tracking-[-0.02em] text-[#d77d68]">$500 + swag</p>
                <h3 className="mt-2 mb-2 text-lg font-semibold text-[#142838]">Community Buzz</h3>
                <p className="text-sm leading-6 text-[#526979]">
                  Post your app anywhere public, tag us on{' '}
                  <a
                    href="https://x.com/archestra_ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#315f78] underline decoration-[#315f78]/30 underline-offset-2 hover:text-[#1B3A4B]"
                  >
                    X
                  </a>{' '}
                  or{' '}
                  <a
                    href="https://www.linkedin.com/company/archestra-ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#315f78] underline decoration-[#315f78]/30 underline-offset-2 hover:text-[#1B3A4B]"
                  >
                    LinkedIn
                  </a>
                  , add the post link to your submission. Most-liked post wins. Yes, campaigning for your own app is
                  part of the game.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What you'll build */}
      <section className="border-t border-[#315f78]/10 bg-white/60 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14">
          <SectionHeading eyebrow="What you'll build" title="Describe it in chat. Archestra builds the app." />
          <div className="mx-auto max-w-3xl">
            <p className="text-base leading-7 text-[#415768]">
              This hackathon is about turning internal processes into apps. You build by describing the app in chat -
              Archestra generates the interface, and the app reaches your real data (Jira, GitHub, Slack, your CRM)
              through MCP servers, with your credentials. No deploy, no hosting, no login flow to build.
            </p>

            <p className="mt-10 mb-8 text-center text-sm leading-6 text-[#526979]">Real apps built with Archestra:</p>
            <ExampleAppsGallery apps={EXAMPLE_APPS} />

            <div className="mt-4 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:gap-6">
              <a
                href="https://www.youtube.com/watch?v=mYvEsQCQc8M"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex text-sm font-medium text-[#315f78] transition-colors hover:text-[#1B3A4B] hover:underline"
              >
                Watch an app get built →
              </a>
              <a
                href={BLOG_POST_URL}
                className="inline-flex text-sm font-medium text-[#315f78] transition-colors hover:text-[#1B3A4B] hover:underline"
              >
                Read the full Apps announcement →
              </a>
            </div>

            <p className="mt-14 mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#5e7080]">
              A prompt like this:
            </p>
            <pre className="overflow-x-auto rounded-lg border border-[#315f78]/12 bg-[#142838] p-4 text-sm leading-6 text-[#eef8f9]">
              <code className="font-mono">
                {
                  'Build me an app that shows all open pull requests across our repos\nas a review queue, sorted by how long they’ve been waiting.'
                }
              </code>
            </pre>

            <p className="mt-6 text-base leading-7 text-[#415768]">
              Archestra scaffolds the app and renders it right in the conversation. Keep talking to refine it:
              &ldquo;group by reviewer&rdquo;, &ldquo;flag anything older than 3 days&rdquo;, &ldquo;add a button to
              ping the reviewer in Slack&rdquo;.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#315f78]/10 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14">
          <SectionHeading eyebrow="FAQ" title="Questions" />
          <div className="mx-auto max-w-3xl">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      {/* Judges */}
      <section className="border-t border-[#315f78]/10 bg-white/60 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14">
          <SectionHeading eyebrow="Judges" title="Submissions are judged by Archestra's founders" />
          <p className="mx-auto -mt-4 mb-10 max-w-xl text-center text-sm leading-6 text-[#526979]">
            Community Buzz is judged by the internet.
          </p>
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-col items-center gap-8 rounded-xl border border-[#315f78]/12 bg-white/80 p-6 shadow-sm backdrop-blur-md sm:flex-row sm:p-8">
              <div className="w-full shrink-0 overflow-hidden rounded-lg sm:w-64">
                <Image
                  src={websiteUrls.teamPhotoRelativeUrl}
                  alt="Archestra founding team"
                  width={640}
                  height={480}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-4 text-center sm:text-left">
                {JUDGES.map((judge) => (
                  <div key={judge.name}>
                    <p className="text-base font-semibold text-[#142838]">{judge.name}</p>
                    <p className="text-sm text-[#5e7080]">{judge.jobTitle}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden border-t border-[#315f78]/10 py-16 sm:py-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_15%,rgba(255,210,201,0.4),transparent_35%),radial-gradient(circle_at_12%_88%,rgba(112,165,184,0.28),transparent_38%)]" />
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14">
          <div className="mx-auto max-w-xl rounded-xl border border-[#315f78]/12 bg-white/70 p-8 text-center shadow-sm backdrop-blur-md sm:p-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#142838] md:text-3xl">Ready to build?</h2>
            <div className="mt-6 flex justify-center">
              <HackathonSignupForm />
            </div>
            <p className="mt-4 text-sm leading-6 text-[#526979]">
              Archestra is open source.{' '}
              <Link
                href={githubArchestraRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#315f78] transition-colors hover:text-[#1B3A4B] hover:underline"
              >
                Star the repo ⭐
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
