import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { FindYourCareSection } from '../components/FindYourCareSection';
import { MeetDentistSection } from '../components/MeetDentistSection';
import { ResponsivePhoto } from '../components/ResponsivePhoto';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { COPY } from '../data/homeCopy';
import { trackConversionEvent } from '../lib/analytics';
import { buildGeneralWhatsAppEnquiryUrl, CLINIC, PHOTOS } from '../lib/clinic';
import { buildPath } from '../lib/routing';
import type { BookingRequestOptions, DayInfo, Lang, ServiceId } from '../types/site';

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
        className="min-h-[130px] sm:min-h-[150px] flex items-center justify-center"
      >
        <blockquote
          key={`${lang}-${index}`}
          className="quote-crossfade font-serif-editorial text-[clamp(1.85rem,4vw,3.15rem)] leading-[1.12] text-[var(--ink)] text-balance"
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

export function HomePage({
  lang,
  dayInfo,
  onNavigate,
  onNavigateToService,
  onOpenBooking,
}: {
  lang: Lang;
  dayInfo: DayInfo;
  onNavigate: (href: string) => void;
  onNavigateToService: (serviceId: ServiceId) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const t = COPY[lang];
  const isBm = lang === 'bm';
  const [heroAnimate] = useState(() => !hasPlayedHeroEntrance);

  useEffect(() => {
    hasPlayedHeroEntrance = true;
  }, []);

  const treatmentsHref = buildPath('treatments', lang);
  const bracesDetailHref = buildPath('braces', lang);
  const contactHref = buildPath('contact', lang);
  const generalWhatsAppHref = buildGeneralWhatsAppEnquiryUrl(lang);
  const whatsAppCtaLabel = isBm ? 'Tanya di WhatsApp' : 'Chat on WhatsApp';

  const liveStatusText = dayInfo.isOpen
    ? t.hero.openNow
    : dayInfo.day === 2
    ? t.hero.closedTue
    : t.hero.closedNow;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      {/* ====================================================================
          Section 1 — Booking-First Editorial Hero
         ==================================================================== */}
      <section
        id="hero"
        className={`mx-auto max-w-6xl px-5 sm:px-8 pt-6 pb-10 sm:pt-10 sm:pb-16${heroAnimate ? ' hero-enter' : ''}`}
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
            className="hero-stagger mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-sm sm:max-w-none mx-auto"
            style={{ ['--i' as string]: 5 }}
          >
            <button type="button" onClick={() => onOpenBooking({ service: 'scaling' })} className="btn-indigo w-full sm:w-auto">
              <span>{t.hero.primaryCta}</span>
              <ArrowUpRight size={17} className="arrow-diag" />
            </button>
            <a
              href={generalWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent('whatsapp_enquiry_click', 'hero')}
              className="btn-outline w-full sm:w-auto"
            >
              <WhatsAppIcon size={17} className="text-[var(--brand-text)] flex-none" />
              <span>{whatsAppCtaLabel}</span>
            </a>
          </div>
        </div>

        {/* Editorial Photography Showcase */}
        <div className="mt-9 sm:mt-12 grid grid-cols-1 md:grid-cols-12 md:grid-rows-[minmax(0,1fr)] gap-5 items-stretch md:h-[520px]">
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

      {/* ====================================================================
          Section 2 — Patient Discovery ("Let's Start With Your Smile.")
         ==================================================================== */}
      <FindYourCareSection
        lang={lang}
        onNavigate={onNavigate}
        onOpenBooking={onOpenBooking}
        onExploreTreatment={onNavigateToService}
      />

      {/* ====================================================================
          Section 3 — Explore Treatments (Compact Overview → Dedicated /treatments)
         ==================================================================== */}
      <section id="treatments-overview" className="hairline-t mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5" data-reveal>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {t.services.eyebrow}
            </p>
            <h2 className="font-serif-editorial mt-2.5 text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.06] text-[var(--ink)] text-balance">
              {t.services.heading}
            </h2>
          </div>

          <a
            href={treatmentsHref}
            onClick={(e) => handleLinkClick(e, treatmentsHref)}
            className="btn-outline self-start md:self-auto flex-none !min-h-[44px] !px-5 !text-xs sm:!text-sm"
          >
            <span>{isBm ? 'Lihat Semua Rawatan & Peneroka Gigi' : 'Explore All Treatments & Dental Explorer'}</span>
            <ArrowRight size={15} className="arrow-right" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" data-reveal>
          {t.services.items.map((service) => {
            const isBraces = service.id === 'braces';
            const cardHref = isBraces ? bracesDetailHref : treatmentsHref;
            return (
              <a
                key={service.id}
                href={cardHref}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  if (isBraces) {
                    onNavigate(bracesDetailHref);
                  } else {
                    onNavigateToService(service.id);
                  }
                }}
                className="group theme-surface flex flex-col justify-between rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-5 sm:p-6 transition duration-200 hover:-translate-y-1 hover:border-[var(--brand-text)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-[0.14em] text-[var(--brand-text)]">
                      {service.num}
                    </span>
                    <span className="rounded-full bg-[var(--surface-lavender)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--brand-text)]">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="font-serif-editorial mt-3.5 text-2xl leading-snug text-[var(--ink)] group-hover:text-[var(--brand-text)] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                    {service.short}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-text)]">
                  <span>{isBraces ? t.services.bracesGuideCta : isBm ? 'Ketahui lanjut' : 'Learn more'}</span>
                  <ArrowRight size={13} className="arrow-right" />
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          Section 4 — Compact Meet Your Dentist (Phase E)
         ==================================================================== */}
      <MeetDentistSection lang={lang} onNavigate={onNavigate} />

      {/* ====================================================================
          Section 5 — Patient Reviews Spotlight
         ==================================================================== */}
      <section
        id="reviews"
        className="hairline-t hairline-b bg-[var(--surface-lavender)] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8" data-reveal>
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

            <PatientReviewCarousel quotes={t.testimonials.quotes} lang={lang} />
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section 6 — Compact Contact & Booking Summary (Links to /contact)
         ==================================================================== */}
      <section id="visit" className="bg-[var(--visit-band-bg)] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8" data-reveal>
          <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                  {t.visit.ctaEyebrow}
                </p>
                <h2 className="font-serif-editorial mt-2.5 text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] text-[var(--ink)] text-balance">
                  {t.visit.ctaTitle}
                </h2>
                <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                  {t.visit.ctaSub}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenBooking({ service: 'scaling' })}
                    className="btn-indigo"
                  >
                    <span>{t.visit.ctaBtn}</span>
                    <ArrowUpRight size={17} className="arrow-diag" />
                  </button>
                  <a
                    href={contactHref}
                    onClick={(e) => handleLinkClick(e, contactHref)}
                    className="btn-outline"
                  >
                    <span>{isBm ? 'Peta, Waktu & Hubungi' : 'Map, Hours & Directions'}</span>
                    <ArrowRight size={15} className="arrow-right" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="theme-surface rounded-2xl border border-[var(--hairline)] bg-[var(--surface-white)] p-5 sm:p-6 space-y-3.5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin size={17} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
                    <span className="text-[var(--ink-body)] leading-snug">{t.hero.photoCaption}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={17} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
                    <span className="text-[var(--ink-body)] leading-snug">
                      {isBm
                        ? 'Isnin & Rabu–Ahad, 9:30 PG – 6:00 PTG (Tutup Selasa)'
                        : 'Mon & Wed–Sun, 9:30 AM – 6:00 PM (Closed Tuesdays)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <Phone size={17} className="flex-none text-[var(--brand-text)]" aria-hidden="true" />
                    <a
                      href={CLINIC.phoneHref}
                      className="font-semibold text-[var(--brand-text)] hover:underline"
                    >
                      {CLINIC.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
