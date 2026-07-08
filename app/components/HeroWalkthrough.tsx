'use client';

import { Calendar } from 'lucide-react';
import { usePostHog } from 'posthog-js/react';
import { useEffect, useRef, useState } from 'react';

import { GitHubIcon } from '@components/BrandIcons';
import PlatformPyramid, { PYRAMID_ITEMS } from '@components/PlatformPyramid';

interface StepContent {
  headline: string;
  body: string;
  quote?: string;
  attribution?: string;
}

/**
 * Copy is grounded in verbatim customer language from sales-call transcripts
 * (VALUE_*.md analyses). Quotes are lightly trimmed and anonymized; two are
 * translated. Verify NDA constraints before publishing.
 */
const STEP_CONTENT: Record<string, StepContent> = {
  'Agentic Chat': {
    headline: 'Everyone gets an AI coworker — not just engineers',
    body: 'Sales, support, accounting, HR: the whole company works in one chat, with agents that reach real corporate systems. SSO once a day, and every action runs under that person’s own identity.',
    quote:
      'AI is a democratic tool here. Everyone uses it. If you’re an HR, you should also be able to connect to it and use it.',
    attribution: 'Platform architect, 10,000-person mobile gaming company',
  },
  'Apps & Skills': {
    headline: 'The chat window becomes the UI',
    body: 'People package prompts and tools into reusable skills, and agents render live dashboards and mini-apps right inside the conversation. The good ones get reviewed and promoted org-wide.',
    quote: 'Sorry, I just built my first MCP app… it actually renders metrics in the UI.',
    attribution: 'Infrastructure engineer, Fortune 50 company',
  },
  Projects: {
    headline: 'Shared context, not sixty private chats',
    body: 'Projects keep the files, agents, and conversations of one piece of work together — including shared chats where a whole team collaborates with the same agent.',
    quote:
      'Could we have one chat with the same team members that is also interacting with an agent — bringing in multiple people from that team?',
    attribution: 'Platform lead, Fortune 50 company',
  },
  'Agent Runtime': {
    headline: 'Someone built a great agent. Now ship it to 1,000 people.',
    body: 'Agents run server-side in sandboxes — scheduled, long-running, safe for many users to execute. Per-user execution and cost limits keep one bad loop from becoming an outage.',
    quote: 'Another team took down Jira for two days because their agent is just beating the crap out of it.',
    attribution: 'Platform team, Fortune 50 company',
  },
  'MCP Orchestrator': {
    headline: 'Hundreds of connectors. One catalog. No sprawl.',
    body: 'Host MCP servers as containers in your own cluster and publish them to a central catalog with an approval flow — instead of everyone wiring up their own connectors with tokens in env vars.',
    quote:
      'When any kind of user can start adding MCP, it goes to review, to security, they approve it, and then automatically it’s added for your usage or for team usage.',
    attribution: 'Developer Experience PM, 10,000-person mobile gaming company',
  },
  RAG: {
    headline: 'Your knowledge answers — permissions included',
    body: 'Connect Confluence, Jira, drives, and internal docs. Source-system permissions survive into the AI layer, so people can only retrieve what they could already see.',
    quote: 'We don’t want to just give people blanket access to ERP data.',
    attribution: 'IT & support lead, networking hardware company',
  },
  'LLM & MCP Proxies': {
    headline: 'One gateway. Zero key distribution.',
    body: 'One governed endpoint for every model and every MCP server. OAuth in front, virtual keys behind, and every token and tool call attributed to the actual person.',
    quote:
      'People are saying, hey, we need to somehow distribute this singular API key to 1,000 people so they can just use this endpoint.',
    attribution: 'Senior Director of Tools & Infrastructure, Fortune 500 game studio',
  },
  'Security & Guardrails': {
    headline: 'Zero trust, even for agents',
    body: 'Taint tracking follows sensitive data through the conversation and disables dangerous tools before exfiltration can happen — policies enforced at the proxy, not in a PDF.',
    quote: 'I’m already sweating right now. That’s a dangerous combo, right?',
    attribution: 'Senior Director, watching an agent hold a salary tool and an email tool at once',
  },
  'Observability & Cost Tracking': {
    headline: 'Every token, tool call, and dollar — attributed',
    body: 'Full traces per user, team, and agent, exported over OpenTelemetry into the Grafana you already run. Budgets and per-user limits catch runaway spend before the invoice does.',
    quote: 'I really liked that thing that shows costs per request. That’s just top-tier.',
    attribution: 'Head of Engineering, 200-person software company',
  },
};

const STEPS = PYRAMID_ITEMS.map((label) => ({
  label,
  ...(STEP_CONTENT[label] ?? { headline: label, body: '' }),
}));

/** Scroll distance (in vh) over which the hero heading fades and the scheme glides left */
const INTRO_VH = 55;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (t: number) => t * t * (3 - 2 * t);

function HeroCopy() {
  const phClient = usePostHog();

  return (
    <>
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
    </>
  );
}

function Backdrop() {
  return (
    <>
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
    </>
  );
}

function StepText({ index, active }: { index: number; active: boolean }) {
  const step = STEPS[index];
  return (
    <div className={`transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-30'}`}>
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
        {String(index + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')} · {step.label}
      </div>
      <h2 className="mt-3 text-2xl sm:text-3xl xl:text-4xl font-bold tracking-[-0.02em] text-gray-950">
        {step.headline}
      </h2>
      <p className="mt-4 text-base lg:text-lg leading-relaxed text-gray-600">{step.body}</p>
      {step.quote && (
        <figure className="mt-6 border-l-2 border-teal-600 pl-4 text-left">
          <blockquote className="text-base lg:text-lg leading-relaxed text-gray-800 italic">“{step.quote}”</blockquote>
          {step.attribution && (
            <figcaption className="mt-2 text-sm text-gray-500 not-italic">— {step.attribution}</figcaption>
          )}
        </figure>
      )}
    </div>
  );
}

function StaticHero() {
  return (
    <section className="flex min-h-screen -mt-16 items-center py-12 lg:py-20 relative bg-[#fafafa] overflow-hidden">
      <Backdrop />
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center gap-10 lg:gap-16">
          <div className="text-center lg:text-left min-w-0">
            <HeroCopy />
          </div>
          <div className="w-full min-w-0">
            <PlatformPyramid />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Scroll-driven hero. Desktop: the viewport pins; the heading fades out while
 * the scheme glides from its hero spot (right) to the left edge and stays
 * there. The step descriptions form a real scrolling column on the right —
 * whichever block crosses the viewport centerline highlights its pyramid box
 * (inactive blocks dim; nothing appears or disappears). Mobile: the scheme
 * pins to the top and the hero copy plus step blocks scroll beneath it.
 *
 * Continuous motion (heading fade, scheme glide) is driven by CSS custom
 * properties set from a single rAF scroll handler; only the discrete active
 * step lives in React state.
 */
export default function HeroWalkthrough() {
  const wrapRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const desktopBlockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileBlockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(-1);
  const [active, setActive] = useState(-1);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const isDesktop = window.innerWidth >= 1024;
      const y = -wrap.getBoundingClientRect().top;

      // Intro: heading fade + scheme glide (desktop pinned viewport)
      const host = hostRef.current;
      if (host) {
        const k = clamp(y / (vh * (INTRO_VH / 100)), 0, 1);
        host.style.setProperty('--hero', (1 - smooth(clamp(k / 0.85, 0, 1))).toFixed(4));
        host.style.setProperty('--px', (1 - easeInOut(k)).toFixed(4));
      }

      // Active step: last block whose top has crossed the reference line
      const line = vh * (isDesktop ? 0.5 : 0.62);
      const blocks = isDesktop ? desktopBlockRefs.current : mobileBlockRefs.current;
      let next = -1;
      for (let i = 0; i < blocks.length; i++) {
        const el = blocks[i];
        if (el && el.getBoundingClientRect().top <= line) next = i;
      }
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return <StaticHero />;
  }

  const activeIndex = active >= 0 ? active : null;

  return (
    <section ref={wrapRef} className="relative -mt-16 bg-[#fafafa]">
      {/* Desktop: pinned viewport + scrolling text column on the right */}
      <div className="hidden lg:block">
        {/* 100svh keeps the pinned viewport stable under browser chrome */}
        <div className="sticky top-0 h-screen overflow-hidden" style={{ height: '100svh' }}>
          <Backdrop />
          <div className="relative mx-auto h-full w-full max-w-[1320px] px-5 sm:px-8 lg:px-14">
            <div
              ref={hostRef}
              className="relative h-full w-full"
              style={
                {
                  containerType: 'inline-size',
                  '--px': '1',
                  '--hero': '1',
                } as React.CSSProperties
              }
            >
              {/* Hero heading — fades out as the walkthrough begins */}
              <div
                className="absolute left-0 top-1/2 w-[38%]"
                style={{
                  opacity: 'var(--hero)',
                  transform: 'translateY(calc(-50% - (1 - var(--hero)) * 40px))',
                  pointerEvents: active >= 0 ? 'none' : 'auto',
                }}
              >
                <HeroCopy />
              </div>

              {/* The scheme — glides from its hero spot to the left edge, then stays pinned */}
              <div
                className="absolute left-0 top-1/2 z-10 w-[52%] will-change-transform"
                style={{ transform: 'translate3d(calc(var(--px) * (100cqw - 100%)), -50%, 0)' }}
              >
                <PlatformPyramid activeIndex={activeIndex} />
              </div>
            </div>
          </div>
        </div>

        {/* Step column — scrolls naturally over the pinned viewport */}
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
          {/* Bottom padding keeps the scheme pinned until the last step has crossed the centerline */}
          <div className="ml-auto w-[36%] pb-[60vh]">
            {STEPS.map((step, i) => (
              <div
                key={step.label}
                ref={(el) => {
                  desktopBlockRefs.current[i] = el;
                }}
                className="flex min-h-[58vh] items-center"
              >
                <StepText index={i} active={active === i} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / tablet: scheme pinned on top, hero copy + steps scroll beneath */}
      <div className="lg:hidden">
        <div className="sticky top-16 z-10 bg-[#fafafa] px-5 pt-4 pb-2">
          <div className="mx-auto w-full max-w-[460px]">
            <PlatformPyramid activeIndex={activeIndex} />
          </div>
          {/* Soft edge so text fades under the pinned scheme */}
          <div className="pointer-events-none absolute inset-x-0 top-full h-8 bg-gradient-to-b from-[#fafafa] to-transparent" />
        </div>

        <div className="px-5 pt-16 pb-6 text-center">
          <HeroCopy />
        </div>

        <div className="px-6 pb-[10vh]">
          {STEPS.map((step, i) => (
            <div
              key={step.label}
              ref={(el) => {
                mobileBlockRefs.current[i] = el;
              }}
              className="flex min-h-[46vh] items-center justify-center text-center"
            >
              <div className="max-w-md">
                <StepText index={i} active={active === i} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
