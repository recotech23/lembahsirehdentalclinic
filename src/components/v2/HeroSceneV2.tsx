import { ArrowDown, ArrowUpRight, MapPin, Sparkles } from 'lucide-react';
import { ResponsivePhoto } from '../ResponsivePhoto';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { COPY } from '../../data/homeCopy';
import { trackConversionEvent } from '../../lib/analytics';
import { buildGeneralWhatsAppEnquiryUrl, PHOTOS } from '../../lib/clinic';
import type { BookingRequestOptions, DayInfo, Lang } from '../../types/site';

export function HeroSceneV2({
  lang,
  dayInfo,
  onOpenBooking,
  onScrollNext,
}: {
  lang: Lang;
  dayInfo: DayInfo;
  onOpenBooking: (options?: BookingRequestOptions) => void;
  onScrollNext: () => void;
}) {
  const t = COPY[lang];
  const isBm = lang === 'bm';
  const generalWhatsAppHref = buildGeneralWhatsAppEnquiryUrl(lang);
  const whatsAppCtaLabel = isBm ? 'Tanya di WhatsApp' : 'Chat on WhatsApp';

  const liveStatusText = dayInfo.isOpen
    ? t.hero.openNow
    : dayInfo.day === 2
    ? t.hero.closedTue
    : t.hero.closedNow;

  return (
    <>
      <section
        id="hero"
        data-v2-scene="hero"
        className="relative overflow-hidden bg-[var(--canvas)] lg:min-h-[calc(100svh-76px)] lg:max-h-[900px] lg:flex lg:items-center"
      >
        {/* Desktop Cinematic Full-Bleed Architectural Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 overflow-hidden"
        >
          <div
            data-v2-hero-bg
            className="h-full w-full will-change-transform origin-center"
          >
            <ResponsivePhoto
              photo={PHOTOS.heroChair}
              alt=""
              sizes="100vw"
              className="h-full w-full object-cover object-[72%_center]"
              priority
            />
          </div>
          {/* Soft editorial left-to-right canvas veil (light & dark theme aware) */}
          <div className="v2-hero-veil absolute inset-0" />
          {/* Gentle bottom fade into canvas for seamless transition */}
          <div className="v2-hero-bottom-fade absolute inset-x-0 bottom-0 h-28" />
        </div>

        {/* Editorial Foreground Content */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 pt-7 pb-10 sm:pt-11 sm:pb-14 lg:py-16">
          <div className="max-w-2xl lg:max-w-[580px]">
            {/* Trust & Live Status Badges */}
            <div
              data-v2-hero-stagger
              className="flex flex-wrap items-center gap-2 lg:w-[680px] lg:max-w-none"
            >
              <a
                href="#reviews"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-white)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] shadow-xs transition duration-200 hover:border-[var(--brand-text)]"
              >
                <Sparkles size={13} className="flex-none text-[var(--blush)]" aria-hidden="true" />
                <span>
                  ★ {t.hero.eyebrowBase}
                  <span className="hidden sm:inline">{t.hero.eyebrowCity}</span>
                </span>
              </a>

              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--surface-lavender)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-text)]">
                <span
                  className={`h-2 w-2 rounded-full ${dayInfo.isOpen ? 'bg-[var(--indigo)]' : 'bg-[var(--blush)]'}`}
                  aria-hidden="true"
                />
                {liveStatusText}
              </span>
            </div>

            {/* Editorial Serif Headline */}
            <h1
              data-v2-hero-stagger
              className="font-serif-editorial mt-5 sm:mt-6 text-[clamp(2.65rem,6vw,4.85rem)] leading-[1.02] text-[var(--ink)] text-balance"
            >
              <span>{t.hero.headlineLine1}</span>{' '}
              <em className="italic text-[var(--hero-italic)]">{t.hero.headlineItalic}</em>{' '}
              <span>{t.hero.headlineLine2}</span>
            </h1>

            {/* Calm Editorial Accent Rule */}
            <div
              data-v2-hero-stagger
              aria-hidden="true"
              className="mt-5 h-[2px] w-14 rounded-full bg-[var(--blush)]"
            />

            {/* Supporting Copy */}
            <p
              data-v2-hero-stagger
              className="mt-5 max-w-xl text-base sm:text-[1.0625rem] leading-relaxed text-[var(--ink-body)]"
            >
              {t.hero.subcopy}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              data-v2-hero-stagger
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5"
            >
              <button
                type="button"
                onClick={() => onOpenBooking({ service: 'scaling' })}
                className="btn-indigo w-full sm:w-auto"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowUpRight size={17} className="arrow-diag" />
              </button>
              <a
                href={generalWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('whatsapp_enquiry_click', 'hero')}
                className="btn-outline w-full sm:w-auto bg-[var(--surface-white)]/85"
              >
                <WhatsAppIcon size={17} className="text-[var(--brand-text)] flex-none" />
                <span>{whatsAppCtaLabel}</span>
              </a>
            </div>

            {/* Quiet Location & Patient Rating Footnote (Desktop) */}
            <div
              data-v2-hero-stagger
              className="hidden lg:flex mt-10 pt-5 border-t border-[var(--hairline)] items-center justify-between gap-6 text-xs text-[var(--muted)]"
            >
              <span className="inline-flex items-center gap-2 font-medium text-[var(--ink-body)]">
                <MapPin size={14} className="flex-none text-[var(--brand-text)]" aria-hidden="true" />
                {t.hero.photoCaption}
              </span>
              <button
                type="button"
                onClick={onScrollNext}
                className="group inline-flex items-center gap-1.5 font-semibold text-[var(--brand-text)] hover:opacity-80 transition-opacity cursor-pointer"
              >
                <span>{isBm ? 'Terokai Klinik' : 'Scroll to explore'}</span>
                <ArrowDown size={14} className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Clean Editorial Photography Composition (< lg) */}
          <div className="lg:hidden mt-7 space-y-4">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[16/10]">
              <ResponsivePhoto
                photo={PHOTOS.heroChair}
                alt="Sunlit modern dental treatment room inside Lembah Sireh Dental Clinic Kota Bharu"
                sizes="(max-width: 767px) 92vw, 720px"
                className="h-full w-full object-cover"
                priority
              />
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto rounded-full border border-[var(--hairline)] bg-[var(--header-bg)] px-3.5 py-1.5 text-[11px] font-semibold text-[var(--ink)]">
                {t.hero.photoCaption}
              </div>
            </div>

            <div className="theme-surface rounded-2xl border border-[var(--hairline)] bg-[var(--surface-white)] p-5">
              <div className="flex items-center gap-1.5 text-[var(--brand-text)]">
                <span className="text-xs tracking-widest text-[var(--star-color)]" aria-label="5 stars">
                  ★★★★★
                </span>
                <span className="text-xs font-semibold text-[var(--muted)]">{t.hero.sideCardMeta}</span>
              </div>
              <p className="font-serif-editorial mt-2 text-xl leading-snug text-[var(--ink)]">
                {t.hero.sideCardQuote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Infinite Trust Marquee Strip */}
      <section
        className="marquee-section hairline-t hairline-b bg-[var(--surface-white)] py-4"
        aria-label="Clinic trust highlights"
      >
        <div className="marquee-viewport">
          <div className="marquee-rail">
            {[0, 1].map((trackIdx) => (
              <div
                key={trackIdx}
                className={`marquee-track${trackIdx === 1 ? ' marquee-dup' : ''}`}
                aria-hidden={trackIdx === 1 ? true : undefined}
              >
                {[0, 1].map((copyIdx) => {
                  const isDuplicate = trackIdx === 1 || copyIdx === 1;
                  return (
                    <div
                      key={`${trackIdx}-${copyIdx}`}
                      className={`marquee-group${isDuplicate ? ' marquee-dup' : ''}`}
                      aria-hidden={isDuplicate ? true : undefined}
                    >
                      {t.marquee.map((item) => (
                        <div key={`${trackIdx}-${copyIdx}-${item}`} className="marquee-item flex items-center gap-9 whitespace-nowrap">
                          <span className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--brand-text)]">{item}</span>
                          <span className="marquee-sep text-[var(--blush)] text-sm" aria-hidden="true">
                            ✦
                          </span>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
