import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { ResponsivePhoto } from '../ResponsivePhoto';
import { ABOUT_COPY } from '../../data/aboutData';
import { COPY } from '../../data/homeCopy';
import { CLINIC, PHOTOS } from '../../lib/clinic';
import { buildPath } from '../../lib/routing';
import type { Lang } from '../../types/site';

function PatientReviewCarouselV2({
  quotes,
  lang,
}: {
  quotes: Array<{ text: string; detail: string }>;
  lang: Lang;
}) {
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const current = quotes[index % quotes.length];
  const effectivelyPaused = reduced || hoverPaused || focusPaused;

  useEffect(() => {
    if (effectivelyPaused || quotes.length <= 1) return;
    const timer = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 8500);
    return () => window.clearTimeout(timer);
  }, [index, quotes.length, lang, effectivelyPaused]);

  const goPrev = () => setIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  const goNext = () => setIndex((prev) => (prev + 1) % quotes.length);

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  return (
    <div
      className="mx-auto max-w-3xl text-center"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setFocusPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocusPaused(false);
        }
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="mb-3 flex items-center justify-center gap-1 text-base tracking-[0.22em] text-[var(--star-color)]"
        aria-label="5 stars"
      >
        ★★★★★
      </div>

      <div
        id="patient-quote-panel"
        role="tabpanel"
        aria-live="polite"
        aria-atomic="true"
        className="min-h-[120px] sm:min-h-[144px] flex items-center justify-center"
      >
        <blockquote
          key={`${lang}-${index}`}
          className="quote-crossfade font-serif-editorial text-[clamp(1.75rem,3.8vw,3rem)] leading-[1.12] text-[var(--ink)] text-balance"
        >
          <span className="text-[var(--brand-text)]" aria-hidden="true">“</span>
          {current.text}
          <span className="text-[var(--brand-text)]" aria-hidden="true">”</span>
        </blockquote>
      </div>

      <div className="mt-4 flex justify-center">
        <p
          key={`${lang}-detail-${index}`}
          className="quote-crossfade inline-flex items-center rounded-full border border-[var(--hairline)] bg-[var(--surface-lavender)] px-4 py-1.5 text-xs sm:text-sm font-medium text-[var(--muted)]"
        >
          {current.detail}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous patient quote"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] active:scale-95 cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        <div
          className="flex items-center gap-0.5"
          role="tablist"
          aria-label="Select patient quote"
          onKeyDown={onTabKeyDown}
        >
          {quotes.map((q, i) => (
            <button
              key={q.text}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-controls="patient-quote-panel"
              aria-label={`Quote ${i + 1}`}
              onClick={() => setIndex(i)}
              className="group inline-flex h-8 min-w-8 items-center justify-center rounded-full px-1 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-7 bg-[var(--indigo)]' : 'w-2 bg-[var(--hairline-strong)] group-hover:bg-[var(--brand-text)]'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next patient quote"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] active:scale-95 cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export function ClinicExperienceSceneV2({
  lang,
  onNavigate,
}: {
  lang: Lang;
  onNavigate: (href: string) => void;
}) {
  const env = ABOUT_COPY[lang].environment;
  const t = COPY[lang];
  const isBm = lang === 'bm';
  const aboutHref = buildPath('about', lang);

  // Featured large-format hero space (Warm-lit Waiting Lounge) + 3 supporting clinical spaces
  const primarySpace = env.spaces[0];
  const secondarySpaces = env.spaces.slice(1);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      <section
        id="clinic-experience"
        data-v2-scene="experience"
        aria-labelledby="clinic-experience-heading"
        className="hairline-t bg-[var(--surface-white)] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Split Editorial Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 lg:items-end">
            <div className="lg:col-span-7">
              <p
                data-v2-stagger
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                <span>04 · {env.eyebrow}</span>
              </p>

              <h2
                id="clinic-experience-heading"
                data-v2-stagger
                className="font-serif-editorial mt-3 text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[1.05] text-[var(--ink)] text-balance"
              >
                {env.heading}
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
              <p data-v2-stagger className="text-sm sm:text-base leading-relaxed text-[var(--muted)] lg:text-right">
                {env.lead}
              </p>
              <a
                href={aboutHref}
                onClick={(e) => handleLinkClick(e, aboutHref)}
                data-v2-stagger
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--brand-text)] hover:underline"
              >
                <span>{isBm ? 'Ketahui lebih lanjut tentang klinik kami' : 'Explore our full clinic story'}</span>
                <ArrowRight size={14} className="arrow-right" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Large-Format Panoramic Feature Frame with Subtle Parallax & Mask Reveal */}
          {primarySpace && (
            <figure
              data-v2-mask-reveal
              className="mt-10 sm:mt-12 relative overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)]"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9.5] overflow-hidden">
                <div data-v2-parallax="deep" className="absolute inset-x-0 -top-[10%] -bottom-[10%] will-change-transform">
                  <ResponsivePhoto
                    photo={PHOTOS[primarySpace.photoKey]}
                    alt={primarySpace.photoAlt}
                    sizes="(max-width: 1152px) 92vw, 1100px"
                    className="h-full w-full object-cover object-[center_45%]"
                  />
                </div>
                <div className="v2-photo-scrim-bottom pointer-events-none absolute inset-x-0 bottom-0 h-32" />
              </div>

              <figcaption className="relative z-10 border-t border-[var(--hairline)] bg-[var(--surface-white)] px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                    {primarySpace.label}
                  </span>
                  <p className="font-serif-editorial mt-0.5 text-xl sm:text-2xl text-[var(--ink)]">
                    {primarySpace.title}
                  </p>
                </div>
                <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                  {primarySpace.description}
                </p>
              </figcaption>
            </figure>
          )}

          {/* 3-Column Editorial Clinical Facilities Gallery */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {secondarySpaces.map((space, idx) => (
              <figure
                key={space.id}
                data-v2-facility-card
                className="group theme-surface overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--canvas)] flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-lavender)]">
                  <div
                    data-v2-parallax={idx % 2 === 0 ? 'soft' : 'gentle'}
                    className="absolute inset-x-0 -top-[10%] -bottom-[10%] will-change-transform"
                  >
                    <ResponsivePhoto
                      photo={PHOTOS[space.photoKey]}
                      alt={space.photoAlt}
                      sizes="(max-width: 767px) 92vw, 350px"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                        space.photoObjectPosition ?? 'object-center'
                      }`}
                    />
                  </div>
                </div>

                <figcaption className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                    {space.label}
                  </span>
                  <h3 className="font-serif-editorial mt-1.5 text-2xl leading-snug text-[var(--ink)]">
                    {space.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                    {space.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Patient Comfort & Everyday Convenience Strip */}
          <div
            data-v2-stagger
            className="mt-8 rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] px-6 py-6 sm:px-8 sm:py-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              {env.comfortStripTitle}
            </p>
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {env.comfortHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[var(--ink-body)]">
                  <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[var(--surface-white)] border border-[var(--hairline)] text-[var(--brand-text)]">
                    <Check size={12} aria-hidden="true" />
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Patient Voices / 4.8★ Google Reviews Spotlight */}
      <section
        id="reviews"
        data-v2-scene="reviews"
        className="hairline-t hairline-b bg-[var(--surface-lavender)] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8" data-v2-stagger>
          <div
            className="theme-surface rounded-3xl border px-6 py-9 sm:px-12 sm:py-12"
            style={{
              backgroundColor: 'var(--review-card-bg)',
              borderColor: 'var(--review-card-border)',
              boxShadow: 'var(--review-card-shadow)',
            }}
          >
            <div className="mb-7 flex flex-col items-center gap-3 text-center">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                <Sparkles size={13} className="text-[var(--blush)]" aria-hidden="true" />
                {t.testimonials.eyebrow}
              </p>
              <a
                href={CLINIC.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] px-4 py-1.5 text-xs font-semibold text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)]"
              >
                <span className="text-[var(--star-color)]" aria-hidden="true">
                  ★
                </span>
                <span>{t.testimonials.badge}</span>
                <ArrowUpRight size={13} className="arrow-diag" aria-hidden="true" />
              </a>
            </div>

            <PatientReviewCarouselV2 quotes={t.testimonials.quotes} lang={lang} />
          </div>
        </div>
      </section>
    </>
  );
}
