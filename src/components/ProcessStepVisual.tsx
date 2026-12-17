import type { ProcessVisualKey } from '../types/treatment';

/**
 * Editorial, minimalist clinical vector illustrations harmonized with the clinic's
 * Royal Indigo & Blush Pink semantic tokens (automatically adapts to Light & Dark mode).
 */
export function ProcessStepVisual({ visualKey }: { visualKey: ProcessVisualKey }) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--hairline)] bg-[var(--surface-lavender)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      >
        {/* Subtle architectural dot backdrop */}
        <defs>
          <pattern id={`dots-${visualKey}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="var(--hairline-strong)" opacity="0.42" />
          </pattern>
        </defs>
        <rect width="320" height="200" fill={`url(#dots-${visualKey})`} />

        {visualKey === 'consultation' && (
          <g>
            {/* Soft ambient circle */}
            <circle cx="160" cy="102" r="64" fill="var(--blush-soft)" />
            {/* Clinical consultation card */}
            <rect
              x="76"
              y="44"
              width="136"
              height="108"
              rx="18"
              fill="var(--surface-white)"
              stroke="var(--hairline-strong)"
              strokeWidth="1.5"
            />
            {/* Minimal tooth icon top-left of card */}
            <path
              d="M104 66c-4.5 0-8 3.6-8 8.3 0 4.5 1.8 7.5 2.9 12.2.7 3 1.9 4.5 3.1 4.5 1.1 0 1.7-1.6 2.5-3.4.5-1.1 1-1.6 1.5-1.6s1 .5 1.5 1.6c.8 1.8 1.4 3.4 2.5 3.4 1.2 0 2.4-1.5 3.1-4.5 1.1-4.7 2.9-7.7 2.9-12.2 0-4.7-3.5-8.3-8-8.3-1.6 0-2.8.5-4 1.3-1.2-.8-2.4-1.3-4-1.3Z"
              fill="var(--surface-lavender)"
              stroke="var(--brand-text)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Checklist lines */}
            <line x1="130" y1="73" x2="188" y2="73" stroke="var(--brand-text)" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="130" y1="84" x2="174" y2="84" stroke="var(--hairline-strong)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="101" cy="112" r="5" fill="var(--indigo-soft)" stroke="var(--brand-text)" strokeWidth="1.5" />
            <path d="M99 112l1.6 1.6 3-3.2" stroke="var(--brand-text)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="115" y1="112" x2="184" y2="112" stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
            <circle cx="101" cy="131" r="5" fill="var(--blush-soft)" stroke="var(--status-closed-text)" strokeWidth="1.5" />
            <path d="M99 131l1.6 1.6 3-3.2" stroke="var(--status-closed-text)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="115" y1="131" x2="168" y2="131" stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
            {/* Patient dialogue bubble */}
            <rect
              x="182"
              y="98"
              width="70"
              height="48"
              rx="14"
              fill="var(--indigo)"
            />
            <path d="M196 146l-10 10v-10h10Z" fill="var(--indigo)" />
            <line x1="198" y1="116" x2="236" y2="116" stroke="var(--indigo-fg)" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="198" y1="128" x2="224" y2="128" stroke="var(--blush)" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}

        {visualKey === 'assessment' && (
          <g>
            {/* Digital OPG X-ray diagnostic frame */}
            <rect
              x="56"
              y="34"
              width="208"
              height="132"
              rx="18"
              fill="var(--surface-white)"
              stroke="var(--hairline-strong)"
              strokeWidth="1.5"
            />
            {/* Inner imaging screen */}
            <rect
              x="70"
              y="48"
              width="180"
              height="104"
              rx="12"
              fill="var(--indigo-soft)"
              stroke="var(--hairline)"
              strokeWidth="1.2"
            />
            {/* Calibration corner brackets */}
            <path d="M82 68v-8h8M238 68v-8h-8M82 132v8h8M238 132v8h-8" stroke="var(--brand-text)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            {/* Upper dental arch silhouettes */}
            <g stroke="var(--brand-text)" strokeWidth="1.5" fill="var(--surface-white)">
              <rect x="108" y="69" width="14" height="22" rx="6" />
              <rect x="125" y="66" width="15" height="25" rx="6" />
              <rect x="143" y="64" width="16" height="27" rx="6" />
              <rect x="162" y="64" width="16" height="27" rx="6" />
              <rect x="181" y="66" width="15" height="25" rx="6" />
              <rect x="199" y="69" width="14" height="22" rx="6" />
            </g>
            {/* Lower dental arch silhouettes */}
            <g stroke="var(--brand-text)" strokeWidth="1.5" fill="var(--surface-white)" opacity="0.88">
              <rect x="112" y="106" width="13" height="20" rx="5.5" />
              <rect x="128" y="106" width="14" height="22" rx="5.5" />
              <rect x="145" y="106" width="14" height="23" rx="5.5" />
              <rect x="162" y="106" width="14" height="23" rx="5.5" />
              <rect x="179" y="106" width="14" height="22" rx="5.5" />
              <rect x="196" y="106" width="13" height="20" rx="5.5" />
            </g>
            {/* Horizontal digital scan line */}
            <line x1="78" y1="99" x2="242" y2="99" stroke="var(--blush)" strokeWidth="2.2" strokeDasharray="4 4" strokeLinecap="round" />
            <circle cx="160" cy="99" r="4.5" fill="var(--blush)" stroke="var(--surface-white)" strokeWidth="1.5" />
          </g>
        )}

        {visualKey === 'planning' && (
          <g>
            {/* Treatment blueprint card */}
            <rect
              x="58"
              y="36"
              width="204"
              height="128"
              rx="18"
              fill="var(--surface-white)"
              stroke="var(--hairline-strong)"
              strokeWidth="1.5"
            />
            {/* Alignment arc comparison */}
            <path
              d="M84 96 C112 64, 208 64, 236 96"
              stroke="var(--hairline-strong)"
              strokeWidth="2"
              strokeDasharray="4 5"
              strokeLinecap="round"
            />
            <path
              d="M84 102 C116 58, 204 58, 236 102"
              stroke="var(--brand-text)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Node points along planned alignment curve */}
            <circle cx="102" cy="84" r="5" fill="var(--surface-white)" stroke="var(--brand-text)" strokeWidth="2" />
            <circle cx="131" cy="72" r="5" fill="var(--blush)" stroke="var(--surface-white)" strokeWidth="1.5" />
            <circle cx="160" cy="68" r="6" fill="var(--indigo)" stroke="var(--surface-white)" strokeWidth="2" />
            <circle cx="189" cy="72" r="5" fill="var(--blush)" stroke="var(--surface-white)" strokeWidth="1.5" />
            <circle cx="218" cy="84" r="5" fill="var(--surface-white)" stroke="var(--brand-text)" strokeWidth="2" />

            {/* Structured plan phases below */}
            <rect x="82" y="118" width="156" height="8" rx="4" fill="var(--surface-lavender)" />
            <rect x="82" y="118" width="112" height="8" rx="4" fill="var(--indigo)" />
            <rect x="82" y="135" width="156" height="8" rx="4" fill="var(--surface-lavender)" />
            <rect x="82" y="135" width="76" height="8" rx="4" fill="var(--blush)" />
          </g>
        )}

        {visualKey === 'fitting' && (
          <g>
            {/* Soft blush backdrop glow */}
            <ellipse cx="160" cy="102" rx="112" ry="52" fill="var(--blush-soft)" opacity="0.7" />
            {/* 4 refined aligned teeth crowns */}
            <g fill="var(--surface-white)" stroke="var(--brand-text)" strokeWidth="1.6">
              <rect x="64" y="64" width="42" height="72" rx="16" />
              <rect x="112" y="58" width="45" height="84" rx="17" />
              <rect x="163" y="58" width="45" height="84" rx="17" />
              <rect x="214" y="64" width="42" height="72" rx="16" />
            </g>
            {/* Continuous sleek orthodontic archwire */}
            <path
              d="M46 100 C95 103, 225 103, 274 100"
              stroke="var(--brand-text)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Precision brackets with blush ligature dots */}
            {[85, 134.5, 185.5, 235].map((cx) => (
              <g key={cx}>
                <rect
                  x={cx - 8}
                  y="92"
                  width="16"
                  height="16"
                  rx="4"
                  fill="var(--indigo)"
                  stroke="var(--surface-white)"
                  strokeWidth="1.4"
                />
                <circle cx={cx} cy="100" r="3" fill="var(--blush)" />
              </g>
            ))}
          </g>
        )}

        {visualKey === 'followup' && (
          <g>
            {/* Calendar card */}
            <rect
              x="66"
              y="40"
              width="126"
              height="120"
              rx="18"
              fill="var(--surface-white)"
              stroke="var(--hairline-strong)"
              strokeWidth="1.5"
            />
            <path
              d="M66 58a18 18 0 0 1 18-18h90a18 18 0 0 1 18 18v14H66V58Z"
              fill="var(--indigo-soft)"
            />
            <line x1="98" y1="32" x2="98" y2="48" stroke="var(--brand-text)" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="160" y1="32" x2="160" y2="48" stroke="var(--brand-text)" strokeWidth="2.4" strokeLinecap="round" />
            {/* Calendar day grid */}
            {[0, 1, 2, 3].map((col) =>
              [0, 1, 2].map((row) => {
                const isVisit = (col === 2 && row === 0) || (col === 1 && row === 2);
                const x = 86 + col * 28;
                const y = 92 + row * 24;
                return (
                  <circle
                    key={`${col}-${row}`}
                    cx={x}
                    cy={y}
                    r={isVisit ? 7 : 4.5}
                    fill={isVisit ? 'var(--indigo)' : 'var(--surface-lavender)'}
                    stroke={isVisit ? 'var(--blush)' : 'var(--hairline-strong)'}
                    strokeWidth={isVisit ? '1.8' : '1'}
                  />
                );
              })
            )}
            {/* Progress check ring on right */}
            <circle
              cx="224"
              cy="104"
              r="34"
              fill="var(--surface-white)"
              stroke="var(--hairline-strong)"
              strokeWidth="1.5"
            />
            <circle
              cx="224"
              cy="104"
              r="24"
              stroke="var(--surface-lavender)"
              strokeWidth="5"
            />
            <path
              d="M224 80 A24 24 0 1 1 203 116"
              stroke="var(--brand-text)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M216 104l5.5 5.5 11-11.5"
              stroke="var(--status-closed-text)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {visualKey === 'retention' && (
          <g>
            {/* Soft glow */}
            <ellipse cx="160" cy="104" rx="108" ry="50" fill="var(--indigo-soft)" />
            {/* Smoothly aligned teeth */}
            <g fill="var(--surface-white)" stroke="var(--brand-text)" strokeWidth="1.5">
              <rect x="76" y="74" width="38" height="60" rx="15" />
              <rect x="119" y="68" width="39" height="68" rx="16" />
              <rect x="162" y="68" width="39" height="68" rx="16" />
              <rect x="206" y="74" width="38" height="60" rx="15" />
            </g>
            {/* Clear protective retainer shell contour */}
            <rect
              x="64"
              y="58"
              width="192"
              height="88"
              rx="30"
              fill="var(--blush-soft)"
              fillOpacity="0.45"
              stroke="var(--brand-text)"
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
            {/* Retainer highlight sheen */}
            <path d="M90 70h42" stroke="var(--surface-white)" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
            {/* Subtle sparkle accents */}
            <path
              d="M248 48l2.2 6.8 6.8 2.2-6.8 2.2-2.2 6.8-2.2-6.8-6.8-2.2 6.8-2.2 2.2-6.8Z"
              fill="var(--blush)"
            />
            <path
              d="M72 44l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5 1.5-4.5Z"
              fill="var(--brand-text)"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
