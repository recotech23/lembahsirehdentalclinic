import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, Check, CreditCard, MapPin, Plus } from 'lucide-react';
import { BookingCtaBanner } from '../components/BookingCtaBanner';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ExploreYourSmileSection } from '../components/ExploreYourSmileSection';
import { ResponsivePhoto } from '../components/ResponsivePhoto';
import { COPY } from '../data/homeCopy';
import { PHOTOS } from '../lib/clinic';
import { buildPath } from '../lib/routing';
import type { BookingRequestOptions, CareTab, Lang, ServiceId } from '../types/site';

export function TreatmentsPage({
  lang,
  focusedServiceId,
  onNavigate,
  onOpenBooking,
}: {
  lang: Lang;
  focusedServiceId?: ServiceId | null;
  onNavigate: (href: string) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const t = COPY[lang];
  const [openServiceId, setOpenServiceId] = useState<ServiceId | null>(focusedServiceId ?? null);
  const [careTab, setCareTab] = useState<CareTab>('single');
  const careTabListRef = useRef<HTMLDivElement>(null);
  const singleTabRef = useRef<HTMLButtonElement>(null);
  const plansTabRef = useRef<HTMLButtonElement>(null);
  const [tabIndicator, setTabIndicator] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    if (focusedServiceId) {
      setOpenServiceId(focusedServiceId);
    }
  }, [focusedServiceId]);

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

  const bracesDetailHref = buildPath('braces', lang);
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
          Section 01 — Treatments Hero & Signature Treatment Accordions
         ==================================================================== */}
      <section id="treatments" className="mx-auto max-w-6xl px-5 sm:px-8 pt-7 pb-16 sm:pt-10 sm:pb-24">
        <Breadcrumbs
          items={[
            { label: t.nav.home, href: buildPath('home', lang) },
            { label: t.nav.treatments },
          ]}
          onNavigate={onNavigate}
        />

        <div className="mt-7 max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
            {t.services.eyebrow}
          </p>
          <h1 className="font-serif-editorial mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[1.04] text-[var(--ink)] text-balance">
            {t.services.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">{t.services.lead}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => onOpenBooking({ service: 'scaling' })} className="btn-indigo">
              <span>{t.hero.primaryCta}</span>
              <ArrowUpRight size={17} className="arrow-diag" />
            </button>
            <a href="#explore-smile" className="btn-outline">
              <span>{lang === 'bm' ? 'Terokai Lengkung Gigi' : 'Explore Dental Arch'}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 hairline-t">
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
                        <h2 className="font-serif-editorial text-[clamp(1.75rem,3vw,2.65rem)] leading-tight text-[var(--ink)]">
                          {service.title}
                        </h2>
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
          Section 02 — Interactive Dental Explorer (Relocated from Homepage)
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
          Section 03 — Care & Payment Options (Relocated from Homepage)
         ==================================================================== */}
      <section id="approach" className="hairline-t mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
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

        <BookingCtaBanner
          eyebrow={t.visit.ctaEyebrow}
          title={t.visit.ctaTitle}
          supportingCopy={t.visit.ctaSub}
          primaryLabel={t.visit.ctaBtn}
          onPrimaryClick={() => onOpenBooking({ service: 'scaling' })}
          callLabel={t.visit.callBtn}
          className="mt-16"
        />
      </section>
    </>
  );
}
