'use client';

import { FormEvent, useState } from 'react';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function HackathonSignupForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    const now = Date.now();
    const lastSubmit = localStorage.getItem('apps-hackathon-form-timestamp');

    if (lastSubmit && Number(lastSubmit) + 60000 > now) {
      setErrorMessage('Too many signups, please try again in a little while.');
      setStatus('error');
      return;
    }

    localStorage.setItem('apps-hackathon-form-timestamp', String(now));
    setStatus('loading');

    try {
      const response = await fetch('https://app.loops.so/api/newsletter-form/cmdehe4lw18tnwy0ifkz89qqk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `userGroup=apps-hackathon&mailingLists=&email=${encodeURIComponent(email)}`,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Something went wrong.');
      }

      setEmail('');
      setStatus('success');
    } catch (error) {
      localStorage.removeItem('apps-hackathon-form-timestamp');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="mt-6 inline-flex items-center rounded-full border border-[#315f78]/15 bg-white/80 px-6 py-4 text-xl font-semibold text-[#1d3445] shadow-[0_18px_50px_rgba(40,89,111,0.16)] backdrop-blur-md">
        You&apos;re in 🦄
      </div>
    );
  }

  return (
    <div className="mt-6 w-full max-w-xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#5e7080]">Register here</p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded-[8px] bg-white/75 p-2 shadow-[0_18px_55px_rgba(31,73,91,0.14)] ring-1 ring-[#315f78]/6 backdrop-blur-md sm:flex-row"
      >
        <label className="sr-only" htmlFor="apps-hackathon-email">
          Email address
        </label>
        <input
          id="apps-hackathon-email"
          type="email"
          required
          disabled={status === 'loading'}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
          className="min-h-11 flex-1 rounded-[6px] border border-[#315f78]/12 bg-white/85 px-4 text-base text-[#1d3445] outline-none transition placeholder:text-[#708492] focus:border-[#315f78]/35 focus:ring-2 focus:ring-[#eaa58d]/45 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="min-h-11 rounded-[6px] bg-[#1B3A4B] px-5 text-base font-semibold text-white shadow-[0_12px_28px_rgba(27,58,75,0.22)] transition hover:bg-[#244C61] focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'loading' ? 'Counting...' : 'Count me in'}
        </button>
      </form>
      {status === 'error' && <p className="mt-3 text-sm font-medium text-[#9b3d32]">{errorMessage}</p>}
    </div>
  );
}
