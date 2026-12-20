import type { ConcernId } from '../data/smileDiscovery';

export function SmileDiscoveryVisual({ concern }: { concern: ConcernId }) {
  return (
    <div className="relative flex items-center justify-center py-3 sm:py-5" aria-hidden="true">
      {/* Soft ambient studio glow tailored per state */}
      <div
        className="pointer-events-none absolute h-52 w-52 sm:h-60 sm:w-60 rounded-full transition-all duration-500"
        style={{
          background:
            concern === 'discomfort'
              ? 'radial-gradient(circle, var(--blush-soft) 0%, transparent 70%)'
              : concern === 'cleaner'
              ? 'radial-gradient(circle, var(--indigo-soft) 0%, transparent 70%)'
              : concern === 'smile'
              ? 'radial-gradient(circle, var(--blush-soft) 0%, var(--indigo-soft) 45%, transparent 74%)'
              : concern === 'nervous'
              ? 'radial-gradient(circle, var(--indigo-soft) 0%, var(--blush-soft) 48%, transparent 74%)'
              : 'radial-gradient(circle, var(--indigo-soft) 0%, transparent 72%)',
        }}
      />

      <svg
        viewBox="0 0 360 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="smile-float relative z-10 h-[180px] sm:h-[205px] w-auto"
        style={{ filter: 'drop-shadow(0 16px 26px rgba(74, 61, 131, 0.13))' }}
      >
        <defs>
          {/* Sculpted porcelain ceramic tooth gradient */}
          <linearGradient id="lsCeramic" x1="180" y1="36" x2="180" y2="196" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--surface-white)" />
            <stop offset="68%" stopColor="var(--surface-white)" stopOpacity="0.96" />
            <stop offset="100%" stopColor="var(--surface-lavender)" />
          </linearGradient>
          {/* Subtle inner enamel highlight */}
          <linearGradient id="lsSheen" x1="120" y1="54" x2="210" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--brand-text)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--brand-text)" stopOpacity="0" />
          </linearGradient>
          {/* Soft blush gumline ribbon */}
          <linearGradient id="lsGumRibbon" x1="54" y1="154" x2="306" y2="154" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--blush)" stopOpacity="0.06" />
            <stop offset="50%" stopColor="var(--blush)" stopOpacity="0.42" />
            <stop offset="100%" stopColor="var(--blush)" stopOpacity="0.06" />
          </linearGradient>
          {/* Delicate focus aura */}
          <radialGradient id="lsBlushAura" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="var(--blush)" stopOpacity="0.48" />
            <stop offset="70%" stopColor="var(--blush)" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--blush)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle editorial studio horizon & framing arc */}
        <ellipse cx="180" cy="198" rx="92" ry="9" fill="var(--indigo-soft)" opacity="0.65" />
        <path
          d="M52 152C102 124 258 124 308 152"
          stroke="url(#lsGumRibbon)"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* ================================================================
            STATE 01: TOOTH DISCOMFORT — Sculpted molar with calm focus halo
           ================================================================ */}
        <g
          style={{
            opacity: concern === 'discomfort' ? 1 : 0,
            transform: concern === 'discomfort' ? 'translateY(0) scale(1)' : 'translateY(6px) scale(0.96)',
            transformOrigin: '180px 115px',
            transition: 'opacity 320ms var(--ease-calm), transform 320ms var(--ease-calm)',
          }}
        >
          {/* Fine framing ring */}
          <circle cx="180" cy="112" r="82" stroke="var(--hairline)" strokeWidth="1" />
          {/* Sculpted anatomical molar silhouette */}
          <path
            d="M180 56C165 56 156 47 140 48C118 49 107 68 111 96C114 119 123 139 129 162C133 177 141 185 149 185C157 185 162 169 168 154C172 144 188 144 192 154C198 169 203 185 211 185C219 185 227 177 231 162C237 139 246 119 249 96C253 68 242 49 220 48C204 47 195 56 180 56Z"
            fill="url(#lsCeramic)"
            stroke="var(--brand-text)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Subtle cusp ridge contour & sheen */}
          <path
            d="M138 66C149 74 166 76 180 71C194 76 211 74 222 66"
            stroke="var(--brand-text)"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M126 78C128 66 135 60 146 60"
            stroke="var(--brand-text)"
            strokeOpacity="0.28"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Soothing warm-blush sensitivity focal halo (non-graphic) */}
          <circle cx="222" cy="78" r="32" fill="url(#lsBlushAura)" />
          <circle cx="222" cy="78" r="18" stroke="var(--blush)" strokeWidth="1.4" strokeDasharray="3 4" />
          <circle cx="222" cy="78" r="9.5" fill="var(--surface-white)" stroke="var(--status-closed-text)" strokeWidth="1.6" />
          <circle cx="222" cy="78" r="3.5" fill="var(--status-closed-text)" />
        </g>

        {/* ================================================================
            STATE 02: CLEANER TEETH — Luminous enamel sheen & gumline care
           ================================================================ */}
        <g
          style={{
            opacity: concern === 'cleaner' ? 1 : 0,
            transform: concern === 'cleaner' ? 'translateY(0) scale(1)' : 'translateY(6px) scale(0.96)',
            transformOrigin: '180px 115px',
            transition: 'opacity 320ms var(--ease-calm), transform 320ms var(--ease-calm)',
          }}
        >
          {/* Delicate cleansing wave arcs */}
          <path
            d="M92 108C120 82 240 82 268 108"
            stroke="var(--blush)"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
          {/* Sculpted crown */}
          <path
            d="M180 54C166 54 157 46 142 47C121 48 110 67 114 95C117 118 125 139 131 161C135 176 143 184 151 184C159 184 164 168 170 153C173 144 187 144 190 153C196 168 201 184 209 184C217 184 225 176 229 161C235 139 243 118 246 95C250 67 239 48 218 47C203 46 194 54 180 54Z"
            fill="url(#lsCeramic)"
            stroke="var(--brand-text)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Diagonal pearl-enamel gleam band */}
          <path
            d="M132 72C146 60 165 62 178 68C160 88 148 106 138 128C128 112 125 89 132 72Z"
            fill="url(#lsSheen)"
          />
          {/* Clean gumline contour sweep */}
          <path
            d="M134 118C156 130 204 130 226 118"
            stroke="var(--blush)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Crisp editorial starlight facets */}
          <path d="M262 54L265.5 64.5L276 68L265.5 71.5L262 82L258.5 71.5L248 68L258.5 64.5L262 54Z" fill="var(--blush)" />
          <path d="M98 62L100.5 69.5L108 72L100.5 74.5L98 82L95.5 74.5L88 72L95.5 69.5L98 62Z" fill="var(--brand-text)" opacity="0.6" />
          <circle cx="256" cy="120" r="3" fill="var(--brand-text)" opacity="0.45" />
          <circle cx="106" cy="126" r="2.5" fill="var(--blush)" opacity="0.7" />
        </g>

        {/* ================================================================
            STATE 03: IMPROVE MY SMILE — Harmonious 6-tooth aesthetic arch
           ================================================================ */}
        <g
          style={{
            opacity: concern === 'smile' ? 1 : 0,
            transform: concern === 'smile' ? 'translateY(0) scale(1)' : 'translateY(6px) scale(0.96)',
            transformOrigin: '180px 115px',
            transition: 'opacity 320ms var(--ease-calm), transform 320ms var(--ease-calm)',
          }}
        >
          {/* Soft golden-proportion symmetry arc above */}
          <path
            d="M66 64C122 36 238 36 294 64"
            stroke="var(--hairline-strong)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
            strokeLinecap="round"
          />
          {/* Six sculpted aligned teeth (central incisors, lateral incisors, canines) */}
          <rect x="64" y="90" width="32" height="52" rx="14" fill="url(#lsCeramic)" stroke="var(--brand-text)" strokeWidth="1.5" />
          <rect x="101" y="78" width="35" height="64" rx="15" fill="url(#lsCeramic)" stroke="var(--brand-text)" strokeWidth="1.5" />
          <rect x="141" y="70" width="37" height="72" rx="16" fill="url(#lsCeramic)" stroke="var(--brand-text)" strokeWidth="1.7" />
          <rect x="182" y="70" width="37" height="72" rx="16" fill="url(#lsCeramic)" stroke="var(--brand-text)" strokeWidth="1.7" />
          <rect x="224" y="78" width="35" height="64" rx="15" fill="url(#lsCeramic)" stroke="var(--brand-text)" strokeWidth="1.5" />
          <rect x="264" y="90" width="32" height="52" rx="14" fill="url(#lsCeramic)" stroke="var(--brand-text)" strokeWidth="1.5" />

          {/* Subtle porcelain specular lines on central incisors */}
          <path d="M150 82V104" stroke="var(--brand-text)" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
          <path d="M191 82V104" stroke="var(--brand-text)" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />

          {/* Refined orthodontic alignment guide wire & delicate nodes */}
          <path
            d="M70 112C128 99 232 99 290 112"
            stroke="var(--blush)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {[
            { cx: 80, cy: 110 },
            { cx: 118.5, cy: 105 },
            { cx: 159.5, cy: 102.5 },
            { cx: 200.5, cy: 102.5 },
            { cx: 241.5, cy: 105 },
            { cx: 280, cy: 110 },
          ].map((pt) => (
            <g key={pt.cx}>
              <circle cx={pt.cx} cy={pt.cy} r="4.5" fill="var(--surface-white)" stroke="var(--indigo)" strokeWidth="1.5" />
              <circle cx={pt.cx} cy={pt.cy} r="1.8" fill="var(--indigo)" />
            </g>
          ))}

          {/* Smile highlight sparkle */}
          <path d="M294 52L296.5 59.5L304 62L296.5 64.5L294 72L291.5 64.5L284 62L291.5 59.5L294 52Z" fill="var(--blush)" />
        </g>

        {/* ================================================================
            STATE 04: NERVOUS ABOUT VISITING — Serene breathing comfort aura
           ================================================================ */}
        <g
          style={{
            opacity: concern === 'nervous' ? 1 : 0,
            transform: concern === 'nervous' ? 'translateY(0) scale(1)' : 'translateY(6px) scale(0.96)',
            transformOrigin: '180px 115px',
            transition: 'opacity 320ms var(--ease-calm), transform 320ms var(--ease-calm)',
          }}
        >
          {/* Layered calm breathing circles */}
          <circle cx="180" cy="112" r="84" stroke="var(--brand-text)" strokeOpacity="0.16" strokeWidth="1" />
          <circle cx="180" cy="112" r="68" stroke="var(--blush)" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="5 5" />
          <circle cx="180" cy="112" r="52" fill="var(--surface-white)" fillOpacity="0.45" />

          {/* Gentle sculpted tooth with reassuring check emblem */}
          <path
            d="M180 62C168 62 161 55 148 56C131 57 122 73 125 96C128 115 135 133 140 152C143 165 150 172 157 172C164 172 168 158 173 146C175 139 185 139 187 146C192 158 196 172 203 172C210 172 217 165 220 152C225 133 232 115 235 96C238 73 229 57 212 56C199 55 192 62 180 62Z"
            fill="url(#lsCeramic)"
            stroke="var(--brand-text)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="180" cy="108" r="18" fill="var(--surface-lavender)" stroke="var(--hairline-strong)" strokeWidth="1.2" />
          <path
            d="M172 108.5L177.5 114L189 102.5"
            stroke="var(--brand-text)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* ================================================================
            STATE 05: NOT SURE WHAT I NEED — Guided consultation compass arch
           ================================================================ */}
        <g
          style={{
            opacity: concern === 'unsure' ? 1 : 0,
            transform: concern === 'unsure' ? 'translateY(0) scale(1)' : 'translateY(6px) scale(0.96)',
            transformOrigin: '180px 115px',
            transition: 'opacity 320ms var(--ease-calm), transform 320ms var(--ease-calm)',
          }}
        >
          {/* Open consultation orbit */}
          <circle cx="180" cy="112" r="82" stroke="var(--hairline-strong)" strokeWidth="1.1" strokeDasharray="4 6" />
          {/* Three gentle balanced tooth silhouettes (panoramic overview) */}
          <rect x="88" y="88" width="42" height="58" rx="18" fill="url(#lsCeramic)" stroke="var(--brand-text)" strokeOpacity="0.55" strokeWidth="1.4" />
          <rect x="230" y="88" width="42" height="58" rx="18" fill="url(#lsCeramic)" stroke="var(--brand-text)" strokeOpacity="0.55" strokeWidth="1.4" />
          <path
            d="M180 58C168 58 160 51 148 52C131 53 123 69 126 93C128 113 135 131 140 151C143 164 150 172 157 172C164 172 168 158 173 145C175 138 185 138 187 145C192 158 196 172 203 172C210 172 217 164 220 151C225 131 232 113 234 93C237 69 229 53 212 52C200 51 192 58 180 58Z"
            fill="url(#lsCeramic)"
            stroke="var(--brand-text)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Subtle 3-point consultation guide markers */}
          <circle cx="109" cy="74" r="5" fill="var(--surface-white)" stroke="var(--blush)" strokeWidth="1.8" />
          <circle cx="180" cy="36" r="5.5" fill="var(--surface-white)" stroke="var(--indigo)" strokeWidth="1.8" />
          <circle cx="251" cy="74" r="5" fill="var(--surface-white)" stroke="var(--blush)" strokeWidth="1.8" />
          <path d="M114 72L174 39M246 72L186 39" stroke="var(--hairline-strong)" strokeWidth="1.2" strokeDasharray="2 4" />
        </g>
      </svg>
    </div>
  );
}
