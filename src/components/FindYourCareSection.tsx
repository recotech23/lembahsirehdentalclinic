import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { SMILE_DISCOVERY_COPY, type ConcernId } from '../data/smileDiscovery';
import { buildPath } from '../lib/routing';
import type { BookingRequestOptions, Lang, ServiceId } from '../types/site';
import { SmileDiscoveryVisual } from './SmileDiscoveryVisual';

export function FindYourCareSection({
  lang,
  onNavigate,
  onOpenBooking,
  onExploreTreatment,
}: {
  lang: Lang;
  onNavigate: (href: string) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
  onExploreTreatment: (serviceId: ServiceId) => void;
}) {
  const copy = SMILE_DISCOVERY_COPY[lang];
  const [selectedId, setSelectedId] = useState<ConcernId>('discomfort');
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  const selectedIndex = Math.max(
    0,
    copy.options.findIndex((o) => o.id === selectedId)
  );
  const active = copy.options[selectedIndex] ?? copy.options[0];
  const bracesHref = buildPath('braces', lang);

  const keepMobilePanelVisible = () => {
    const el = mobilePanelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 84) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, window.scrollY + rect.top - 92),
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }
  };

  const selectMobileConcern = (nextId: ConcernId, fromBottomNav = false) => {
    setSelectedId(nextId);
    if (fromBottomNav) {
      window.requestAnimationFrame(keepMobilePanelVisible);
    }
  };

  const goPrevMobile = () => {
    const prevIdx = (selectedIndex - 1 + copy.options.length) % copy.options.length;
    selectMobileConcern(copy.options[prevIdx].id, true);
  };

  const goNextMobile = () => {
    const nextIdx = (selectedIndex + 1) % copy.options.length;
    selectMobileConcern(copy.options[nextIdx].id, true);
  };

  const onRadioKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % copy.options.length;
      setSelectedId(copy.options[next].id);
      optionRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + copy.options.length) % copy.options.length;
      setSelectedId(copy.options[prev].id);
      optionRefs.current[prev]?.focus();
    }
  };

  const renderSecondaryAction = (fullWidthMobile: boolean) => {
    const widthClass = fullWidthMobile ? 'w-full !text-xs' : 'w-full sm:w-auto !text-xs sm:!text-sm';
    if (active.secondaryLinkType === 'bracesGuide' && active.secondaryLinkLabel) {
      return (
        <a
          href={bracesHref}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onNavigate(bracesHref);
          }}
          className={`btn-outline ${widthClass}`}
        >
          <span>{active.secondaryLinkLabel}</span>
          <ArrowRight size={15} className="arrow-right" />
        </a>
      );
    }
    if (active.secondaryLinkLabel) {
      return (
        <button
          type="button"
          onClick={() => onExploreTreatment(active.serviceId)}
          className={`btn-outline ${widthClass}`}
        >
          <span>{active.secondaryLinkLabel}</span>
          <ArrowRight size={15} className="arrow-right" />
        </button>
      );
    }
    return null;
  };

  return (
    <section
      id="find-care"
      aria-label={copy.heading}
      className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-8 sm:pt-20 sm:pb-12"
    >
      {/* ====================================================================
          MOBILE EXPERIENCE (< lg): Compact Dropdown + Unified Panel + Bottom Stepper
         ==================================================================== */}
      <div className="lg:hidden" data-reveal>
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
          {copy.eyebrow}
        </p>

        <h2 className="font-serif-editorial mt-3 text-[clamp(2.15rem,8.5vw,3rem)] leading-[1.06] text-[var(--ink)] text-balance">
          {copy.heading}
        </h2>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
          {copy.subcopy}
        </p>

        {/* Compact Accessible Concern Dropdown */}
        <div className="mt-5 relative">
          <label htmlFor="find-care-mobile-select" className="sr-only">
            {copy.groupAriaLabel}
          </label>
          <select
            id="find-care-mobile-select"
            value={active.id}
            onChange={(e) => selectMobileConcern(e.target.value as ConcernId, false)}
            className="w-full min-h-[50px] appearance-none rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface-white)] pl-4 pr-11 py-3 text-sm font-semibold text-[var(--ink)] shadow-xs transition-colors duration-150 focus:border-[var(--indigo)] focus:outline-none cursor-pointer"
          >
            {copy.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.num}. {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--brand-text)]"
          />
        </div>

        {/* Unified Lavender Showcase + Educational Content + CTAs + Bottom Controls */}
        <div
          ref={mobilePanelRef}
          aria-live="polite"
          aria-atomic="true"
          className="theme-surface mt-4 overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] p-5"
          style={{ boxShadow: 'var(--review-card-shadow)' }}
        >
          <div className="flex items-center justify-between gap-2.5">
            <span
              key={`${lang}-m-badge-${active.id}`}
              className="gentle-swap min-w-0 inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-white)] px-3 py-1 text-[11px] font-semibold text-[var(--brand-text)]"
            >
              <Sparkles size={11} className="flex-none text-[var(--blush)]" aria-hidden="true" />
              <span className="truncate">{active.visualBadge}</span>
            </span>
            <span className="flex-none whitespace-nowrap text-xs font-bold tracking-[0.12em] text-[var(--muted)]">
              {active.num} / 05
            </span>
          </div>

          <SmileDiscoveryVisual concern={active.id} />

          <div key={`${lang}-m-content-${active.id}`} className="gentle-swap mt-1">
            <h3 className="font-serif-editorial text-2xl leading-snug text-[var(--ink)]">
              {active.heading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-body)]">
              {active.explanation}
            </p>

            <div className="mt-4 pt-3.5 hairline-t">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                {copy.firstStepsLabel}
              </p>
              <ul className="mt-2 space-y-2">
                {active.firstSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2 text-xs leading-relaxed text-[var(--muted)]">
                    <Check
                      size={14}
                      className="mt-0.5 flex-none text-[var(--status-closed-text)]"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contextual CTAs inside educational panel */}
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    service: active.serviceId,
                    contextNote: active.bookingContextNote,
                  })
                }
                className="btn-indigo w-full"
              >
                <span>{active.ctaLabel}</span>
                <ArrowUpRight size={17} className="arrow-diag" />
              </button>
              {renderSecondaryAction(true)}
            </div>
          </div>

          {/* Bottom Prev / 5 Progress Dots / Next Controls */}
          <div className="mt-5 pt-4 hairline-t flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={goPrevMobile}
              aria-label={lang === 'bm' ? 'Pilihan sebelumnya' : 'Previous concern'}
              className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--ink)] transition duration-150 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] active:scale-95 cursor-pointer"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <div className="flex items-center justify-center gap-0.5" role="tablist" aria-label={copy.groupAriaLabel}>
              {copy.options.map((opt) => {
                const isCurrent = opt.id === active.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`${opt.num}. ${opt.label}`}
                    onClick={() => selectMobileConcern(opt.id, true)}
                    className="inline-flex h-11 min-w-[30px] items-center justify-center px-1 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-2 rounded-full transition-all duration-200 ${
                        isCurrent
                          ? 'w-5 bg-[var(--indigo)]'
                          : 'w-2 border border-[var(--hairline-strong)] bg-[var(--surface-white)]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNextMobile}
              aria-label={lang === 'bm' ? 'Pilihan seterusnya' : 'Next concern'}
              className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--ink)] transition duration-150 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] active:scale-95 cursor-pointer"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="mt-3.5 text-xs leading-relaxed text-[var(--subtle-text)]">
          {copy.disclaimer}
        </p>
      </div>

      {/* ====================================================================
          DESKTOP EXPERIENCE (lg+): Unchanged Asymmetric 12-Column Editorial Layout
         ==================================================================== */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-center" data-reveal>
        {/* Left: Editorial Heading + Interactive 5-Concern Selector + Contextual CTA */}
        <div className="lg:col-span-6 flex flex-col">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
            {copy.eyebrow}
          </p>

          <h2
            id="find-care-heading"
            className="font-serif-editorial mt-3 text-[clamp(2.25rem,4.4vw,3.6rem)] leading-[1.05] text-[var(--ink)] text-balance"
          >
            {copy.heading}
          </h2>

          <p className="mt-3.5 max-w-xl text-base leading-relaxed text-[var(--muted)]">
            {copy.subcopy}
          </p>

          <div
            role="radiogroup"
            aria-label={copy.groupAriaLabel}
            className="mt-7 space-y-2.5"
          >
            {copy.options.map((opt, idx) => {
              const isSelected = opt.id === active.id;
              return (
                <button
                  key={opt.id}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedId(opt.id)}
                  onKeyDown={(e) => onRadioKeyDown(e, idx)}
                  className={`group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-[background-color,border-color,color,box-shadow] duration-150 ease-out active:scale-[0.99] cursor-pointer ${
                    isSelected
                      ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)] shadow-[var(--cta-shadow)]'
                      : 'border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--ink)] hover:border-[var(--brand-text)] hover:bg-[var(--surface-lavender-soft)]'
                  }`}
                >
                  <span className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`inline-flex h-7 w-7 flex-none items-center justify-center rounded-full text-[11px] font-bold tracking-wider transition-colors duration-200 ${
                        isSelected
                          ? 'bg-white/15 text-[var(--indigo-fg)]'
                          : 'bg-[var(--surface-lavender)] text-[var(--brand-text)]'
                      }`}
                      aria-hidden="true"
                    >
                      {opt.num}
                    </span>
                    <span className="text-sm sm:text-[0.95rem] font-semibold leading-snug">
                      {opt.label}
                    </span>
                  </span>

                  <span
                    className={`hidden sm:inline-flex flex-none items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors duration-200 ${
                      isSelected
                        ? 'bg-white/15 text-[var(--indigo-fg)]'
                        : 'bg-[var(--surface-lavender)] text-[var(--muted)] group-hover:text-[var(--brand-text)]'
                    }`}
                  >
                    {opt.shortTag}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onOpenBooking({
                  service: active.serviceId,
                  contextNote: active.bookingContextNote,
                })
              }
              className="btn-indigo w-full sm:w-auto"
            >
              <span>{active.ctaLabel}</span>
              <ArrowUpRight size={17} className="arrow-diag" />
            </button>

            {renderSecondaryAction(false)}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[var(--subtle-text)]">
            {copy.disclaimer}
          </p>
        </div>

        {/* Right: Asymmetric Soft-Lavender Visual Showcase + Calm Educational Panel */}
        <div className="lg:col-span-6">
          <div
            className="theme-surface relative overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] p-5 sm:p-7"
            style={{ boxShadow: 'var(--review-card-shadow)' }}
          >
            {/* Dynamic Visual Badge */}
            <div className="flex items-center justify-between gap-3">
              <span
                key={`${lang}-badge-${active.id}`}
                className="gentle-swap inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-white)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-text)]"
              >
                <Sparkles size={12} className="text-[var(--blush)]" aria-hidden="true" />
                {active.visualBadge}
              </span>
              <span className="text-xs font-bold tracking-[0.14em] text-[var(--muted)]">
                {active.num} / 05
              </span>
            </div>

            {/* Original Editorial Dental Visual */}
            <SmileDiscoveryVisual concern={active.id} />

            {/* Live Educational Panel (fixed min-height prevents layout shift across all 5 states) */}
            <div
              aria-live="polite"
              aria-atomic="true"
              className="theme-surface rounded-2xl border border-[var(--hairline)] bg-[var(--surface-white)] p-5 sm:p-6 min-h-[340px] sm:min-h-[410px] flex flex-col justify-between"
            >
              <div key={`${lang}-panel-${active.id}`} className="gentle-swap">
                <h3 className="font-serif-editorial text-2xl sm:text-[1.75rem] leading-snug text-[var(--ink)]">
                  {active.heading}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-body)]">
                  {active.explanation}
                </p>

                <div className="mt-4 pt-4 hairline-t">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                    {copy.firstStepsLabel}
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {active.firstSteps.map((step) => (
                      <li key={step} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--muted)]">
                        <Check
                          size={15}
                          className="mt-0.5 flex-none text-[var(--status-closed-text)]"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
