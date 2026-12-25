import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { ResponsivePhoto } from '../ResponsivePhoto';
import { PATIENT_JOURNEY_COPY } from '../../data/patientJourney';
import { PHOTOS } from '../../lib/clinic';
import { buildPath } from '../../lib/routing';
import { ensureGsapPlugins, scrollToPosition } from '../../lib/smoothScroll';
import type { BookingRequestOptions, Lang } from '../../types/site';

export function PatientJourneySceneV2({
  lang,
  onNavigate,
  onOpenBooking,
}: {
  lang: Lang;
  onNavigate: (href: string) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const copy = PATIENT_JOURNEY_COPY[lang];
  const isBm = lang === 'bm';
  const guideHref = buildPath('guide', lang);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinnedMode, setIsPinnedMode] = useState(false);

  const pinStageRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<{ start: number; end: number } | null>(null);
  const desktopTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stepCount = copy.steps.length;

  // Desktop-only controlled GSAP ScrollTrigger pinned narrative (disabled on tablet/mobile & reduced-motion)
  useEffect(() => {
    if (typeof window === 'undefined' || !pinStageRef.current) return;
    const gsap = ensureGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const el = pinStageRef.current;
      if (!el) return;

      setIsPinnedMode(true);

      const st = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 76px',
          end: () => `+=${Math.round(window.innerHeight * 2.1)}`,
          pin: true,
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollTriggerRef.current = { start: self.start, end: self.end };
            const nextIdx = Math.min(stepCount - 1, Math.floor(self.progress * stepCount));
            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
          },
          onRefresh: (self) => {
            scrollTriggerRef.current = { start: self.start, end: self.end };
          },
        },
      });

      return () => {
        st.scrollTrigger?.kill();
        st.kill();
        scrollTriggerRef.current = null;
        setIsPinnedMode(false);
      };
    });

    return () => {
      mm.revert();
    };
  }, [stepCount, lang]);

  const activeStep = copy.steps[activeIndex] ?? copy.steps[0];
  const progressFraction = activeIndex / Math.max(1, stepCount - 1);

  const jumpToStep = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(stepCount - 1, targetIdx));
    setActiveIndex(clamped);

    // If desktop pinned ScrollTrigger is active, sync scroll position cleanly to that step's band
    if (isPinnedMode && scrollTriggerRef.current) {
      const { start, end } = scrollTriggerRef.current;
      const span = Math.max(1, end - start);
      const targetProgress = (clamped + 0.15) / stepCount;
      const targetScroll = start + span * Math.min(0.98, Math.max(0, targetProgress));
      scrollToPosition(targetScroll);
    }
  };

  const goPrev = () => jumpToStep((activeIndex - 1 + stepCount) % stepCount);
  const goNext = () => jumpToStep((activeIndex + 1) % stepCount);

  const onDesktopKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % stepCount;
      jumpToStep(next);
      desktopTabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + stepCount) % stepCount;
      jumpToStep(prev);
      desktopTabRefs.current[prev]?.focus();
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="patient-journey"
      data-v2-scene="journey"
      aria-labelledby="patient-journey-v2-heading"
      className="bg-[var(--canvas)]"
    >
      {/* ====================================================================
          DESKTOP EXPERIENCE (lg+): Full-Viewport Editorial Pinned Stage
          (Automatically unpinned & interactive under prefers-reduced-motion)
         ==================================================================== */}
      <div
        ref={pinStageRef}
        className="hidden lg:flex relative overflow-hidden bg-[var(--canvas)] min-h-[620px] h-[calc(100svh-76px)] max-h-[860px] items-center"
      >
        {/* Seamless Full-Bleed Right Photography Layer (All 5 step photos crossfade smoothly) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {copy.steps.map((step, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <div
                key={step.id}
                className={`absolute inset-y-0 right-0 w-[62%] transition-all duration-700 ease-out ${
                  isCurrent ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.03] z-0'
                }`}
              >
                <ResponsivePhoto
                  photo={PHOTOS[step.photoKey]}
                  alt=""
                  sizes="62vw"
                  className={`h-full w-full object-cover ${step.photoObjectPosition ?? 'object-center'}`}
                />
              </div>
            );
          })}

          {/* Editorial left-to-right seamless veil into canvas */}
          <div className="v2-journey-veil absolute inset-0 z-20" />
        </div>

        {/* Left Editorial Storytelling Content */}
        <div className="relative z-30 mx-auto w-full max-w-6xl px-8 py-12">
          <div className="max-w-[560px]">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              <span>05 · {copy.eyebrow}</span>
            </p>

            <h2
              id="patient-journey-v2-heading"
              className="font-serif-editorial mt-3 text-[clamp(2.35rem,4vw,3.65rem)] leading-[1.04] text-[var(--ink)] text-balance"
            >
              {copy.heading}
            </h2>

            <div aria-hidden="true" className="mt-4 h-[2px] w-14 rounded-full bg-[var(--blush)]" />

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
              {copy.subcopy}
            </p>

            {/* Horizontal Numbered Stepper Rail (1 — 2 — 3 — 4 — 5) */}
            <div className="relative mt-8" role="tablist" aria-label={copy.heading}>
              <div
                aria-hidden="true"
                className="absolute left-[10%] right-[10%] top-[19px] h-[2px] bg-[var(--hairline-strong)]"
              />
              <div
                aria-hidden="true"
                className="journey-progress-rail absolute left-[10%] right-[10%] top-[19px] h-[2px] bg-[var(--indigo)]"
                style={{ transform: `scaleX(${progressFraction})` }}
              />

              <div className="relative grid grid-cols-5 gap-2">
                {copy.steps.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  const isPast = idx < activeIndex;
                  return (
                    <button
                      key={step.id}
                      ref={(el) => {
                        desktopTabRefs.current[idx] = el;
                      }}
                      id={`v2-journey-tab-${step.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="v2-journey-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => jumpToStep(idx)}
                      onKeyDown={(e) => onDesktopKeyDown(e, idx)}
                      className="group flex flex-col items-center text-center focus-visible:outline-none cursor-pointer"
                    >
                      <span
                        className={`relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold transition-all duration-200 group-focus-visible:ring-2 group-focus-visible:ring-[var(--brand-text)] group-focus-visible:ring-offset-2 ${
                          isActive
                            ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)] scale-105 shadow-[var(--cta-shadow)]'
                            : isPast
                            ? 'border-[var(--indigo)] bg-[var(--surface-lavender)] text-[var(--brand-text)]'
                            : 'border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--muted)] group-hover:border-[var(--brand-text)] group-hover:text-[var(--brand-text)]'
                        }`}
                      >
                        {isPast ? <Check size={14} aria-hidden="true" /> : idx + 1}
                      </span>
                      <span
                        className={`mt-2.5 text-[11px] leading-tight font-semibold transition-colors ${
                          isActive ? 'text-[var(--ink)]' : 'text-[var(--muted)] group-hover:text-[var(--brand-text)]'
                        }`}
                      >
                        {step.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Step Narrative Card */}
            <div
              id="v2-journey-panel"
              role="tabpanel"
              aria-labelledby={`v2-journey-tab-${activeStep.id}`}
              aria-live="polite"
              className="mt-7 min-h-[190px] rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-6 shadow-xs"
            >
              <div key={`${lang}-v2-step-${activeStep.id}`} className="gentle-swap">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                  <span>
                    {isBm ? 'Langkah' : 'Step'} {activeStep.num}
                  </span>
                  <span className="text-[var(--muted)]">{activeStep.num} / 05</span>
                </div>

                <h3 className="font-serif-editorial mt-2 text-3xl leading-snug text-[var(--ink)]">
                  {activeStep.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-body)]">
                  {activeStep.description}
                </p>

                <p className="mt-3.5 pl-3.5 border-l-2 border-[var(--blush)] text-xs leading-relaxed text-[var(--muted)]">
                  {activeStep.comfortNote}
                </p>
              </div>
            </div>

            {/* Controls & Conversion Actions */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      service: activeStep.ctaServiceId ?? 'checkup',
                      contextNote: activeStep.ctaContextNote,
                    })
                  }
                  className="btn-indigo !min-h-[44px] !px-5 !text-sm"
                >
                  <span>{activeStep.ctaLabel ?? (isBm ? 'Tempah Temujanji' : 'Book Appointment')}</span>
                  <ArrowUpRight size={16} className="arrow-diag" />
                </button>

                <a
                  href={guideHref}
                  onClick={(e) => handleLinkClick(e, guideHref)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-text)] hover:underline"
                >
                  <span>{isBm ? 'Panduan penuh' : 'Full patient guide'}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-2 flex-none">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={copy.prevLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] active:scale-95 cursor-pointer"
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={copy.nextLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] active:scale-95 cursor-pointer"
                >
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Floating Photo Caption on Desktop Top-Right (Clear of Bottom-Right WhatsApp Pill) */}
          <div className="pointer-events-none absolute top-6 right-8 rounded-full border border-[var(--hairline)] bg-[var(--surface-white)] px-4 py-1.5 text-xs font-semibold text-[var(--ink)] shadow-xs">
            {activeStep.photoCaption}
          </div>
        </div>
      </div>

      {/* ====================================================================
          MOBILE & TABLET EXPERIENCE (< lg): Natural Vertical Scrolling Timeline
          (Zero pinning — all steps accessible without animation)
         ==================================================================== */}
      <div className="lg:hidden mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-20">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
          <span>05 · {copy.eyebrow}</span>
        </p>

        <h2 className="font-serif-editorial mt-3 text-[clamp(2.15rem,7vw,3rem)] leading-[1.06] text-[var(--ink)] text-balance">
          {copy.heading}
        </h2>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
          {copy.subcopy}
        </p>

        <ol className="relative mt-8 space-y-5">
          {copy.steps.map((step, idx) => {
            const isLast = idx === stepCount - 1;
            return (
              <li key={step.id} className="relative pl-12">
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[19px] top-10 bottom-[-20px] w-[2px] bg-[var(--hairline-strong)]"
                  />
                )}

                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--indigo)] bg-[var(--surface-white)] text-xs font-bold text-[var(--brand-text)]"
                >
                  {step.num}
                </span>

                <article className="theme-surface overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)]">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--surface-lavender)]">
                    <ResponsivePhoto
                      photo={PHOTOS[step.photoKey]}
                      alt={step.photoAlt}
                      sizes="(max-width: 767px) 84vw, 600px"
                      className={`h-full w-full object-cover ${step.photoObjectPosition ?? 'object-center'}`}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif-editorial text-2xl leading-snug text-[var(--ink)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-body)]">
                      {step.description}
                    </p>
                    <p className="mt-3 pl-3 border-l-2 border-[var(--blush)] text-xs leading-relaxed text-[var(--muted)]">
                      {step.comfortNote}
                    </p>
                    {step.ctaLabel && step.ctaServiceId && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenBooking({
                            service: step.ctaServiceId,
                            contextNote: step.ctaContextNote,
                          })
                        }
                        className="btn-indigo mt-4 w-full sm:w-auto !min-h-[44px] !text-sm"
                      >
                        <span>{step.ctaLabel}</span>
                        <ArrowUpRight size={16} className="arrow-diag" />
                      </button>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="mt-7">
          <a
            href={guideHref}
            onClick={(e) => handleLinkClick(e, guideHref)}
            className="btn-outline w-full sm:w-auto !text-sm"
          >
            <span>{isBm ? 'Baca Panduan Pesakit & Soalan Lazim' : 'Read Full Patient Guide & FAQ'}</span>
            <ArrowRight size={15} className="arrow-right" />
          </a>
        </div>
      </div>

      {/* Screen-reader / No-JS complete step index so all 5 steps are always indexable & readable */}
      <div className="sr-only">
        <ol>
          {copy.steps.map((step) => (
            <li key={`sr-${step.id}`}>
              {step.num} {step.title}: {step.description} {step.comfortNote}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
