import type { Metadata } from 'next';
import Image from 'next/image';

import Header from '@components/Header';

import HackathonSignupForm from './HackathonSignupForm';

export const metadata: Metadata = {
  title: 'Archestra Apps Hackathon',
  description:
    'Join the Archestra Apps Hackathon. Register to get notified when dates, rules, and prizes are announced.',
};

export default function AppsHackathonPage() {
  return (
    <div className="min-h-screen bg-[#eef8f9] text-[#1d3445]">
      <Header />
      <main className="relative isolate min-h-[calc(100vh-105px)] overflow-hidden">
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

        <section className="mx-auto flex min-h-[calc(100vh-105px)] w-full max-w-[1320px] items-center px-5 py-8 sm:px-8 lg:px-14">
          <div className="w-full max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#315f78]/15 bg-white/45 px-4 py-2 text-sm font-medium text-[#315f78] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#d77d68] motion-safe:animate-pulse motion-safe:[animation-duration:3s]" />
              Upcoming
            </div>

            <h1 className="mt-5 max-w-3xl text-[40px] font-semibold leading-[0.98] text-[#142838] sm:text-6xl lg:text-[58px]">
              Join the Archestra Apps Hackathon 🦄
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-7 text-[#415768]">
              Turn a prompt into an app - an internal tool, a dashboard, or something gloriously pointless. Win cool
              prizes for it.
            </p>

            <p className="mt-3 max-w-xl text-base leading-7 text-[#526979]">
              Dates, rules, and prizes announced soon. Register and we&apos;ll send you the details as soon as
              they&apos;re ready.
            </p>

            <HackathonSignupForm />

            <a
              href="https://archestra.ai/blog/new-apps"
              className="mt-4 inline-flex text-sm font-medium text-[#315f78] transition-colors hover:text-[#1B3A4B] hover:underline"
            >
              See what you can build with Archestra Apps →
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
