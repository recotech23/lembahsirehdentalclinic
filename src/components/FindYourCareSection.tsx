import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react';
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

  const selectedIndex = Math.max(
    0,
    copy.options.findIndex((o) => o.id === selectedId)
  );
  const active = copy.options[selectedIndex] ?? copy.options[0];
  const bracesHref = buildPath('braces', lang);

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

  return (
    <section
      id="find-care"
      aria-labelledby="find-care-heading"
      className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-8 sm:pt-20 sm:pb-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center" data-reveal>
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

            {active.secondaryLinkType === 'bracesGuide' && active.secondaryLinkLabel ? (
              <a
                href={bracesHref}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate(bracesHref);
                }}
                className="btn-outline w-full sm:w-auto !text-xs sm:!text-sm"
              >
                <span>{active.secondaryLinkLabel}</span>
                <ArrowRight size={15} className="arrow-right" />
              </a>
            ) : active.secondaryLinkLabel ? (
              <button
                type="button"
                onClick={() => onExploreTreatment(active.serviceId)}
                className="btn-outline w-full sm:w-auto !text-xs sm:!text-sm"
              >
                <span>{active.secondaryLinkLabel}</span>
                <ArrowRight size={15} className="arrow-right" />
              </button>
            ) : null}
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
