import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PATIENT_JOURNEY_COPY } from '../data/patientJourney';
import { PHOTOS } from '../lib/clinic';
import type { BookingRequestOptions, Lang } from '../types/site';
import { ResponsivePhoto } from './ResponsivePhoto';

export function PatientJourneySection({
  lang,
  onOpenBooking,
}: {
  lang: Lang;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const copy = PATIENT_JOURNEY_COPY[lang];
  const [activeIndex, setActiveIndex] = useState(0);
  const desktopTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStep = copy.steps[activeIndex] ?? copy.steps[0];
  const progressFraction = activeIndex / Math.max(1, copy.steps.length - 1);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + copy.steps.length) % copy.steps.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % copy.steps.length);

  const onDesktopKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % copy.steps.length;
      setActiveIndex(next);
      desktopTabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + copy.steps.length) % copy.steps.length;
      setActiveIndex(prev);
      desktopTabRefs.current[prev]?.focus();
    }
  };

  return (
    <section
      id="patient-journey"
      aria-labelledby="patient-journey-heading"
      className="hairline-t bg-[var(--canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <h2
              id="patient-journey-heading"
              className="font-serif-editorial mt-3 text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.06] text-[var(--ink)] text-balance"
            >
              {copy.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[var(--muted)]">{copy.subcopy}</p>
          </div>
        </div>

        {/* ================================================================
            DESKTOP EXPERIENCE: Horizontal Interactive Timeline + Editorial Photo Stage
           ================================================================ */}
        <div className="hidden lg:block mt-12" data-reveal>
          {/* Horizontal Timeline Rail */}
          <div className="relative" role="tablist" aria-label={copy.heading}>
            {/* Base connecting line */}
            <div
              aria-hidden="true"
              className="absolute left-[10%] right-[10%] top-[21px] h-[2px] bg-[var(--hairline-strong)]"
            />
            {/* Animated progress line */}
            <div
              aria-hidden="true"
              className="journey-progress-rail absolute left-[10%] right-[10%] top-[21px] h-[2px] bg-[var(--indigo)]"
              style={{ transform: `scaleX(${progressFraction})` }}
            />

            <div className="relative grid grid-cols-5 gap-4">
              {copy.steps.map((step, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                return (
                  <button
                    key={step.id}
                    ref={(el) => {
                      desktopTabRefs.current[idx] = el;
                    }}
                    id={`journey-desktop-tab-${step.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="journey-desktop-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => onDesktopKeyDown(e, idx)}
                    className="group flex flex-col items-center text-center focus-visible:outline-none cursor-pointer"
                  >
                    <span
                      className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border text-xs font-bold tracking-wider transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-out group-focus-visible:ring-2 group-focus-visible:ring-[var(--brand-text)] group-focus-visible:ring-offset-2 ${
                        isActive
                          ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)] scale-105 shadow-[var(--cta-shadow)]'
                          : isPast
                          ? 'border-[var(--indigo)] bg-[var(--surface-lavender)] text-[var(--brand-text)]'
                          : 'border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--muted)] group-hover:border-[var(--brand-text)] group-hover:text-[var(--brand-text)]'
                      }`}
                    >
                      {isPast ? <Check size={15} aria-hidden="true" /> : step.num}
                    </span>
                    <span
                      className={`mt-3 text-sm font-semibold transition-colors duration-200 ${
                        isActive
                          ? 'text-[var(--ink)]'
                          : 'text-[var(--muted)] group-hover:text-[var(--brand-text)]'
                      }`}
                    >
                      {step.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Photography-Led Asymmetric Composition (Unboxed) */}
          <div
            id="journey-desktop-panel"
            role="tabpanel"
            aria-labelledby={`journey-desktop-tab-${activeStep.id}`}
            aria-live="polite"
            className="mt-12 grid grid-cols-12 gap-12 items-center"
          >
            {/* Left 7 Cols: Dominant Authentic Clinic Photograph */}
            <div className="col-span-7">
              <div className="photo-zoom relative overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[16/10]">
                <div key={`${lang}-photo-${activeStep.id}`} className="gentle-swap h-full w-full">
                  <ResponsivePhoto
                    photo={PHOTOS[activeStep.photoKey]}
                    alt={activeStep.photoAlt}
                    sizes="(max-width: 1152px) 58vw, 660px"
                    className={`h-full w-full object-cover ${activeStep.photoObjectPosition ?? 'object-center'}`}
                  />
                </div>
                <div className="absolute bottom-4 left-4 rounded-full border border-[var(--hairline)] bg-[var(--header-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--ink)] backdrop-blur-sm">
                  {activeStep.photoCaption}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Clean Editorial Typography & Controls */}
            <div className="col-span-5 flex flex-col justify-between min-h-[340px]">
              <div key={`${lang}-copy-${activeStep.id}`} className="gentle-swap">
                <div className="flex items-center justify-between pb-4 hairline-b">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-text)]">
                    {lang === 'bm' ? 'Langkah' : 'Step'} {activeStep.num}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.14em] text-[var(--muted)]">
                    {activeStep.num} / 05
                  </span>
                </div>

                <h3 className="font-serif-editorial mt-5 text-[clamp(2rem,3vw,2.75rem)] leading-[1.08] text-[var(--ink)]">
                  {activeStep.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[var(--ink-body)]">
                  {activeStep.description}
                </p>

                <p className="mt-5 pl-4 border-l-2 border-[var(--blush)] text-sm leading-relaxed text-[var(--muted)]">
                  {activeStep.comfortNote}
                </p>
              </div>

              <div className="mt-8 pt-5 hairline-t flex items-center justify-between gap-4">
                <div>
                  {activeStep.ctaLabel && activeStep.ctaServiceId ? (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking({
                          service: activeStep.ctaServiceId,
                          contextNote: activeStep.ctaContextNote,
                        })
                      }
                      className="btn-indigo !min-h-[44px] !px-5 !text-sm"
                    >
                      <span>{activeStep.ctaLabel}</span>
                      <ArrowUpRight size={16} className="arrow-diag" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={goNext}
                      className="btn-outline !min-h-[44px] !px-5 !text-sm"
                    >
                      <span>
                        {lang === 'bm' ? 'Langkah Seterusnya' : 'Next Step'}
                      </span>
                      <ArrowRight size={15} className="arrow-right" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-none">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={copy.prevLabel}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] active:scale-95 cursor-pointer"
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={copy.nextLabel}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] active:scale-95 cursor-pointer"
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            MOBILE & TABLET EXPERIENCE: Clean Connected Vertical Stepper
           ================================================================ */}
        <div className="lg:hidden mt-9" data-reveal>
          <ol className="relative space-y-1">
            {copy.steps.map((step, idx) => {
              const isOpen = idx === activeIndex;
              const isLast = idx === copy.steps.length - 1;
              const triggerId = `journey-mobile-trigger-${step.id}`;
              const panelId = `journey-mobile-panel-${step.id}`;
              return (
                <li key={step.id} className="relative pl-12">
                  {/* Vertical connecting line */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[19px] top-11 bottom-0 w-[2px] transition-colors duration-300 ${
                        idx < activeIndex ? 'bg-[var(--indigo)]' : 'bg-[var(--hairline-strong)]'
                      }`}
                    />
                  )}

                  {/* Step Node Circle */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1.5 inline-flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold transition-colors duration-200 ${
                      isOpen
                        ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)] ring-4 ring-[var(--indigo-soft)]'
                        : idx < activeIndex
                        ? 'border-[var(--indigo)] bg-[var(--surface-lavender)] text-[var(--brand-text)]'
                        : 'border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--muted)]'
                    }`}
                  >
                    {idx < activeIndex ? <Check size={14} /> : step.num}
                  </span>

                  <div data-open={isOpen} className="service-row journey-mobile-row rounded-2xl">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setActiveIndex(idx)}
                      className="flex min-h-[48px] w-full items-center justify-between gap-3 py-2 text-left cursor-pointer"
                    >
                      <span
                        className={`font-serif-editorial text-2xl leading-snug transition-colors ${
                          isOpen ? 'text-[var(--ink)]' : 'text-[var(--muted)]'
                        }`}
                      >
                        {step.title}
                      </span>
                      <span className="text-[11px] font-bold tracking-[0.12em] text-[var(--brand-text)] flex-none">
                        {step.num} / 05
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      className="service-accordion"
                    >
                      <div className="service-accordion-inner">
                        <div className="pb-6 pt-2 space-y-4">
                          <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[16/10]">
                            <ResponsivePhoto
                              photo={PHOTOS[step.photoKey]}
                              alt={step.photoAlt}
                              sizes="(max-width: 767px) 84vw, 600px"
                              className={`h-full w-full object-cover ${step.photoObjectPosition ?? 'object-center'}`}
                              priority={isOpen}
                            />
                          </div>

                          <p className="text-sm leading-relaxed text-[var(--ink-body)]">{step.description}</p>

                          <p className="pl-3.5 border-l-2 border-[var(--blush)] text-xs leading-relaxed text-[var(--muted)]">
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
                              className="btn-indigo w-full sm:w-auto !min-h-[44px] !text-sm"
                            >
                              <span>{step.ctaLabel}</span>
                              <ArrowUpRight size={16} className="arrow-diag" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
