import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { ResponsivePhoto } from '../ResponsivePhoto';
import { COPY } from '../../data/homeCopy';
import { PHOTOS } from '../../lib/clinic';
import { buildPath } from '../../lib/routing';
import type { BookingRequestOptions, Lang, ServiceId } from '../../types/site';

export function TreatmentsSceneV2({
  lang,
  onNavigate,
  onNavigateToService,
  onOpenBooking,
}: {
  lang: Lang;
  onNavigate: (href: string) => void;
  onNavigateToService: (serviceId: ServiceId) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const t = COPY[lang];
  const isBm = lang === 'bm';
  const [activeId, setActiveId] = useState<ServiceId>(t.services.items[0].id);

  const treatmentsHref = buildPath('treatments', lang);
  const bracesDetailHref = buildPath('braces', lang);
  const activeService = t.services.items.find((s) => s.id === activeId) ?? t.services.items[0];
  const isActiveBraces = activeService.id === 'braces';
  const activeHref = isActiveBraces ? bracesDetailHref : treatmentsHref;

  // Pick a complementary clinic photo for the right secondary editorial frame
  const companionPhotoKey =
    activeService.photoKey === 'heroChair' || activeService.photoKey === 'checkup'
      ? 'heroLounge'
      : 'heroChair';

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="treatments-overview"
      data-v2-scene="treatments"
      aria-labelledby="treatments-scene-heading"
      className="hairline-t bg-[var(--canvas)] py-16 sm:py-24 lg:min-h-[88svh] lg:flex lg:items-center"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Heading + Staggered Interactive Treatment Category List */}
          <div className="lg:col-span-5">
            <p
              data-v2-stagger
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              <span>03 · {t.services.eyebrow}</span>
            </p>

            <h2
              id="treatments-scene-heading"
              data-v2-stagger
              className="font-serif-editorial mt-3 text-[clamp(2.2rem,4.5vw,3.65rem)] leading-[1.04] text-[var(--ink)] text-balance"
            >
              {t.services.heading}
            </h2>

            <div
              data-v2-stagger
              aria-hidden="true"
              className="mt-5 h-[2px] w-14 rounded-full bg-[var(--blush)]"
            />

            <p data-v2-stagger className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
              {isBm
                ? 'Pilih kategori rawatan di bawah untuk melihat gambaran sesi atau terus ke halaman panduan penuh kami.'
                : 'Explore each treatment category to preview what happens during your visit, or jump directly to its dedicated page.'}
            </p>

            {/* Desktop Staggered Interactive List (Every row links directly to its existing page) */}
            <div className="hidden lg:block mt-7 space-y-2">
              {t.services.items.map((service) => {
                const isSelected = service.id === activeService.id;
                const isBraces = service.id === 'braces';
                const cardHref = isBraces ? bracesDetailHref : treatmentsHref;

                return (
                  <a
                    key={service.id}
                    href={cardHref}
                    data-v2-treatment-item
                    onMouseEnter={() => setActiveId(service.id)}
                    onFocus={() => setActiveId(service.id)}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      if (isBraces) {
                        onNavigate(bracesDetailHref);
                      } else {
                        onNavigateToService(service.id);
                      }
                    }}
                    className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition-all duration-200 ${
                      isSelected
                        ? 'border-[var(--indigo)] bg-[var(--surface-lavender)] text-[var(--ink)] shadow-xs'
                        : 'border-transparent bg-transparent text-[var(--ink-body)] hover:border-[var(--hairline)] hover:bg-[var(--surface-white)]'
                    }`}
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`text-xs font-bold tracking-[0.14em] transition-colors ${
                          isSelected ? 'text-[var(--brand-text)]' : 'text-[var(--muted)]'
                        }`}
                      >
                        {service.num}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.95rem] font-semibold leading-snug text-[var(--ink)]">
                          {service.title}
                        </span>
                        <span className="block text-xs text-[var(--muted)] truncate">
                          {service.tag}
                        </span>
                      </span>
                    </span>
                    <ChevronRight
                      size={17}
                      className={`flex-none transition-transform duration-200 ${
                        isSelected
                          ? 'translate-x-0.5 text-[var(--brand-text)]'
                          : 'text-[var(--muted)] group-hover:translate-x-0.5 group-hover:text-[var(--brand-text)]'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            <div data-v2-stagger className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={treatmentsHref}
                onClick={(e) => handleLinkClick(e, treatmentsHref)}
                className="btn-outline !min-h-[44px] !px-5 !text-xs sm:!text-sm"
              >
                <span>{isBm ? 'Lihat Semua Rawatan & Peneroka Gigi' : 'Explore All Treatments & Dental Explorer'}</span>
                <ArrowRight size={15} className="arrow-right" />
              </a>
            </div>
          </div>

          {/* Right Column (Desktop): Dual-Photo Editorial Preview + Hover-Linked Treatment Summary */}
          <div className="hidden lg:block lg:col-span-7 min-w-0">
            <div className="grid grid-cols-2 gap-4">
              {/* Primary Active Treatment Photo Frame */}
              <div
                data-v2-mask-reveal
                className="relative w-full min-w-0 h-[330px] overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)]"
              >
                {t.services.items.map((service) => {
                  const isCurrent = service.id === activeService.id;
                  return (
                    <div
                      key={service.id}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 transition-all duration-500 ease-out ${
                        isCurrent ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                      }`}
                    >
                      <ResponsivePhoto
                        photo={PHOTOS[service.photoKey]}
                        alt={service.imageAlt}
                        sizes="(max-width: 1152px) 30vw, 330px"
                        className={`h-full w-full object-cover ${
                          service.photoKey === 'braces' ? 'object-[center_20%]' : 'object-center'
                        }`}
                      />
                    </div>
                  );
                })}
                <div className="absolute top-3.5 left-3.5 z-20 rounded-full border border-[var(--hairline)] bg-[var(--surface-white)] px-3 py-1 text-[11px] font-bold tracking-[0.1em] text-[var(--brand-text)] shadow-xs">
                  {activeService.num} · {activeService.tag}
                </div>
              </div>

              {/* Secondary Companion Clinical Photo Frame */}
              <div
                data-v2-mask-reveal
                className="relative w-full min-w-0 h-[330px] overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)]"
              >
                <div
                  data-v2-parallax="gentle"
                  className="absolute inset-x-0 -top-[10%] -bottom-[10%] will-change-transform"
                >
                  <ResponsivePhoto
                    photo={PHOTOS[companionPhotoKey]}
                    alt={
                      isBm
                        ? 'Suasana bilik rawatan moden Klinik Gigi Lembah Sireh'
                        : 'Modern clinical interior at Lembah Sireh Dental Clinic'
                    }
                    sizes="(max-width: 1152px) 30vw, 330px"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Live Full-Width Treatment Preview Panel */}
            <div
              aria-live="polite"
              className="mt-4 theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-6"
            >
              <div key={`${lang}-preview-${activeService.id}`} className="gentle-swap">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif-editorial text-2xl sm:text-[1.75rem] leading-snug text-[var(--ink)]">
                    {activeService.title}
                  </h3>
                  <span className="text-xs font-semibold text-[var(--muted)]">
                    {activeService.num} / 04
                  </span>
                </div>

                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                  {activeService.description}
                </p>

                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 hairline-t">
                  {activeService.expects.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs leading-snug text-[var(--ink-body)]">
                      <Check size={13} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 hairline-t flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={activeHref}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      if (isActiveBraces) {
                        onNavigate(bracesDetailHref);
                      } else {
                        onNavigateToService(activeService.id);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-text)] hover:underline"
                  >
                    <span>
                      {isActiveBraces
                        ? t.services.bracesGuideCta
                        : isBm
                        ? 'Ketahui lanjut tentang rawatan ini'
                        : 'Read full treatment details'}
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenBooking({ service: activeService.id })}
                    className="btn-indigo !min-h-[40px] !px-4 !py-1.5 !text-xs"
                  >
                    <span>{t.services.selectCta}</span>
                    <ArrowUpRight size={14} className="arrow-diag" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Accessible Cards Grid (< lg, no hover dependency) */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  className="group theme-surface overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] flex flex-col transition duration-200 hover:border-[var(--brand-text)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-lavender)]">
                    <ResponsivePhoto
                      photo={PHOTOS[service.photoKey]}
                      alt={service.imageAlt}
                      sizes="(max-width: 639px) 92vw, 45vw"
                      className={`h-full w-full object-cover ${
                        service.photoKey === 'braces' ? 'object-[center_22%]' : 'object-center'
                      }`}
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-[var(--hairline)] bg-[var(--surface-white)] px-3 py-0.5 text-[11px] font-bold text-[var(--brand-text)]">
                      {service.num} · {service.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif-editorial text-2xl leading-snug text-[var(--ink)] group-hover:text-[var(--brand-text)] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                        {service.short}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-text)]">
                      <span>{isBraces ? t.services.bracesGuideCta : isBm ? 'Ketahui lanjut' : 'Learn more'}</span>
                      <ArrowRight size={13} className="arrow-right" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
