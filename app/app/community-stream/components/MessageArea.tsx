'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { Channel, MessagePage, SlackMessage, User } from '../data/types';
import { useCommunityStats } from '../data/use-stats';
import DateSeparator from './DateSeparator';
import Message from './Message';

interface MessageAreaProps {
  channel: Channel;
  focusedMessageTs?: string;
  onToggleSidebar: () => void;
  initialData?: MessagePage;
  currentDate?: string;
  prevDate?: string | null;
  nextDate?: string | null;
  availableDates?: string[];
}

function formatDate(timestamp: string): string {
  const date = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';

  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

function formatDateNav(date: string): string {
  const d = new Date(date + 'T00:00:00.000Z');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

function formatDateNavFull(date: string): string {
  const d = new Date(date + 'T00:00:00.000Z');
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

function getDateKey(timestamp: string): string {
  return new Date(timestamp).toDateString();
}

function getISODateKey(timestamp: string): string {
  return new Date(timestamp).toISOString().slice(0, 10);
}

function isCompactMsg(current: SlackMessage, previous: SlackMessage | undefined): boolean {
  if (!previous) return false;
  if (current.userId !== previous.userId) return false;
  const diff = new Date(current.createdAt).getTime() - new Date(previous.createdAt).getTime();
  return diff < 5 * 60 * 1000;
}

export default function MessageArea({
  channel,
  focusedMessageTs,
  onToggleSidebar,
  initialData,
  currentDate,
  prevDate,
  nextDate,
  availableDates,
}: MessageAreaProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<SlackMessage[]>(initialData?.messages ?? []);
  const [users, setUsers] = useState<Record<string, User>>(initialData?.users ?? {});
  const initialScrollDone = useRef(false);

  // The day currently in view; starts as the page's date, updated by scroll-spy
  const [visibleDate, setVisibleDate] = useState(currentDate);
  const visibleDateRef = useRef(currentDate);

  // Range of days already loaded (server preloads prevDate..nextDate)
  const loadedRange = useRef({ first: prevDate ?? currentDate, last: nextDate ?? currentDate });
  // Day the view is anchored to while auto-filling (the page's day, or the latest
  // earlier day with messages when the page's day is empty)
  const anchorDateRef = useRef<string | null>(
    (() => {
      if (!currentDate || focusedMessageTs) return null;
      const dates = (initialData?.messages ?? []).map((m) => getISODateKey(m.createdAt));
      if (dates.includes(currentDate)) return currentDate;
      const before = dates.filter((d) => d < currentDate);
      return before.length > 0 ? before[before.length - 1] : null;
    })()
  );
  const fillActiveRef = useRef(true);
  const loadingRef = useRef(false);
  // scrollHeight captured before a prepend, to preserve the viewport position
  const pendingScrollAdjust = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (pendingScrollAdjust.current !== null && scrollRef.current) {
      const container = scrollRef.current;
      container.scrollTop += container.scrollHeight - pendingScrollAdjust.current;
      pendingScrollAdjust.current = null;
    }
  }, [messages]);

  async function loadDay(date: string, direction: 'older' | 'newer') {
    if (loadingRef.current) return;
    loadingRef.current = true;
    try {
      const res = await fetch(`/community-stream/api/messages?channelId=${channel.id}&date=${date}`);
      const data: MessagePage = await res.json();
      if (direction === 'older') {
        loadedRange.current.first = date;
        pendingScrollAdjust.current = scrollRef.current?.scrollHeight ?? null;
        setMessages((prev) => [...data.messages, ...prev]);
      } else {
        loadedRange.current.last = date;
        setMessages((prev) => [...prev, ...data.messages]);
      }
      setUsers((prev) => ({ ...prev, ...data.users }));
    } finally {
      loadingRef.current = false;
    }
  }

  // Short days (or empty ones, like today before anyone posts) don't fill the viewport,
  // so scroll events never fire and the edge-loading below would dead-end. Keep pulling
  // adjacent days (older first) until the container is scrollable or nothing is left.
  useEffect(() => {
    if (!availableDates || availableDates.length === 0) return;
    let cancelled = false;

    function fillViewport() {
      if (cancelled) return;
      const container = scrollRef.current;
      if (!container) return;

      // While filling, keep the viewport pinned to the anchor day — prepends can't be
      // compensated via scrollTop when the container isn't scrollable yet.
      if (fillActiveRef.current && anchorDateRef.current) {
        const anchorEl = container.querySelector<HTMLElement>(`[data-msg-date="${anchorDateRef.current}"]`);
        if (anchorEl) container.scrollTop = anchorEl.offsetTop;
      }

      if (container.scrollHeight > container.clientHeight + 100) {
        fillActiveRef.current = false;
        return;
      }
      if (loadingRef.current) {
        // A day is still being fetched; check again once it settles
        setTimeout(fillViewport, 100);
        return;
      }

      const { first, last } = loadedRange.current;
      const firstIdx = first ? availableDates!.indexOf(first) : -1;
      if (firstIdx > 0) {
        loadDay(availableDates![firstIdx - 1], 'older');
        return;
      }
      const lastIdx = last ? availableDates!.indexOf(last) : -1;
      if (lastIdx >= 0 && lastIdx < availableDates!.length - 1) {
        loadDay(availableDates![lastIdx + 1], 'newer');
      }
    }

    fillViewport();

    // Re-check when the container or its content changes size — the mount-time check
    // can run before layout settles (fonts, footer) and wrongly conclude we're done.
    let resizeObserver: ResizeObserver | undefined;
    const container = scrollRef.current;
    if (container && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => fillViewport());
      resizeObserver.observe(container);
      if (container.firstElementChild) resizeObserver.observe(container.firstElementChild);
    }

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, availableDates]);

  // Scroll to focused message or the current day's first message after initial load
  useEffect(() => {
    if (messages.length === 0 || initialScrollDone.current) return;
    initialScrollDone.current = true;

    function doScroll() {
      if (focusedMessageTs) {
        const el = document.getElementById(`msg-${focusedMessageTs}`);
        if (el) {
          const container = el.closest<HTMLElement>('[class*="overflow-y-auto"]');
          if (container) {
            const elTop = el.offsetTop;
            const elHeight = el.offsetHeight;
            const containerHeight = container.clientHeight;
            container.scrollTop = elTop - containerHeight / 2 + elHeight / 2;
          }
        }
      } else if (scrollRef.current) {
        // Previous day's messages may be loaded above — start at the current day.
        // If the current day has no messages (e.g. today before anyone posts),
        // anchor to the latest earlier day that does.
        const container = scrollRef.current;
        let target = currentDate ? container.querySelector<HTMLElement>(`[data-msg-date="${currentDate}"]`) : null;
        if (!target && currentDate) {
          let anchorDay: string | undefined;
          for (const el of Array.from(container.querySelectorAll<HTMLElement>('[data-msg-date]'))) {
            const d = el.dataset.msgDate!;
            if (d <= currentDate) anchorDay = d;
            else break;
          }
          if (anchorDay) target = container.querySelector<HTMLElement>(`[data-msg-date="${anchorDay}"]`);
        }
        anchorDateRef.current = target?.dataset.msgDate ?? null;
        container.scrollTop = target ? target.offsetTop : 0;
      }
    }

    if (focusedMessageTs) {
      let attempts = 0;
      const poll = setInterval(() => {
        attempts++;
        const el = document.getElementById(`msg-${focusedMessageTs}`);
        if (el || attempts > 20) {
          clearInterval(poll);
          doScroll();
        }
      }, 50);
      return () => clearInterval(poll);
    } else {
      requestAnimationFrame(() => requestAnimationFrame(doScroll));
    }
  }, [messages, focusedMessageTs]);

  // Scroll-spy: keep the URL and date nav in sync with the day in view
  function handleScroll() {
    if (!currentDate || focusedMessageTs) return;
    const container = scrollRef.current;
    if (!container) return;

    // The day whose content is at the top of the viewport (small offset for separators).
    // At the very bottom the top-edge day is misleading (e.g. an empty "today" whose view
    // ends on the last day with messages) — label the view by the last day instead.
    const els = Array.from(container.querySelectorAll<HTMLElement>('[data-msg-date]'));
    const atBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 10;
    let date: string | undefined;
    if (atBottom && els.length > 0) {
      date = els[els.length - 1].dataset.msgDate;
    } else {
      const marker = container.scrollTop + 80;
      for (const el of els) {
        if (el.offsetTop <= marker) date = el.dataset.msgDate;
        else break;
      }
    }

    if (date && date !== visibleDateRef.current) {
      visibleDateRef.current = date;
      setVisibleDate(date);
      window.history.replaceState(null, '', `/community-stream/${channel.name}/${date}`);
    }

    // Near an edge: pull in the adjacent day so scrolling never dead-ends
    if (availableDates && availableDates.length > 0) {
      const { first, last } = loadedRange.current;
      if (container.scrollTop < 200 && first) {
        const idx = availableDates.indexOf(first);
        if (idx > 0) loadDay(availableDates[idx - 1], 'older');
      }
      if (container.scrollHeight - container.scrollTop - container.clientHeight < 200 && last) {
        const idx = availableDates.indexOf(last);
        if (idx >= 0 && idx < availableDates.length - 1) loadDay(availableDates[idx + 1], 'newer');
      }
    }
  }

  // Prev/next relative to the day in view (falls back to the server-computed pair)
  let navPrev = prevDate ?? null;
  let navNext = nextDate ?? null;
  if (availableDates && visibleDate) {
    const idx = availableDates.indexOf(visibleDate);
    if (idx >= 0) {
      navPrev = idx > 0 ? availableDates[idx - 1] : null;
      navNext = idx < availableDates.length - 1 ? availableDates[idx + 1] : null;
    }
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white relative">
      {/* Channel header */}
      <div className="flex items-center gap-3 px-4 h-[49px] border-b border-gray-200 flex-shrink-0">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-1 hover:bg-gray-100 rounded"
          aria-label="Toggle sidebar"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M2 4.5h14M2 9h14M2 13.5h14" stroke="#1D1C1D" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        <div className="min-w-0">
          <h2 className="font-bold text-[15px] text-[#1D1C1D] truncate">#{channel.name}</h2>
        </div>
        {channel.topic && (
          <>
            <div className="hidden sm:block w-px h-5 bg-gray-300" />
            <span className="hidden sm:block text-[13px] text-[#616061] truncate">{channel.topic}</span>
          </>
        )}
      </div>

      {/* Date navigation bar */}
      {visibleDate && (
        <div className="flex items-center justify-center gap-2 px-4 h-[40px] border-b border-gray-200 flex-shrink-0 bg-gray-50">
          {navPrev ? (
            <Link
              href={`/community-stream/${channel.name}/${navPrev}`}
              className="flex items-center gap-1 text-[13px] text-blue-600 hover:text-blue-800 font-medium"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              {formatDateNav(navPrev)}
            </Link>
          ) : (
            <span className="w-20" />
          )}
          <span className="text-[13px] font-bold text-[#1D1C1D] px-3">{formatDateNavFull(visibleDate)}</span>
          {navNext ? (
            <Link
              href={`/community-stream/${channel.name}/${navNext}`}
              className="flex items-center gap-1 text-[13px] text-blue-600 hover:text-blue-800 font-medium"
            >
              {formatDateNav(navNext)}
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <span className="w-20" />
          )}
          {navNext && (
            <Link
              href={`/community-stream/${channel.name}`}
              className="text-[13px] text-blue-600 hover:text-blue-800 font-medium ml-2"
            >
              Latest
            </Link>
          )}
        </div>
      )}

      {/* Messages */}
      {/* overflow-anchor:none — native scroll anchoring would double-compensate our manual prepend adjustment */}
      <div ref={scrollRef} onScroll={handleScroll} className="flex-1 overflow-y-auto relative [overflow-anchor:none]">
        {messages.length === 0 ? (
          <div className="text-center py-8 text-[13px] text-[#616061]">No messages on this day</div>
        ) : (
          <div className="py-2">
            {messages.map((msg, idx) => {
              const prev = idx > 0 ? messages[idx - 1] : undefined;
              const showDate = !prev || getDateKey(msg.createdAt) !== getDateKey(prev.createdAt);
              const compact = isCompactMsg(msg, prev) && !showDate;
              const msgDate = getISODateKey(msg.createdAt);

              return (
                <div key={msg.id} data-msg-date={msgDate}>
                  {showDate && (
                    <DateSeparator date={formatDate(msg.createdAt)} channelName={channel.name} isoDate={msgDate} />
                  )}
                  <Message
                    message={msg}
                    user={users[msg.userId || ''] || null}
                    channelName={channel.name}
                    compact={compact}
                    highlighted={msg.ts === focusedMessageTs}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      <JoinSlackBar />
    </div>
  );
}

function JoinSlackBar() {
  const stats = useCommunityStats();

  return (
    <div className="flex-shrink-0 border-t border-gray-200 bg-white">
      <div className="px-8 pt-12 pb-24 flex flex-col items-center gap-6 text-center relative overflow-hidden">
        {/* Decorative gradient orbs */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-violet-400/10 rounded-full blur-3xl" />

        <p className="text-gray-400 text-[13px] uppercase tracking-widest font-medium relative">
          Read-only live mirror of Archestra.AI Slack
        </p>

        <a
          href="/join-slack"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-3 text-[17px] font-bold text-white rounded-full px-10 py-4 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.03] bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:via-indigo-500 hover:to-violet-500"
        >
          <span className="text-2xl group-hover:animate-[wave_0.5s_ease-in-out] inline-block origin-[70%_70%]">👋</span>
          Join the discussion with
          {stats.memberCount > 0 && (
            <span className="bg-white/20 rounded-md px-2 py-0.5 mx-1 tabular-nums">
              {stats.memberCount.toLocaleString()}
            </span>
          )}
          AI enthusiasts!
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="opacity-70 group-hover:translate-x-0.5 transition-transform"
          >
            <path
              d="M3 8h8.5M8 4.5 11.5 8 8 11.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
