'use client';

import { Kalam } from 'next/font/google';

const kalam = Kalam({ subsets: ['latin'], weight: ['400', '700'] });

interface PyramidBox {
  label: string;
  /** Width as % of the pyramid area */
  width: number;
  /** Teal marker instead of black ink — highlights the core layer */
  accent?: boolean;
}

const ROWS: PyramidBox[][] = [
  [{ label: 'Agentic Chat', width: 30 }],
  [
    { label: 'Apps & Skills', width: 25 },
    { label: 'Projects', width: 15 },
  ],
  [{ label: 'Agent Runtime', width: 50 }],
  [
    { label: 'MCP Orchestrator', width: 32 },
    { label: 'RAG', width: 16 },
  ],
  [{ label: 'LLM & MCP Proxies', width: 64 }],
  [
    { label: 'Security & Guardrails', width: 38 },
    { label: 'Observability & Cost Tracking', width: 48 },
  ],
];

/** Flattened box labels in row-major (top-to-bottom, left-to-right) order */
export const PYRAMID_ITEMS = ROWS.flatMap((row) => row.map((box) => box.label));

/** Flat index of the first box in each row */
const ROW_OFFSETS = ROWS.reduce<number[]>((acc, row, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + ROWS[i - 1].length);
  return acc;
}, []);

/**
 * Hand-drawn look: every box gets slightly irregular corner radii (the classic
 * "wobbly ink" trick) plus a second, offset outline pass — like a marker
 * tracing the same rectangle twice. Values are deterministic per box.
 */
const RADII = [
  ['255px 25px 225px 25px / 25px 225px 25px 255px', '25px 225px 25px 255px / 255px 25px 225px 25px'],
  ['225px 25px 255px 25px / 25px 255px 25px 225px', '25px 255px 25px 225px / 225px 25px 255px 25px'],
  ['255px 25px 225px 25px / 25px 225px 25px 255px', '225px 25px 255px 25px / 25px 255px 25px 225px'],
];

/** Deterministic tiny tilt per box for a hand-placed feel */
function tilt(row: number, col: number): number {
  const sign = (row + col) % 2 === 0 ? -1 : 1;
  return sign * (0.2 + ((row * 2 + col) % 3) * 0.15);
}

interface PlatformPyramidProps {
  /**
   * Flat index (row-major) of the currently highlighted box, or null for the
   * default state. When set, all other boxes dim.
   */
  activeIndex?: number | null;
  /**
   * When provided, boxes render as buttons and clicking one reports its flat
   * index (row-major) — the walkthrough uses this to scroll to the step.
   */
  onSelect?: (index: number) => void;
  /**
   * Community size for the foundational line under the pyramid. Renders only
   * when set.
   */
  community?: { members: string };
}

function FoundationTileInner({ community }: { community: NonNullable<PlatformPyramidProps['community']> }) {
  return (
    <div className="pyr-row" style={{ animationDelay: `${140 + ROWS.length * 130}ms` }}>
      <div className="pyr-foundation" style={{ transform: 'rotate(0.15deg)' }}>
        + Open Source Community of {community.members} members
      </div>
    </div>
  );
}

/**
 * Foundation tile rendered standalone, outside the pyramid — e.g. below the
 * "Your Infrastructure" frame in the walkthrough. Relies on a PlatformPyramid
 * being on the page for the shared .pyr-* styles.
 */
export function FoundationTile({
  community,
  className,
  style,
}: {
  community: NonNullable<PlatformPyramidProps['community']>;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`${kalam.className} ${className ?? ''}`}
      style={{ containerType: 'inline-size', ...style } as React.CSSProperties}
    >
      <FoundationTileInner community={community} />
    </div>
  );
}

export default function PlatformPyramid({ activeIndex = null, onSelect, community }: PlatformPyramidProps) {
  return (
    <div
      role={onSelect ? undefined : 'img'}
      aria-label={
        onSelect
          ? undefined
          : 'Archestra platform stack: Agentic Chat, Apps & Skills, and Projects for non-technical users, Agent Runtime, MCP Orchestrator, RAG, LLM & MCP Proxies, Security & Guardrails, and Observability & Cost Tracking for technical users'
      }
      className={`${kalam.className} pyr-card relative w-full`}
    >
      <div className="pyr-inner">
        {/* Left axis: technical → non-technical users */}
        <div className="pyr-axis" aria-hidden="true">
          <div className="pyr-axis-label">
            Non-technical
            <br />
            users
          </div>
          <div className="pyr-axis-arrow">
            <svg viewBox="0 0 20 20" className="pyr-arrowhead">
              <path
                d="M10 2.5 Q9.4 8 3.5 17 M10 2.5 Q11.2 9 16.5 17"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <div className="pyr-dash" />
          </div>
          <div className="pyr-axis-label">
            Technical
            <br />
            users
          </div>
        </div>

        {/* The pyramid itself */}
        <div className="pyr-stack">
          {ROWS.map((row, r) => (
            <div key={r} className="pyr-row" style={{ animationDelay: `${140 + r * 130}ms` }}>
              {row.map((box, c) => {
                const [fillRadius, strokeRadius] = RADII[(r * 2 + c) % 3];
                const flat = ROW_OFFSETS[r] + c;
                const isActive = activeIndex === flat;
                const Box = onSelect ? 'button' : 'div';
                return (
                  <Box
                    key={box.label}
                    type={onSelect ? 'button' : undefined}
                    onClick={onSelect ? () => onSelect(flat) : undefined}
                    className={`pyr-box${box.accent ? ' pyr-box-accent' : ''}${isActive ? ' pyr-box-active' : ''}`}
                    style={{
                      width: `${box.width}%`,
                      transform: `rotate(${tilt(r, c)}deg)`,
                    }}
                  >
                    <span aria-hidden="true" className="pyr-fill" style={{ borderRadius: fillRadius }} />
                    <span
                      aria-hidden="true"
                      className="pyr-stroke"
                      style={{
                        borderRadius: strokeRadius,
                        transform: `rotate(${-tilt(r, c) * 1.4}deg)`,
                      }}
                    />
                    <span className="pyr-label">{box.label}</span>
                  </Box>
                );
              })}
            </div>
          ))}

          {/* Foundational tile — wider than the stack, shading away at the bottom */}
          {community && <FoundationTileInner community={community} />}
        </div>
      </div>

      <style>{`
        .pyr-card {
          container-type: inline-size;
        }
        .pyr-inner {
          display: grid;
          grid-template-columns: auto 1fr;
          align-items: stretch;
          gap: 3.5%;
          padding: 2% 0;
        }

        /* ---- Axis ---- */
        .pyr-axis {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 14cqw;
          max-width: 110px;
          min-width: 56px;
        }
        .pyr-axis-label {
          color: #9ca3af;
          text-align: center;
          font-weight: 400;
          line-height: 1.25;
          font-size: 12px;
          font-size: clamp(8.5px, 1.75cqw, 14px);
          letter-spacing: 0.01em;
          opacity: 0;
          animation: pyr-fade 0.6s ease-out forwards;
          animation-delay: 0.75s;
        }
        .pyr-axis-arrow {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: 7px 0;
          min-height: 60px;
          color: #a6abb2;
          transform: rotate(0.6deg);
        }
        .pyr-arrowhead {
          width: clamp(10px, 2.4cqw, 19px);
          height: auto;
          flex: none;
          opacity: 0;
          animation: pyr-fade 0.5s ease-out forwards;
          animation-delay: 1.15s;
        }
        .pyr-dash {
          flex: 1;
          width: 2px;
          margin-top: 1px;
          border-radius: 1px;
          background-image: repeating-linear-gradient(
            to bottom,
            #a6abb2 0,
            #a6abb2 7px,
            transparent 7px,
            transparent 13px
          );
          transform-origin: bottom;
          animation: pyr-grow 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
          animation-delay: 0.55s;
        }

        /* ---- Pyramid rows ---- */
        .pyr-stack {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: clamp(10px, 3.6cqw, 32px);
        }
        .pyr-row {
          display: flex;
          justify-content: center;
          gap: 3.5%;
          opacity: 0;
          animation: pyr-rise 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .pyr-box {
          position: relative;
          min-width: max-content;
          padding: 0.62em 1.1em;
          text-align: center;
          transition:
            translate 0.25s cubic-bezier(0.22, 1, 0.36, 1),
            scale 0.5s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.45s ease,
            filter 0.45s ease;
          font-size: 14px;
          font-size: clamp(9.5px, 2.25cqw, 18px);
        }
        button.pyr-box {
          background: none;
          border: none;
          font-family: inherit;
          line-height: inherit;
          cursor: pointer;
        }
        .pyr-foundation {
          text-align: center;
          color: #6b7280;
          font-weight: 700;
          letter-spacing: 0.02em;
          font-size: 14px;
          font-size: clamp(9.5px, 2.25cqw, 18px);
        }
        .pyr-box-active {
          scale: 1.08;
          z-index: 2;
        }
        .pyr-box-active .pyr-fill {
          background: #0d9488;
          box-shadow: 0 16px 30px -12px rgba(13, 148, 136, 0.65);
        }
        .pyr-box-active .pyr-stroke {
          border-color: rgba(11, 124, 114, 0.9);
        }
        .pyr-box:hover {
          translate: 0 -3px;
        }
        .pyr-fill,
        .pyr-stroke {
          position: absolute;
          inset: 0;
        }
        .pyr-fill {
          background: #1d1d1f;
          box-shadow: 0 10px 18px -10px rgba(29, 29, 31, 0.45);
          transition: box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .pyr-box:hover .pyr-fill {
          box-shadow: 0 16px 26px -12px rgba(29, 29, 31, 0.55);
        }
        .pyr-stroke {
          inset: -1.5px -2px;
          border: 2px solid rgba(29, 29, 31, 0.85);
        }
        .pyr-box-accent .pyr-fill {
          background: #0d9488;
          box-shadow: 0 10px 18px -10px rgba(13, 148, 136, 0.6);
        }
        .pyr-box-accent:hover .pyr-fill {
          box-shadow: 0 16px 26px -12px rgba(13, 148, 136, 0.7);
        }
        .pyr-box-accent .pyr-stroke {
          border-color: rgba(11, 124, 114, 0.9);
        }
        .pyr-label {
          position: relative;
          z-index: 1;
          color: #fcfcfc;
          font-weight: 700;
          letter-spacing: 0.02em;
          white-space: nowrap;
        }

        /* ---- Motion ---- */
        @keyframes pyr-rise {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pyr-fade {
          to {
            opacity: 1;
          }
        }
        @keyframes pyr-grow {
          from {
            transform: scaleY(0);
          }
          to {
            transform: scaleY(1);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .pyr-row,
          .pyr-axis-label,
          .pyr-arrowhead,
          .pyr-dash {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
