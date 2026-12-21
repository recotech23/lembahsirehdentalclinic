import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  MapPin,
  Phone,
  Plus,
  Sparkles,
} from 'lucide-react';
import { BookingCtaBanner } from '../components/BookingCtaBanner';
import { ExploreYourSmileSection } from '../components/ExploreYourSmileSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { FindYourCareSection } from '../components/FindYourCareSection';
import { MeetDentistSection } from '../components/MeetDentistSection';
import { PatientJourneySection } from '../components/PatientJourneySection';
import { ResponsivePhoto } from '../components/ResponsivePhoto';
import { COPY } from '../data/homeCopy';
import { CLINIC, PHOTOS } from '../lib/clinic';
import { buildPath } from '../lib/routing';
import type { BookingRequestOptions, CareTab, DayInfo, Lang, ServiceId } from '../types/site';

let hasPlayedHeroEntrance = false;

function PatientReviewCarousel({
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
        className="min-h-[140px] sm:min-h-[155px] flex items-center justify-center"
      >
        <blockquote
          key={`${lang}-${index}`}
          className="quote-crossfade font-serif-editorial text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.12] text-[var(--ink)] text-balance"
        >
          <span className="text-[var(--brand-text)]" aria-hidden="true">“</span>
          {current.text}
          <span className="text-[var(--brand-text)]" aria-hidden="true">”</span>
        </blockquote>
      </div>

      <div className="mt-5 flex justify-center">
        <p
          key={`${lang}-detail-${index}`}
          className="quote-crossfade inline-flex items-center rounded-full border border-[var(--hairline)] bg-[var(--surface-lavender)] px-4 py-1.5 text-xs sm:text-sm font-medium text-[var(--muted)]"
        >
          {current.detail}
        </p>
      </div>

      <div className="mt-7 flex items-center justify-center gap-3">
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

export function HomePage({
  lang,
  dayInfo,
  focusedServiceId,
  onNavigate,
  onOpenBooking,
}: {
  lang: Lang;
  dayInfo: DayInfo;
  focusedServiceId?: ServiceId | null;
  onNavigate: (href: string) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const t = COPY[lang];
  const [openServiceId, setOpenServiceId] = useState<ServiceId | null>(focusedServiceId ?? null);
  const [careTab, setCareTab] = useState<CareTab>('single');
  const [heroAnimate] = useState(() => !hasPlayedHeroEntrance);
  const careTabListRef = useRef<HTMLDivElement>(null);
  const singleTabRef = useRef<HTMLButtonElement>(null);
  const plansTabRef = useRef<HTMLButtonElement>(null);
  const [tabIndicator, setTabIndicator] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    hasPlayedHeroEntrance = true;
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = careTab === 'single' ? singleTabRef.current : plansTabRef.current;
      if (!activeEl) return;
      setTabIndicator({ left: activeEl.offsetLeft, width: activeEl.offsetWidth });
    };
    updateIndicator();
    if (typeof ResizeObserver !== 'undefined' && careTabListRef.current) {
      const ro = new ResizeObserver(updateIndicator);
      ro.observe(careTabListRef.current);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [careTab, lang]);

  useEffect(() => {
    if (focusedServiceId) {
      setOpenServiceId(focusedServiceId);
    }
  }, [focusedServiceId]);

  const bracesDetailHref = buildPath('braces', lang);

  const liveStatusText = dayInfo.isOpen
    ? t.hero.openNow
    : dayInfo.day === 2
    ? t.hero.closedTue
    : t.hero.closedNow;

  const activeCareCards = careTab === 'single' ? t.care.singleCards : t.care.planCards;

  const onCareTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setCareTab((prev) => (prev === 'single' ? 'plans' : 'single'));
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      {/* ====================================================================
          2. Booking-First Editorial Hero
         ==================================================================== */}
      <section
        id="hero"
        className={`mx-auto max-w-6xl px-5 sm:px-8 pt-8 pb-14 sm:pt-10 sm:pb-20${heroAnimate ? ' hero-enter' : ''}`}
      >
        <div className="mx-auto max-w-4xl text-center">
          <div className="hero-stagger flex flex-wrap items-center justify-center gap-2" style={{ ['--i' as string]: 0 }}>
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

            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-lavender)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-text)]">
              <span
                className={`h-2 w-2 rounded-full ${dayInfo.isOpen ? 'bg-[var(--indigo)]' : 'bg-[var(--blush)]'}`}
                aria-hidden="true"
              />
              {liveStatusText}
            </span>
          </div>

          <h1 className="font-serif-editorial mt-5 text-[clamp(2.75rem,6vw,4.95rem)] leading-[1.02] text-[var(--ink)] text-balance">
            <span className="hero-line" style={{ ['--i' as string]: 1 }}>
              {t.hero.headlineLine1}
            </span>{' '}
            <em className="hero-line italic text-[var(--hero-italic)]" style={{ ['--i' as string]: 2 }}>
              {t.hero.headlineItalic}
            </em>{' '}
            <span className="hero-line" style={{ ['--i' as string]: 3 }}>
              {t.hero.headlineLine2}
            </span>
          </h1>

          <p
            className="hero-stagger mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--muted)]"
            style={{ ['--i' as string]: 4 }}
          >
            {t.hero.subcopy}
          </p>

          <div
            className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-3.5"
            style={{ ['--i' as string]: 5 }}
          >
            <button type="button" onClick={() => onOpenBooking({ service: 'scaling' })} className="btn-indigo">
              <span>{t.hero.primaryCta}</span>
              <ArrowUpRight size={17} className="arrow-diag" />
            </button>
            <a href="#treatments" className="btn-outline">
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Editorial Photography Showcase */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-12 md:grid-rows-[minmax(0,1fr)] gap-5 items-stretch md:h-[520px]">
          <div
            className="photo-zoom hero-photo-reveal md:col-span-8 relative min-h-0 overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[16/10] md:aspect-auto md:h-full"
            style={{ ['--i' as string]: 2 }}
          >
            <div className="h-full w-full md:absolute md:inset-0">
              <ResponsivePhoto
                photo={PHOTOS.heroChair}
                alt="Sunlit modern dental treatment room inside Lembah Sireh Dental Clinic Kota Bharu"
                sizes="(max-width: 767px) 92vw, (max-width: 1152px) 62vw, 720px"
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-full bg-[var(--header-bg)] px-4 py-2 text-xs font-semibold text-[var(--ink)] backdrop-blur-md border border-[var(--hairline)]">
              {t.hero.photoCaption}
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-5 min-h-0 md:h-full">
            <div
              className="photo-zoom hero-photo-reveal relative flex-1 min-h-0 overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[4/3] md:aspect-auto"
              style={{ ['--i' as string]: 3 }}
            >
              <div className="h-full w-full md:absolute md:inset-0">
                <ResponsivePhoto
                  photo={PHOTOS.heroLounge}
                  alt="Lembah Sireh Dental Clinic reception lounge with illuminated wall logo"
                  sizes="(max-width: 767px) 92vw, 350px"
                  className="h-full w-full object-cover object-[center_32%] md:object-center"
                />
              </div>
            </div>

            <div
              className="theme-surface hero-stagger flex-none rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-6"
              style={{ ['--i' as string]: 4 }}
            >
              <div className="flex items-center gap-1.5 text-[var(--brand-text)]">
                <span className="text-sm tracking-widest text-[var(--star-color)]" aria-label="5 stars">
                  ★★★★★
                </span>
                <span className="text-xs font-semibold text-[var(--muted)]">{t.hero.sideCardMeta}</span>
              </div>
              <p className="font-serif-editorial mt-2.5 text-2xl leading-snug text-[var(--ink)]">
                {t.hero.sideCardQuote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. Subtle Infinite Marquee Strip
         ==================================================================== */}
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

      {/* ====================================================================
          3b. Phase A — Find Your Dental Care ("Let's Start With Your Smile.")
         ==================================================================== */}
      <FindYourCareSection
        lang={lang}
        onNavigate={onNavigate}
        onOpenBooking={onOpenBooking}
        onExploreTreatment={(serviceId) => {
          setOpenServiceId(serviceId);
          const target = document.getElementById('treatments');
          if (target) {
            const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
          }
        }}
      />

      {/* ====================================================================
          4. Expanding Service Rows (Signature Interaction)
         ==================================================================== */}
      <section id="treatments" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <div className="max-w-2xl" data-reveal>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
            {t.services.eyebrow}
          </p>
          <h2 className="font-serif-editorial mt-3 text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.06] text-[var(--ink)] text-balance">
            {t.services.heading}
          </h2>
          <p className="mt-4 text-base text-[var(--muted)]">{t.services.lead}</p>
        </div>

        <div className="mt-12 hairline-t" data-reveal>
          {t.services.items.map((service) => {
            const isOpen = openServiceId === service.id;
            const isBraces = service.id === 'braces';
            const triggerId = `service-trigger-${service.id}`;
            const panelId = `service-panel-${service.id}`;
            return (
              <article
                key={service.id}
                data-open={isOpen}
                className="service-row hairline-b transition-colors hover:bg-[var(--surface-row-hover)]"
              >
                <div className="flex items-center justify-between gap-3 py-6 sm:py-8">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenServiceId(isOpen ? null : service.id)}
                    className="flex flex-1 items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-7">
                      <span className="text-xs font-bold tracking-[0.16em] text-[var(--brand-text)]">{service.num}</span>
                      <div>
                        <h3 className="font-serif-editorial text-[clamp(1.75rem,3vw,2.65rem)] leading-tight text-[var(--ink)]">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-sm text-[var(--muted)]">{service.short}</p>
                      </div>
                    </div>

                    <span className="hidden md:inline-flex flex-none items-center rounded-full bg-[var(--surface-lavender)] px-3.5 py-1 text-xs font-semibold text-[var(--brand-text)]">
                      {service.tag}
                    </span>
                  </button>

                  <div className="flex items-center gap-2.5 flex-none">
                    {isBraces && (
                      <a
                        href={bracesDetailHref}
                        onClick={(e) => handleLinkClick(e, bracesDetailHref)}
                        className="group hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-text)] transition hover:border-[var(--brand-text)] hover:bg-[var(--surface-lavender)]"
                      >
                        <span>{t.services.bracesGuideCta}</span>
                        <ArrowRight size={13} className="arrow-right" />
                      </a>
                    )}
                    <button
                      type="button"
                      aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${service.title}`}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenServiceId(isOpen ? null : service.id)}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 cursor-pointer ${
                        isOpen
                          ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                          : 'border-[var(--hairline-subtle)] bg-[var(--surface-white)] text-[var(--brand-text)]'
                      }`}
                    >
                      <Plus size={18} className="service-plus-icon" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {isBraces && (
                  <div className="pb-5 -mt-2 sm:hidden">
                    <a
                      href={bracesDetailHref}
                      onClick={(e) => handleLinkClick(e, bracesDetailHref)}
                      className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-text)] transition hover:border-[var(--brand-text)] hover:bg-[var(--surface-lavender)]"
                    >
                      <span>{t.services.bracesGuideCta}</span>
                      <ArrowRight size={13} className="arrow-right" />
                    </a>
                  </div>
                )}

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className="service-accordion"
                >
                  <div className="service-accordion-inner">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 pb-8 pt-1 sm:pl-12">
                      <div className="md:col-span-7 flex flex-col justify-between gap-5">
                        <div>
                          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-body)]">
                            {service.description}
                          </p>
                          <div className="mt-5">
                            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                              {t.services.expectLabel}
                            </div>
                            <ul className="mt-2.5 space-y-2">
                              {service.expects.map((point) => (
                                <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                                  <Check size={16} className="mt-0.5 flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onOpenBooking({ service: service.id })}
                            className="btn-indigo !min-h-[44px] !px-5 !text-xs sm:!text-sm"
                          >
                            <span>{t.services.selectCta}</span>
                            <ArrowUpRight size={16} className="arrow-diag" />
                          </button>

                          {isBraces && (
                            <a
                              href={bracesDetailHref}
                              onClick={(e) => handleLinkClick(e, bracesDetailHref)}
                              className="btn-outline !min-h-[44px] !px-5 !text-xs sm:!text-sm"
                            >
                              <span>{t.services.bracesGuideCta}</span>
                              <ArrowRight size={15} className="arrow-right" />
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="md:col-span-5">
                        <div className="photo-zoom overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[4/3]">
                          <ResponsivePhoto
                            photo={PHOTOS[service.photoKey]}
                            alt={service.imageAlt}
                            sizes="(max-width: 767px) 92vw, 420px"
                            className={`h-full w-full object-cover ${
                              service.id === 'braces' ? 'object-[center_22%]' : 'object-center'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          4b. Phase B — Interactive Dental Explorer ("Explore Your Smile.")
         ==================================================================== */}
      <ExploreYourSmileSection
        lang={lang}
        onNavigate={onNavigate}
        onOpenBooking={onOpenBooking}
        onExploreTreatment={(serviceId) => {
          setOpenServiceId(serviceId);
          const target = document.getElementById('treatments');
          if (target) {
            const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
          }
        }}
      />

      {/* ====================================================================
          5. Typewriter Testimonials Spotlight (Calm Boutique Card Stage)
         ==================================================================== */}
      <section
        id="reviews"
        className="hairline-t hairline-b bg-[var(--surface-lavender)] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8" data-reveal>
          <div
            className="theme-surface rounded-3xl border px-6 py-10 sm:px-12 sm:py-14"
            style={{
              backgroundColor: 'var(--review-card-bg)',
              borderColor: 'var(--review-card-border)',
              boxShadow: 'var(--review-card-shadow)',
            }}
          >
            <div className="mb-8 flex flex-col items-center gap-3.5 text-center">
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

            <PatientReviewCarousel
              quotes={t.testimonials.quotes}
              lang={lang}
            />
          </div>
        </div>
      </section>

      {/* ====================================================================
          5b. Phase C — Interactive Patient Journey ("Feel Comfortable at Every Step.")
         ==================================================================== */}
      <PatientJourneySection lang={lang} onOpenBooking={onOpenBooking} />

      {/* ====================================================================
          5c. Phase E — Compact Meet Your Dentist Section
         ==================================================================== */}
      <MeetDentistSection lang={lang} onNavigate={onNavigate} />

      {/* ====================================================================
          6. Interactive Care & Payment Toggle (Single Visit vs. Ongoing Plans)
         ==================================================================== */}
      <section id="approach" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8" data-reveal>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {t.care.eyebrow}
            </p>
            <h2 className="font-serif-editorial mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.06] text-[var(--ink)] text-balance">
              {t.care.heading}
            </h2>
            <p className="mt-4 text-base text-[var(--muted)]">{t.care.lead}</p>
          </div>

          {/* Segmented Pill Toggle with Sliding Active Indicator */}
          <div
            ref={careTabListRef}
            className="relative inline-flex self-start rounded-full border border-[var(--hairline-subtle)] bg-[var(--surface-lavender)] p-1"
            role="tablist"
            aria-label="Care options toggle"
            onKeyDown={onCareTabKeyDown}
          >
            {tabIndicator && (
              <span
                aria-hidden="true"
                className="care-tab-indicator"
                style={{
                  width: `${tabIndicator.width}px`,
                  transform: `translate3d(${tabIndicator.left}px, 0, 0)`,
                }}
              />
            )}
            <button
              ref={singleTabRef}
              id="care-tab-single"
              type="button"
              role="tab"
              aria-selected={careTab === 'single'}
              aria-controls="care-tabpanel"
              onClick={() => setCareTab('single')}
              className={`relative z-10 min-h-[42px] rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                careTab === 'single'
                  ? `${!tabIndicator ? 'bg-[var(--indigo)] ' : ''}text-[var(--indigo-fg)]`
                  : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
              }`}
            >
              {t.care.tabs.single}
            </button>
            <button
              ref={plansTabRef}
              id="care-tab-plans"
              type="button"
              role="tab"
              aria-selected={careTab === 'plans'}
              aria-controls="care-tabpanel"
              onClick={() => setCareTab('plans')}
              className={`relative z-10 min-h-[42px] rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                careTab === 'plans'
                  ? `${!tabIndicator ? 'bg-[var(--indigo)] ' : ''}text-[var(--indigo-fg)]`
                  : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
              }`}
            >
              {t.care.tabs.plans}
            </button>
          </div>
        </div>

        <div
          key={`${lang}-${careTab}`}
          id="care-tabpanel"
          role="tabpanel"
          aria-labelledby={careTab === 'single' ? 'care-tab-single' : 'care-tab-plans'}
          className="panel-crossfade mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {activeCareCards.map((card) => (
            <div
              key={card.title}
              className="theme-surface flex flex-col justify-between rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-text)] hover:shadow-lg hover:shadow-black/10"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-lavender)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                  {card.note}
                </span>
                <h3 className="font-serif-editorial mt-4 text-3xl leading-tight text-[var(--ink)]">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{card.desc}</p>
              </div>

              <div className="mt-7 pt-3 hairline-t flex flex-wrap items-center justify-between gap-2">
                {card.serviceId === 'braces' ? (
                  <>
                    <a
                      href={bracesDetailHref}
                      onClick={(e) => handleLinkClick(e, bracesDetailHref)}
                      className="group inline-flex min-h-[44px] items-center gap-2 py-2 text-sm font-semibold text-[var(--brand-text)] transition duration-200"
                    >
                      <span>{t.care.exploreBraces}</span>
                      <ArrowRight size={15} className="arrow-right" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenBooking({ service: 'braces' })}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] px-3 py-1 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] cursor-pointer"
                    >
                      <span>{t.care.bookThis}</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenBooking({ service: card.serviceId })}
                    className="group inline-flex min-h-[44px] items-center gap-2 py-2 text-sm font-semibold text-[var(--brand-text)] transition duration-200 cursor-pointer"
                  >
                    <span>{t.care.bookThis}</span>
                    <ArrowRight size={15} className="arrow-right" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Transparent Amenities Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender-soft)] px-6 py-4 text-xs sm:text-sm font-medium text-[var(--ink)]">
          <span className="inline-flex items-center md:justify-center gap-2">
            <MapPin size={17} className="flex-none text-[var(--brand-text)]" aria-hidden="true" />
            <span>{t.care.perks[0]}</span>
          </span>
          <span className="inline-flex items-center md:justify-center gap-2">
            <CreditCard size={17} className="flex-none text-[var(--brand-text)]" aria-hidden="true" />
            <span>{t.care.perks[1]}</span>
          </span>
          <span className="inline-flex items-center md:justify-center gap-2">
            <Calendar size={17} className="flex-none text-[var(--brand-text)]" aria-hidden="true" />
            <span>{t.care.perks[2]}</span>
          </span>
        </div>
      </section>

      {/* ====================================================================
          6b. Kota Bharu Local Patient FAQ (Matches FAQPage JSON-LD)
         ==================================================================== */}
      <section id="faq" className="hairline-t hairline-b bg-[var(--surface-lavender)] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="max-w-2xl" data-reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {t.faq.eyebrow}
            </p>
            <h2 className="font-serif-editorial mt-3 text-[clamp(2.2rem,4.3vw,3.4rem)] leading-[1.06] text-[var(--ink)] text-balance">
              {t.faq.heading}
            </h2>
            <p className="mt-4 text-base text-[var(--muted)]">{t.faq.lead}</p>
          </div>

          <div className="mt-10" data-reveal>
            <FaqAccordion items={t.faq.items} idPrefix="faq" defaultOpenId="weekend-hours" />
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. Location, Social & Final CTA
         ==================================================================== */}
      <section id="visit" className="bg-[var(--visit-band-bg)] pt-20 pb-14 sm:pt-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start" data-reveal>
            {/* Left: Clinic Brand, Map Facade, Address, Social */}
            <div className="lg:col-span-6 space-y-6">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                {t.visit.eyebrow}
              </p>
              <h2 className="font-serif-editorial text-[clamp(2.2rem,4.2vw,3.35rem)] leading-[1.06] text-[var(--ink)] text-balance">
                {t.visit.heading}
              </h2>

              <div className="theme-surface overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--visit-card-bg)] isolate">
                <div className="relative h-[240px] sm:h-[260px] w-full bg-[var(--surface-lavender)]">
                  <iframe
                    title="Google Map — Lembah Sireh Dental Clinic Kota Bharu (Opposite Lotus's Lembah Sireh)"
                    src={CLINIC.mapEmbedSrc}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                  <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#4A3D83]/92 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm">
                    <MapPin size={12} className="text-[var(--blush)]" aria-hidden="true" />
                    {t.visit.mapBadge}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="mt-1 flex-none text-[var(--brand-text)]" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                        {t.visit.addressLabel}
                      </div>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink)]">{CLINIC.address}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={CLINIC.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline !min-h-[44px] !px-4 !text-xs"
                    >
                      <span>{t.visit.directions}</span>
                      <ArrowUpRight size={14} className="arrow-diag" />
                    </a>
                    <a
                      href={CLINIC.phoneHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--surface-lavender)] px-4 py-2.5 text-xs font-semibold text-[var(--brand-text)] transition hover:bg-[var(--indigo)] hover:text-[var(--indigo-fg)]"
                    >
                      <Phone size={14} />
                      <span>{CLINIC.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Life Handles */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                  {t.visit.socialTitle}
                </div>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {[
                    { label: 'Instagram', href: CLINIC.instagram },
                    { label: 'TikTok', href: CLINIC.tiktok },
                    { label: 'Facebook', href: CLINIC.facebook },
                    { label: 'Google Maps', href: CLINIC.maps },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)]"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight size={13} className="arrow-diag" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Operating Hours Card + First Visit Quick Guide */}
            <div className="lg:col-span-6 space-y-6">
              <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--visit-card-bg)] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Clock size={18} className="text-[var(--brand-text)]" aria-hidden="true" />
                    <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--ink)]">
                      {t.visit.hoursLabel}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[var(--surface-lavender)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]">
                    GMT+8
                  </span>
                </div>

                <div className="mt-5 divide-y divide-[var(--hairline)] text-sm">
                  {t.visit.days.map((row) => {
                    const isToday = dayInfo.hydrated && row.idx === dayInfo.day;
                    return (
                      <div
                        key={row.name}
                        className={`flex items-center justify-between py-3 px-3 rounded-xl ${
                          isToday ? 'bg-[var(--surface-lavender)] font-semibold' : ''
                        }`}
                      >
                        <span className="flex items-center gap-2 text-[var(--ink)]">
                          {isToday && <span className="h-1.5 w-1.5 rounded-full bg-[var(--indigo)]" aria-hidden="true" />}
                          {row.name}
                        </span>
                        <span
                          className={
                            row.closed
                              ? 'rounded-full bg-[var(--blush-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-closed-text)]'
                              : 'font-medium text-[var(--brand-text)]'
                          }
                        >
                          {row.time}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--visit-card-bg)] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                  {t.visit.firstVisitLabel}
                </p>
                <ul className="mt-4 space-y-3">
                  {t.visit.firstVisitPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--muted)]">
                      <Check size={16} className="mt-0.5 flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Final Large Serif CTA Block */}
          <BookingCtaBanner
            eyebrow={t.visit.ctaEyebrow}
            title={t.visit.ctaTitle}
            supportingCopy={t.visit.ctaSub}
            primaryLabel={t.visit.ctaBtn}
            onPrimaryClick={() => onOpenBooking({ service: 'scaling' })}
            callLabel={t.visit.callBtn}
            className="mt-16"
          />
        </div>
      </section>
    </>
  );
}
