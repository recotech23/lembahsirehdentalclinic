import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { DENTAL_EXPLORER_COPY, type DentalRegionId } from '../data/dentalExplorer';
import { buildPath } from '../lib/routing';
import type { BookingRequestOptions, Lang, ServiceId } from '../types/site';
import { DentalArchModel } from './DentalArchModel';

export function ExploreYourSmileSection({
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
  const copy = DENTAL_EXPLORER_COPY[lang];
  const [selected, setSelected] = useState<DentalRegionId>('front');
  const [hovered, setHovered] = useState<DentalRegionId | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeRegion = copy.regions.find((r) => r.id === selected) ?? copy.regions[0];
  const bracesHref = buildPath('braces', lang);

  const labelsById = copy.regions.reduce(
    (acc, r) => {
      acc[r.id] = r.label;
      return acc;
    },
    {} as Record<DentalRegionId, string>
  );

  const onTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % copy.regions.length;
      setSelected(copy.regions[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + copy.regions.length) % copy.regions.length;
      setSelected(copy.regions[prev].id);
      tabRefs.current[prev]?.focus();
    }
  };

  return (
    <section
      id="explore-smile"
      aria-labelledby="explore-smile-heading"
      className="hairline-t bg-[var(--canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl" data-reveal>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2
            id="explore-smile-heading"
            className="font-serif-editorial mt-3 text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.06] text-[var(--ink)] text-balance"
          >
            {copy.heading}
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[var(--muted)]">{copy.subcopy}</p>
        </div>

        {/* Asymmetric Editorial Composition: Left 60% (7 cols) Model / Right 40% (5 cols) Info */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch" data-reveal>
          {/* Left 60%: Dominant Interactive Anatomical Dental Model */}
          <div className="lg:col-span-7 flex">
            <div
              className="theme-surface relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] p-5 sm:p-7"
              style={{ boxShadow: 'var(--review-card-shadow)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-white)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-text)]">
                  <Sparkles size={12} className="text-[var(--blush)]" aria-hidden="true" />
                  <span>{labelsById[hovered ?? selected]}</span>
                </span>
                <span className="text-xs text-[var(--muted)]">{copy.interactiveHint}</span>
              </div>

              <DentalArchModel
                selected={selected}
                hovered={hovered}
                labels={labelsById}
                onSelect={setSelected}
                onHover={setHovered}
              />

              {/* Accessible Region Switcher Pills (min 44px touch target) */}
              <div
                role="tablist"
                aria-label={copy.heading}
                className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2"
              >
                {copy.regions.map((region, idx) => {
                  const isActive = region.id === selected;
                  return (
                    <button
                      key={region.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`explorer-tab-${region.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="explorer-detail-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setSelected(region.id)}
                      onMouseEnter={() => setHovered(region.id)}
                      onMouseLeave={() => setHovered(null)}
                      onKeyDown={(e) => onTabKeyDown(e, idx)}
                      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-[background-color,border-color,color] duration-150 ease-out active:scale-[0.98] cursor-pointer ${
                        isActive
                          ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)] shadow-xs'
                          : 'border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--ink)] hover:border-[var(--brand-text)] hover:text-[var(--brand-text)]'
                      }`}
                    >
                      <span className="opacity-70" aria-hidden="true">
                        {region.num}
                      </span>
                      <span className="truncate">{region.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 40%: Contextual Educational Panel & Treatment CTAs */}
          <div className="lg:col-span-5 flex">
            <div
              id="explorer-detail-panel"
              role="tabpanel"
              aria-labelledby={`explorer-tab-${activeRegion.id}`}
              aria-live="polite"
              className="theme-surface w-full rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-5 sm:p-6 flex flex-col justify-between"
              style={{ boxShadow: 'var(--review-card-shadow)' }}
            >
              <div key={`${lang}-${activeRegion.id}`} className="gentle-swap">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[var(--surface-lavender)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--brand-text)]">
                    {activeRegion.anatomyTag}
                  </span>
                  <span className="text-xs font-bold tracking-[0.14em] text-[var(--muted)]">
                    {activeRegion.num} / 04
                  </span>
                </div>

                <h3 className="font-serif-editorial mt-3 text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.12] text-[var(--ink)]">
                  {activeRegion.heading}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-body)]">
                  {activeRegion.summary}
                </p>

                <div className="mt-4 pt-3.5 hairline-t">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                    {copy.careFocusLabel}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {activeRegion.careFocus.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs sm:text-[13px] leading-snug text-[var(--muted)]">
                        <Check
                          size={14}
                          className="mt-0.5 flex-none text-[var(--status-closed-text)]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3.5 hairline-t">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                    {copy.relatedLabel}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeRegion.relatedTreatments.map((item) =>
                      item.isBracesGuide ? (
                        <a
                          key={item.label}
                          href={bracesHref}
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                            e.preventDefault();
                            onNavigate(bracesHref);
                          }}
                          className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] px-3.5 py-2 text-xs font-semibold text-[var(--brand-text)] transition hover:border-[var(--brand-text)]"
                        >
                          <span>{item.label}</span>
                          <ArrowRight size={13} className="arrow-right" />
                        </a>
                      ) : (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => onExploreTreatment(item.serviceId)}
                          className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] px-3.5 py-2 text-xs font-semibold text-[var(--brand-text)] transition hover:border-[var(--brand-text)] cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <ArrowRight size={13} className="arrow-right" />
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 hairline-t space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      service: activeRegion.primaryServiceId,
                      contextNote: activeRegion.bookingContextNote,
                    })
                  }
                  className="btn-indigo w-full"
                >
                  <span>{activeRegion.ctaLabel}</span>
                  <ArrowUpRight size={17} className="arrow-diag" />
                </button>
                <p className="text-[11px] leading-relaxed text-[var(--subtle-text)]">{copy.disclaimer}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
