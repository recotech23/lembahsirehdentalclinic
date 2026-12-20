import type { DentalRegionId } from '../data/dentalExplorer';

interface DentalArchModelProps {
  selected: DentalRegionId;
  hovered: DentalRegionId | null;
  labels: Record<DentalRegionId, string>;
  onSelect: (region: DentalRegionId) => void;
  onHover: (region: DentalRegionId | null) => void;
}

const HOTSPOTS: Array<{ id: DentalRegionId; num: string; left: string; top: string }> = [
  { id: 'front', num: '01', left: '50%', top: '46%' },
  { id: 'back', num: '02', left: '24%', top: '52%' },
  { id: 'gums', num: '03', left: '59%', top: '26%' },
  { id: 'wisdom', num: '04', left: '84%', top: '53%' },
];

export function DentalArchModel({
  selected,
  hovered,
  labels,
  onSelect,
  onHover,
}: DentalArchModelProps) {
  const activeRegion = hovered ?? selected;

  const isHighlighted = (region: DentalRegionId) => activeRegion === region;
  const isSelected = (region: DentalRegionId) => selected === region;

  const toothStroke = (region: DentalRegionId) =>
    isHighlighted(region) ? 'var(--indigo)' : 'var(--explorer-tooth-stroke)';

  const toothStrokeWidth = (region: DentalRegionId) =>
    isSelected(region) ? 2.1 : isHighlighted(region) ? 1.85 : 1.15;

  const toothFilter = (region: DentalRegionId) =>
    isHighlighted(region) ? 'url(#porcelainHighlightShadow)' : 'url(#porcelainSoftShadow)';

  const toothFill = (region: DentalRegionId) =>
    isHighlighted(region) ? 'url(#porcelainActive)' : 'url(#porcelainIvory)';

  return (
    <div className="relative mx-auto w-full max-w-[660px] select-none">
      {/* Studio Backdrop Stage */}
      <div className="relative aspect-[16/11] w-full flex items-center justify-center">
        <svg
          viewBox="0 0 640 440"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Interactive anatomical dental arch illustration"
          className="h-full w-full"
        >
          <defs>
            {/* Porcelain-ivory ceramic tooth gradient */}
            <linearGradient id="porcelainIvory" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--explorer-enamel-top)" />
              <stop offset="58%" stopColor="var(--explorer-enamel-mid)" />
              <stop offset="100%" stopColor="var(--explorer-enamel-bot)" />
            </linearGradient>

            {/* Porcelain highlight gradient with restrained lavender warmth */}
            <linearGradient id="porcelainActive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--explorer-enamel-active-top)" />
              <stop offset="62%" stopColor="var(--explorer-enamel-active-mid)" />
              <stop offset="100%" stopColor="var(--explorer-enamel-active-bot)" />
            </linearGradient>

            {/* Lower tooth reversed ivory gradient */}
            <linearGradient id="porcelainLower" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="var(--explorer-enamel-top)" />
              <stop offset="60%" stopColor="var(--explorer-enamel-mid)" />
              <stop offset="100%" stopColor="var(--explorer-enamel-bot)" />
            </linearGradient>

            {/* Natural sculpted upper gum tissue */}
            <linearGradient id="gumUpper" x1="320" y1="54" x2="320" y2="178" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--explorer-gum-deep)" />
              <stop offset="62%" stopColor="var(--explorer-gum-mid)" />
              <stop offset="100%" stopColor="var(--explorer-gum-margin)" />
            </linearGradient>

            {/* Natural sculpted lower gum tissue */}
            <linearGradient id="gumLower" x1="320" y1="386" x2="320" y2="262" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--explorer-gum-deep)" />
              <stop offset="62%" stopColor="var(--explorer-gum-mid)" />
              <stop offset="100%" stopColor="var(--explorer-gum-margin)" />
            </linearGradient>

            {/* Soft oral cavity depth between upper & lower arches */}
            <radialGradient id="oralDepth" cx="0.5" cy="0.5" r="0.55">
              <stop offset="0%" stopColor="var(--explorer-cavity-core)" />
              <stop offset="75%" stopColor="var(--explorer-cavity-edge)" />
              <stop offset="100%" stopColor="var(--explorer-cavity-edge)" stopOpacity="0" />
            </radialGradient>

            {/* Restrained lavender spotlight glow */}
            <radialGradient id="lavenderSpotlight" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="var(--indigo)" stopOpacity="0.16" />
              <stop offset="65%" stopColor="var(--blush)" stopOpacity="0.08" />
              <stop offset="100%" stopColor="var(--indigo)" stopOpacity="0" />
            </radialGradient>

            {/* Soft natural studio shadows */}
            <filter id="porcelainSoftShadow" x="-12%" y="-12%" width="124%" height="128%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#2A2046" floodOpacity="0.11" />
            </filter>
            <filter id="porcelainHighlightShadow" x="-18%" y="-18%" width="136%" height="136%">
              <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#4A3D83" floodOpacity="0.24" />
            </filter>
          </defs>

          {/* Subtle studio pedestal shadow */}
          <ellipse cx="320" cy="402" rx="236" ry="18" fill="var(--indigo-soft)" opacity="0.7" />
          {/* Soft ambient studio backdrop ellipse */}
          <ellipse cx="320" cy="222" rx="282" ry="158" fill="url(#lavenderSpotlight)" />

          {/* Subtle anatomical depth between upper and lower arches */}
          <ellipse cx="320" cy="226" rx="242" ry="90" fill="url(#oralDepth)" />

          {/* ==============================================================
              REGION 03: GUM AREAS (Upper & Lower Natural Gingival Tissue)
             ============================================================== */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => onHover('gums')}
            onMouseLeave={() => onHover(null)}
            onClick={() => onSelect('gums')}
            style={{ transition: 'filter 240ms ease-out, opacity 240ms ease-out' }}
          >
            {/* Upper gingival tissue with subtle scalloped papillae */}
            <path
              d="M68 184C78 112 168 62 320 62C472 62 562 112 572 184C562 170 548 164 534 171C518 156 496 154 478 165C458 148 434 146 414 159C396 142 372 140 354 153C338 139 302 139 286 153C268 140 244 142 226 159C206 146 182 148 162 165C144 154 122 156 106 171C92 164 78 170 68 184Z"
              fill="url(#gumUpper)"
              stroke={isHighlighted('gums') ? 'var(--indigo)' : 'var(--explorer-gum-stroke)'}
              strokeWidth={isSelected('gums') ? 2.2 : isHighlighted('gums') ? 1.8 : 1}
              style={{ transition: 'stroke 220ms ease-out, stroke-width 220ms ease-out' }}
            />
            {/* Upper gingival contour specular highlight */}
            <path
              d="M126 116C184 84 456 84 514 116"
              stroke="white"
              strokeOpacity={isHighlighted('gums') ? 0.36 : 0.22}
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Lower gingival tissue with subtle scalloped margin */}
            <path
              d="M78 262C92 332 178 380 320 380C462 380 548 332 562 262C548 274 532 278 518 271C502 286 480 288 462 278C444 294 422 296 402 284C384 298 362 300 344 289C330 299 310 299 296 289C278 300 256 298 238 284C218 296 196 294 178 278C160 288 138 286 122 271C108 278 92 274 78 262Z"
              fill="url(#gumLower)"
              stroke={isHighlighted('gums') ? 'var(--indigo)' : 'var(--explorer-gum-stroke)'}
              strokeWidth={isSelected('gums') ? 2.2 : isHighlighted('gums') ? 1.8 : 1}
              style={{ transition: 'stroke 220ms ease-out, stroke-width 220ms ease-out' }}
            />
            {/* Restrained lavender margin accent when Gum Areas highlighted */}
            <path
              d="M114 166C190 132 450 132 526 166"
              stroke="var(--indigo)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="6 6"
              opacity={isHighlighted('gums') ? 0.72 : 0}
              style={{ transition: 'opacity 240ms ease-out' }}
            />
          </g>

          {/* ==============================================================
              REGION 04: WISDOM TOOTH AREA (Posterior Third Molars, L & R)
             ============================================================== */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => onHover('wisdom')}
            onMouseLeave={() => onHover(null)}
            onClick={() => onSelect('wisdom')}
            filter={toothFilter('wisdom')}
          >
            {/* Right upper & lower wisdom tooth zone (primary spotlight corner) */}
            <ellipse
              cx="536"
              cy="224"
              rx="42"
              ry="56"
              fill="var(--indigo)"
              opacity={isHighlighted('wisdom') ? 0.14 : 0}
              style={{ transition: 'opacity 240ms ease-out' }}
            />
            <ellipse
              cx="104"
              cy="224"
              rx="42"
              ry="56"
              fill="var(--indigo)"
              opacity={isHighlighted('wisdom') ? 0.11 : 0}
              style={{ transition: 'opacity 240ms ease-out' }}
            />

            {/* Upper Right Wisdom Molar */}
            <path
              d="M521 168C524 156 544 156 554 167C562 176 561 199 555 210C549 218 530 218 523 209C518 201 518 179 521 168Z"
              fill={toothFill('wisdom')}
              stroke={toothStroke('wisdom')}
              strokeWidth={toothStrokeWidth('wisdom')}
            />
            {/* Lower Right Wisdom Molar */}
            <path
              d="M518 232C525 224 545 224 552 233C558 242 556 263 548 273C539 282 522 281 516 271C512 262 513 240 518 232Z"
              fill={isHighlighted('wisdom') ? 'url(#porcelainActive)' : 'url(#porcelainLower)'}
              stroke={toothStroke('wisdom')}
              strokeWidth={toothStrokeWidth('wisdom')}
            />
            {/* Upper Left Wisdom Molar */}
            <path
              d="M119 168C116 156 96 156 86 167C78 176 79 199 85 210C91 218 110 218 117 209C122 201 122 179 119 168Z"
              fill={toothFill('wisdom')}
              stroke={toothStroke('wisdom')}
              strokeWidth={toothStrokeWidth('wisdom')}
            />
            {/* Lower Left Wisdom Molar */}
            <path
              d="M122 232C115 224 95 224 88 233C82 242 84 263 92 273C101 282 118 281 124 271C128 262 127 240 122 232Z"
              fill={isHighlighted('wisdom') ? 'url(#porcelainActive)' : 'url(#porcelainLower)'}
              stroke={toothStroke('wisdom')}
              strokeWidth={toothStrokeWidth('wisdom')}
            />
            {/* Subtle occlusal cusp ridges */}
            <path d="M530 198C536 202 544 202 549 198" stroke="var(--explorer-cusp)" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M91 198C96 202 104 202 110 198" stroke="var(--explorer-cusp)" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* ==============================================================
              REGION 02: BACK TEETH (Premolars & 1st/2nd Molars, L & R)
             ============================================================== */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => onHover('back')}
            onMouseLeave={() => onHover(null)}
            onClick={() => onSelect('back')}
            filter={toothFilter('back')}
          >
            {/* Left Upper Molars & Premolars */}
            <path
              d="M124 159C132 149 154 149 162 160C166 172 166 202 159 213C151 221 131 221 124 212C118 201 119 170 124 159Z"
              fill={toothFill('back')}
              stroke={toothStroke('back')}
              strokeWidth={toothStrokeWidth('back')}
            />
            <path
              d="M167 154C175 144 195 144 202 155C206 168 206 202 199 214C191 222 173 222 167 213C162 201 163 166 167 154Z"
              fill={toothFill('back')}
              stroke={toothStroke('back')}
              strokeWidth={toothStrokeWidth('back')}
            />
            {/* Left Lower Molars & Premolars */}
            <path
              d="M126 232C133 223 153 223 160 233C165 244 164 271 157 281C149 289 131 289 125 279C120 268 121 242 126 232Z"
              fill={isHighlighted('back') ? 'url(#porcelainActive)' : 'url(#porcelainLower)'}
              stroke={toothStroke('back')}
              strokeWidth={toothStrokeWidth('back')}
            />
            <path
              d="M167 232C174 223 193 223 200 233C204 245 204 273 197 283C190 291 172 291 166 281C162 270 163 243 167 232Z"
              fill={isHighlighted('back') ? 'url(#porcelainActive)' : 'url(#porcelainLower)'}
              stroke={toothStroke('back')}
              strokeWidth={toothStrokeWidth('back')}
            />

            {/* Right Upper Molars & Premolars */}
            <path
              d="M478 159C486 149 508 149 516 160C521 170 522 201 516 212C509 221 489 221 481 213C474 202 474 172 478 159Z"
              fill={toothFill('back')}
              stroke={toothStroke('back')}
              strokeWidth={toothStrokeWidth('back')}
            />
            <path
              d="M438 154C445 144 465 144 473 155C477 166 478 201 473 213C467 222 449 222 441 214C434 202 434 168 438 154Z"
              fill={toothFill('back')}
              stroke={toothStroke('back')}
              strokeWidth={toothStrokeWidth('back')}
            />
            {/* Right Lower Molars & Premolars */}
            <path
              d="M480 232C487 223 507 223 514 233C519 242 520 268 515 279C509 289 491 289 483 281C476 271 475 244 480 232Z"
              fill={isHighlighted('back') ? 'url(#porcelainActive)' : 'url(#porcelainLower)'}
              stroke={toothStroke('back')}
              strokeWidth={toothStrokeWidth('back')}
            />
            <path
              d="M440 232C447 223 466 223 473 233C477 243 478 270 474 281C468 291 450 291 443 283C436 273 436 245 440 232Z"
              fill={isHighlighted('back') ? 'url(#porcelainActive)' : 'url(#porcelainLower)'}
              stroke={toothStroke('back')}
              strokeWidth={toothStrokeWidth('back')}
            />

            {/* Subtle anatomical buccal cusp highlights */}
            <path d="M134 198C140 203 148 203 154 198" stroke="var(--explorer-cusp)" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M176 199C182 204 189 204 194 199" stroke="var(--explorer-cusp)" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M486 198C492 203 500 203 506 198" stroke="var(--explorer-cusp)" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M446 199C451 204 458 204 464 199" stroke="var(--explorer-cusp)" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* ==============================================================
              REGION 01: FRONT TEETH (Canines, Lateral & Central Incisors)
             ============================================================== */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => onHover('front')}
            onMouseLeave={() => onHover(null)}
            onClick={() => onSelect('front')}
            filter={toothFilter('front')}
          >
            {/* Upper Left Canine */}
            <path
              d="M208 148C215 139 232 139 239 149C243 162 243 200 235 215C229 224 218 224 212 215C205 201 205 161 208 148Z"
              fill={toothFill('front')}
              stroke={toothStroke('front')}
              strokeWidth={toothStrokeWidth('front')}
            />
            {/* Upper Left Lateral Incisor */}
            <path
              d="M244 146C251 138 268 138 275 147C278 160 278 201 273 215C268 222 251 222 246 215C242 201 241 160 244 146Z"
              fill={toothFill('front')}
              stroke={toothStroke('front')}
              strokeWidth={toothStrokeWidth('front')}
            />
            {/* Upper Left Central Incisor */}
            <path
              d="M279 142C288 134 309 134 318 143C320 158 320 204 316 218C310 225 287 225 281 218C277 204 276 158 279 142Z"
              fill={toothFill('front')}
              stroke={toothStroke('front')}
              strokeWidth={toothStrokeWidth('front')}
            />
            {/* Upper Right Central Incisor */}
            <path
              d="M322 143C331 134 352 134 361 142C364 158 363 204 359 218C353 225 330 225 324 218C320 204 320 158 322 143Z"
              fill={toothFill('front')}
              stroke={toothStroke('front')}
              strokeWidth={toothStrokeWidth('front')}
            />
            {/* Upper Right Lateral Incisor */}
            <path
              d="M365 147C372 138 389 138 396 146C399 160 398 201 394 215C389 222 372 222 367 215C362 201 362 160 365 147Z"
              fill={toothFill('front')}
              stroke={toothStroke('front')}
              strokeWidth={toothStrokeWidth('front')}
            />
            {/* Upper Right Canine */}
            <path
              d="M401 149C408 139 425 139 432 148C435 161 435 201 428 215C422 224 411 224 405 215C397 200 397 162 401 149Z"
              fill={toothFill('front')}
              stroke={toothStroke('front')}
              strokeWidth={toothStrokeWidth('front')}
            />

            {/* Lower Front Teeth (6 sculpted anterior teeth) */}
            {[
              { x: 207, w: 32, h: 58 },
              { x: 243, w: 33, h: 60 },
              { x: 280, w: 37, h: 62 },
              { x: 323, w: 37, h: 62 },
              { x: 364, w: 33, h: 60 },
              { x: 401, w: 32, h: 58 },
            ].map((t) => (
              <rect
                key={t.x}
                x={t.x}
                y={230}
                width={t.w}
                height={t.h}
                rx={13}
                fill={isHighlighted('front') ? 'url(#porcelainActive)' : 'url(#porcelainLower)'}
                stroke={toothStroke('front')}
                strokeWidth={toothStrokeWidth('front')}
              />
            ))}

            {/* Sculptural porcelain specular light reflections on upper incisors */}
            <path d="M290 156V188" stroke="white" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
            <path d="M333 156V188" stroke="white" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
            <path d="M254 159V184" stroke="white" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M375 159V184" stroke="white" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </svg>

        {/* Accessible Interactive Hotspot Pins (44x44px minimum touch targets) */}
        {HOTSPOTS.map((spot) => {
          const active = isSelected(spot.id);
          const isHover = hovered === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              aria-pressed={active}
              aria-label={labels[spot.id]}
              onClick={() => onSelect(spot.id)}
              onMouseEnter={() => onHover(spot.id)}
              onMouseLeave={() => onHover(null)}
              style={{ left: spot.left, top: spot.top }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-text)]"
            >
              {/* Subtle lavender outer pulse ring when active */}
              <span
                aria-hidden="true"
                className={`absolute rounded-full transition-all duration-300 ${
                  active
                    ? 'h-9 w-9 bg-[var(--indigo)]/22 scale-100'
                    : isHover
                    ? 'h-8 w-8 bg-[var(--indigo)]/15 scale-100'
                    : 'h-6 w-6 bg-transparent scale-75'
                }`}
              />
              {/* Crisp ceramic hotspot dot */}
              <span
                aria-hidden="true"
                className={`relative inline-flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold tracking-tight shadow-sm transition-all duration-200 ${
                  active
                    ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)] scale-110'
                    : 'border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)] group-hover:border-[var(--indigo)] group-hover:scale-105'
                }`}
              >
                {spot.num}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
