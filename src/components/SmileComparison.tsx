'use client';

import { useState } from 'react';
import { SMILE_CASES } from '@/data/clinicData';
import type { SmileCase } from '@/data/clinicData';
import { SlidersIcon } from '@/components/Icons';

function SmileArcIllustration({
  variant,
  shade,
}: {
  variant: 'before' | 'after';
  shade: string;
}) {
  // Architectural enamel-proportion plate showing gentle symmetry & shade refinement
  const isAfter = variant === 'after';

  const teeth = isAfter
    ? [
        { x: 54, y: 78, w: 30, h: 48, rx: 10, rot: -5 },
        { x: 88, y: 70, w: 34, h: 56, rx: 11, rot: -3 },
        { x: 126, y: 65, w: 38, h: 64, rx: 12, rot: -1 },
        { x: 168, y: 64, w: 42, h: 68, rx: 12, rot: 0 },
        { x: 214, y: 64, w: 42, h: 68, rx: 12, rot: 0 },
        { x: 260, y: 65, w: 38, h: 64, rx: 12, rot: 1 },
        { x: 302, y: 70, w: 34, h: 56, rx: 11, rot: 3 },
        { x: 340, y: 78, w: 30, h: 48, rx: 10, rot: 5 },
      ]
    : [
        { x: 58, y: 83, w: 28, h: 43, rx: 8, rot: -8 },
        { x: 90, y: 72, w: 33, h: 51, rx: 9, rot: -5 },
        { x: 127, y: 70, w: 36, h: 56, rx: 9, rot: 4 },
        { x: 168, y: 67, w: 40, h: 61, rx: 10, rot: -2 },
        { x: 213, y: 69, w: 40, h: 59, rx: 9, rot: 3 },
        { x: 258, y: 68, w: 37, h: 57, rx: 10, rot: -4 },
        { x: 300, y: 74, w: 33, h: 51, rx: 9, rot: 6 },
        { x: 338, y: 84, w: 28, h: 42, rx: 8, rot: 9 },
      ];

  return (
    <div
      className="flex h-full w-full flex-col justify-between p-6 sm:p-8"
      style={{
        backgroundColor: isAfter ? '#EBF3F2' : '#EFECE6',
      }}
    >
      <div className="flex items-center justify-between gap-2 text-xs font-medium">
        <span
          className={`rounded-full px-3 py-1 ${
            isAfter
              ? 'bg-white text-[var(--color-primary-ink)]'
              : 'bg-white/80 text-[var(--color-ink-secondary)]'
          }`}
        >
          {isAfter ? 'After · Restored harmony' : 'Before · Baseline study'}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[var(--color-ink-secondary)] tabular-nums">
          <span
            className="h-3 w-3 rounded-full border border-[var(--color-border-strong)]"
            style={{ backgroundColor: shade }}
            aria-hidden="true"
          />
          {isAfter ? 'VITA B1' : 'VITA A3'}
        </span>
      </div>

      <div className="my-4 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 424 185"
          className="w-full max-w-[380px]"
          aria-hidden="true"
        >
          {/* Subtle calibration arc */}
          <path
            d={isAfter ? 'M 38 124 Q 212 162 386 124' : 'M 42 122 Q 212 146 382 122'}
            fill="none"
            stroke={isAfter ? '#1B7A78' : '#8C8476'}
            strokeWidth="1.2"
            strokeDasharray={isAfter ? 'none' : '4 4'}
            opacity="0.45"
          />
          {/* Subtle midline reference */}
          <line
            x1="212"
            y1="28"
            x2="212"
            y2="160"
            stroke={isAfter ? '#1B7A78' : '#8C8476'}
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.3"
          />
          {/* Gingival soft-tissue contour */}
          <path
            d="M 46 78 C 120 44, 304 44, 378 78 L 378 60 C 304 28, 120 28, 46 60 Z"
            fill={isAfter ? '#D7C9C4' : '#CFC0BB'}
            opacity="0.38"
          />
          {/* Sculpted tooth proportion geometry */}
          {teeth.map((tooth) => (
            <rect
              key={`${variant}-${tooth.x}`}
              x={tooth.x}
              y={tooth.y}
              width={tooth.w}
              height={tooth.h}
              rx={tooth.rx}
              fill={shade}
              stroke={isAfter ? '#B9CCC9' : '#C6BDAD'}
              strokeWidth="1.2"
              transform={`rotate(${tooth.rot} ${tooth.x + tooth.w / 2} ${tooth.y + tooth.h / 2})`}
            />
          ))}
        </svg>
      </div>

      <p className="text-xs font-medium text-[var(--color-ink-secondary)]">
        {isAfter
          ? 'Balanced incisal curve · Natural enamel translucency'
          : 'Illustrative proportion schematic · Clinical case plan'}
      </p>
    </div>
  );
}

export function SmileComparison({
  onRequestConsult,
}: {
  onRequestConsult: (caseItem: SmileCase) => void;
}) {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [position, setPosition] = useState(52);

  const activeCase = SMILE_CASES[activeCaseIndex] ?? SMILE_CASES[0];

  if (!activeCase) {
    return null;
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <p className="text-sm font-medium text-[var(--color-primary-ink)]">
          Smile Philosophy
        </p>
        <h2 className="font-display mt-3 text-[clamp(1.95rem,3.4vw,2.75rem)] leading-[1.1] font-normal tracking-[-0.025em] text-[var(--color-ink)]">
          Refinement that still looks unmistakably like you.
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
          We never chase stark, uniform white teeth. Every restoration is calibrated to your lip
          line, facial symmetry, and natural enamel warmth — and previewed digitally before we
          touch a tooth.
        </p>

        <div
          className="mt-7 inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-tint)] p-1.5"
          role="tablist"
          aria-label="Clinical case examples"
        >
          {SMILE_CASES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === activeCaseIndex}
              onClick={() => {
                setActiveCaseIndex(index);
                setPosition(52);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                index === activeCaseIndex
                  ? 'bg-white text-[var(--color-ink)] shadow-sm'
                  : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
              }`}
            >
              {item.category}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-3 border-t border-[var(--color-border)] pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold text-[var(--color-ink)]">
              {activeCase.title}
            </h3>
            <span className="text-xs font-medium text-[var(--color-ink-muted)] tabular-nums">
              {activeCase.timeline} · {activeCase.visits}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {activeCase.summary}
          </p>
          <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
            <span className="font-semibold text-[var(--color-ink)]">Approach:</span>{' '}
            {activeCase.approach}
          </p>

          <button
            type="button"
            onClick={() => onRequestConsult(activeCase)}
            className="mt-2 inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-border-strong)] bg-white px-5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary-ink)] active:scale-[0.98]"
          >
            Book a similar consultation
          </button>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div
          className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-white select-none"
          style={{ boxShadow: '0 16px 40px -18px rgba(18, 32, 46, 0.10)' }}
        >
          {/* After layer (full width underneath) */}
          <div className="absolute inset-0">
            <SmileArcIllustration variant="after" shade={activeCase.afterShade} />
          </div>

          {/* Before layer (clipped from right) */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <SmileArcIllustration variant="before" shade={activeCase.beforeShade} />
          </div>

          {/* Vertical hairline divider & handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-10 w-px bg-[var(--color-ink)]/35"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-ink)] shadow-md">
              <SlidersIcon className="h-4 w-4" />
            </div>
          </div>

          {/* Accessible range input spanning the frame */}
          <label htmlFor="smile-comparison-range" className="sr-only">
            Compare before and after smile proportions for {activeCase.title}
          </label>
          <input
            id="smile-comparison-range"
            type="range"
            min={10}
            max={90}
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            aria-valuetext={`${position}% baseline view`}
            className="smile-slider-input absolute inset-0 z-20 h-full w-full"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[var(--color-ink-muted)]">
          <span>{activeCase.beforeLabel}</span>
          <span>Drag slider or use arrow keys</span>
          <span>{activeCase.afterLabel}</span>
        </div>
      </div>
    </div>
  );
}
