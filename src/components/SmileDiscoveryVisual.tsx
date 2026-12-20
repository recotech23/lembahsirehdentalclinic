import type { ConcernId } from '../data/smileDiscovery';

export function SmileDiscoveryVisual({ concern }: { concern: ConcernId }) {
  return (
    <div className="relative flex items-center justify-center py-4 sm:py-6" aria-hidden="true">
      {/* Subtle organic radial glow behind illustration */}
      <div
        className="pointer-events-none absolute h-48 w-48 sm:h-56 sm:w-56 rounded-full transition-all duration-500"
        style={{
          background:
            concern === 'discomfort'
              ? 'radial-gradient(circle, var(--blush-soft) 0%, transparent 72%)'
              : concern === 'smile'
              ? 'radial-gradient(circle, var(--indigo-soft) 0%, transparent 72%)'
              : 'radial-gradient(circle, rgba(255,255,255,0.65) 0%, transparent 72%)',
        }}
      />

      <svg
        viewBox="0 0 320 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="smile-float relative z-10 h-[175px] sm:h-[205px] w-auto drop-shadow-[0_14px_24px_rgba(74,61,131,0.12)]"
      >
        <defs>
          <linearGradient id="lsToothFill" x1="160" y1="32" x2="160" y2="196" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--surface-white)" />
            <stop offset="100%" stopColor="var(--surface-lavender)" />
          </linearGradient>
          <linearGradient id="lsGumArc" x1="60" y1="145" x2="260" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--blush)" stopOpacity="0.2" />
            <stop offset="50%" stopColor="var(--blush)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--blush)" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Soft botanical / wellness orbit ring */}
        <circle
          cx="160"
          cy="116"
          r="84"
          stroke="var(--hairline-strong)"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity={concern === 'nervous' || concern === 'unsure' ? 0.9 : 0.45}
          style={{ transition: 'opacity 320ms ease-out' }}
        />

        {/* Subtle gumline foundation arc */}
        <path
          d="M52 152C88 124 232 124 268 152"
          stroke="url(#lsGumArc)"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* STATE: Improve Smile — Harmonious aligned arch */}
        <g
          style={{
            opacity: concern === 'smile' ? 1 : 0,
            transform: concern === 'smile' ? 'scale(1)' : 'scale(0.96)',
            transformOrigin: '160px 115px',
            transition: 'opacity 320ms ease-out, transform 320ms ease-out',
          }}
        >
          {/* Five softly sculpted aligned upper teeth */}
          <rect x="66" y="88" width="32" height="50" rx="14" fill="url(#lsToothFill)" stroke="var(--brand-text)" strokeWidth="1.5" />
          <rect x="102" y="76" width="35" height="62" rx="15" fill="url(#lsToothFill)" stroke="var(--brand-text)" strokeWidth="1.5" />
          <rect x="142" y="70" width="36" height="68" rx="16" fill="url(#lsToothFill)" stroke="var(--brand-text)" strokeWidth="1.7" />
          <rect x="183" y="76" width="35" height="62" rx="15" fill="url(#lsToothFill)" stroke="var(--brand-text)" strokeWidth="1.5" />
          <rect x="222" y="88" width="32" height="50" rx="14" fill="url(#lsToothFill)" stroke="var(--brand-text)" strokeWidth="1.5" />

          {/* Refined orthodontic alignment guide curve */}
          <path
            d="M72 109C118 99 202 99 248 109"
            stroke="var(--blush)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {[82, 119.5, 160, 200.5, 238].map((cx) => (
            <circle key={cx} cx={cx} cy={cx === 160 ? 102 : cx === 119.5 || cx === 200.5 ? 104 : 108} r="3.5" fill="var(--indigo)" />
          ))}
          {/* Delicate smile sparkle */}
          <path d="M248 56L251 64L259 67L251 70L248 78L245 70L237 67L245 64L248 56Z" fill="var(--blush)" />
        </g>

        {/* STATES: Single sculptural tooth (discomfort, cleaner, nervous, unsure) */}
        <g
          style={{
            opacity: concern === 'smile' ? 0 : 1,
            transform: concern === 'smile' ? 'scale(0.95)' : 'scale(1)',
            transformOrigin: '160px 115px',
            transition: 'opacity 320ms ease-out, transform 320ms ease-out',
          }}
        >
          {/* Main editorial tooth silhouette */}
          <path
            d="M160 52C146 52 139 45 125 45C105 45 94 63 97 89C100 112 108 132 114 157C118 174 126 184 134 184C142 184 146 168 151 153C154 144 166 144 169 153C174 168 178 184 186 184C194 184 202 174 206 157C212 132 220 112 223 89C226 63 215 45 195 45C181 45 174 52 160 52Z"
            fill="url(#lsToothFill)"
            stroke="var(--brand-text)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Subtle enamel light reflection */}
          <path
            d="M115 74C116 64 123 58 133 58"
            stroke="var(--brand-text)"
            strokeOpacity="0.28"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Discomfort state: gentle warm focus halo (non-graphic, calm) */}
          <g style={{ opacity: concern === 'discomfort' ? 1 : 0, transition: 'opacity 300ms ease-out' }}>
            <circle cx="195" cy="76" r="22" fill="var(--blush)" fillOpacity="0.18" />
            <circle cx="195" cy="76" r="13" stroke="var(--blush)" strokeWidth="1.75" />
            <circle cx="195" cy="76" r="5" fill="var(--status-closed-text)" />
          </g>

          {/* Cleaner teeth state: fresh polish sheen + gentle sparkles */}
          <g style={{ opacity: concern === 'cleaner' ? 1 : 0, transition: 'opacity 300ms ease-out' }}>
            <path d="M126 98C144 108 176 108 194 98" stroke="var(--blush)" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 5" />
            <path d="M236 58L239 67L248 70L239 73L236 82L233 73L224 70L233 67L236 58Z" fill="var(--blush)" />
            <path d="M84 62L86 68L92 70L86 72L84 78L82 72L76 70L82 68L84 62Z" fill="var(--brand-text)" opacity="0.65" />
            <circle cx="232" cy="116" r="3" fill="var(--brand-text)" opacity="0.4" />
          </g>

          {/* Nervous patient state: soothing concentric calm waves */}
          <g style={{ opacity: concern === 'nervous' ? 1 : 0, transition: 'opacity 300ms ease-out' }}>
            <circle cx="160" cy="112" r="64" stroke="var(--blush)" strokeWidth="1.4" strokeOpacity="0.65" />
            <circle cx="160" cy="112" r="76" stroke="var(--brand-text)" strokeWidth="1" strokeOpacity="0.3" />
            <path
              d="M148 111L156 119L173 102"
              stroke="var(--brand-text)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Unsure / consultation state: gentle 3-point consultation guide */}
          <g style={{ opacity: concern === 'unsure' ? 1 : 0, transition: 'opacity 300ms ease-out' }}>
            <circle cx="88" cy="108" r="4" fill="var(--blush)" />
            <circle cx="232" cy="108" r="4" fill="var(--blush)" />
            <circle cx="160" cy="30" r="4" fill="var(--brand-text)" />
            <path d="M148 112H172" stroke="var(--brand-text)" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
            <path d="M160 100V124" stroke="var(--brand-text)" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}
