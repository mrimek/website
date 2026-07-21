import Link from 'next/link';

interface CtaBandProps {
  heading?: string;
  subtext?: string;
  buttonLabel?: string;
  href?: string;
  compact?: boolean;
}

export default function CtaBand({
  heading = 'Join Hackathon',
  subtext = 'It runs until July 29.',
  buttonLabel = 'Register here',
  href = '/apps-hackathon',
  compact = false,
}: CtaBandProps) {
  return (
    <section className={`border-t border-[#315f78]/10 bg-[#fff6f2] ${compact ? 'py-10 sm:py-12' : 'py-16 sm:py-20'}`}>
      <div className="mx-auto w-full max-w-[1320px] px-5 text-center sm:px-8 lg:px-14">
        <h2
          className={`font-semibold tracking-[-0.02em] text-[#142838] ${compact ? 'text-xl md:text-2xl' : 'text-2xl md:text-3xl'}`}
        >
          {heading}
        </h2>
        {subtext && <p className="mt-3 text-base leading-6 text-[#526979]">{subtext}</p>}
        <Link
          href={href}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-[#1B3A4B] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(27,58,75,0.22)] transition hover:bg-[#244C61]"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
