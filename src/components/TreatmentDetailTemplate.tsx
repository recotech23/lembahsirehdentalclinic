import { ArrowRight, ArrowUpRight, Check, Info, Minus } from 'lucide-react';
import { BookingCtaBanner } from './BookingCtaBanner';
import { Breadcrumbs } from './Breadcrumbs';
import { FaqAccordion } from './FaqAccordion';
import { ProcessTimeline } from './ProcessTimeline';
import { ResponsivePhoto } from './ResponsivePhoto';
import { SectionHeader } from './SectionHeader';
import { WhatsAppIcon } from './WhatsAppIcon';
import { trackConversionEvent } from '../lib/analytics';
import { buildGeneralWhatsAppEnquiryUrl, buildWhatsAppUrl, PHOTOS } from '../lib/clinic';
import { buildPath } from '../lib/routing';
import type { BookingRequestOptions, Lang, ServiceId } from '../types/site';
import type { TreatmentDetailData } from '../types/treatment';

export function TreatmentDetailTemplate({
  data,
  lang,
  onNavigate,
  onNavigateToService,
  onOpenBooking,
}: {
  data: TreatmentDetailData;
  lang: Lang;
  onNavigate: (href: string) => void;
  onNavigateToService: (serviceId: ServiceId) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const heroPhoto = PHOTOS[data.hero.photoKey] ?? PHOTOS.heroChair;
  const secondaryPhoto = data.hero.secondaryPhotoKey ? PHOTOS[data.hero.secondaryPhotoKey] : undefined;
  const directWhatsAppHref = buildWhatsAppUrl(data.whatsAppPrefill);

  const openTreatmentBooking = () =>
    onOpenBooking({
      service: data.id,
      contextNote: data.bookingContextNote,
    });

  return (
    <>
      {/* ====================================================================
          Section 01 — Treatment Hero
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-7 pb-16 sm:pt-10 sm:pb-24">
        <Breadcrumbs
          items={[
            { label: data.breadcrumbHomeLabel, href: buildPath('home', lang) },
            { label: data.breadcrumbTreatmentsLabel, href: buildPath('treatments', lang) },
            { label: data.breadcrumbCurrentLabel },
          ]}
          onNavigate={onNavigate}
        />

        <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {data.hero.eyebrow}
            </p>

            <h1 className="font-serif-editorial mt-4 text-[clamp(2.5rem,5.4vw,4.35rem)] leading-[1.03] text-[var(--ink)] text-balance">
              {data.hero.title}
              {data.hero.titleItalic && (
                <>
                  {' '}
                  <em className="italic text-[var(--hero-italic)]">{data.hero.titleItalic}</em>
                </>
              )}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--ink-body)]">{data.hero.subtitle}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={openTreatmentBooking} className="btn-indigo">
                <span>{data.hero.primaryCta}</span>
                <ArrowUpRight size={17} className="arrow-diag" />
              </button>
              <a
                href={buildGeneralWhatsAppEnquiryUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('whatsapp_enquiry_click', 'treatment_detail')}
                className="btn-outline"
              >
                <WhatsAppIcon size={16} className="text-[var(--brand-text)] flex-none" />
                <span>{lang === 'bm' ? 'Tanya di WhatsApp' : 'Chat on WhatsApp'}</span>
              </a>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[var(--subtle-text)]">{data.hero.reassuranceNote}</p>

            <div className="mt-4">
              <a
                href={buildPath('dentist', lang)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate(buildPath('dentist', lang));
                }}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-text)] hover:underline"
              >
                <span>
                  {lang === 'bm'
                    ? 'Kenali doktor anda: Dr. Yinnie Goh'
                    : 'Meet your dentist: Dr. Yinnie Goh'}
                </span>
                <ArrowRight size={13} className="arrow-right" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <div
                className={`photo-zoom ${
                  secondaryPhoto ? 'sm:col-span-7' : 'sm:col-span-12'
                } relative overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[4/3] sm:aspect-[4/5]`}
              >
                <ResponsivePhoto
                  photo={heroPhoto}
                  alt={data.hero.photoAlt}
                  sizes="(max-width: 767px) 92vw, 390px"
                  className={`h-full w-full object-cover ${data.hero.photoObjectPosition ?? 'object-center'}`}
                  priority
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-full border border-[var(--hairline)] bg-[var(--header-bg)] px-3.5 py-1.5 text-[11px] font-semibold text-[var(--ink)] backdrop-blur-md">
                  {data.hero.photoCaption}
                </div>
              </div>

              {secondaryPhoto && (
                <div className="photo-zoom sm:col-span-5 relative overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[4/3] sm:aspect-auto">
                  <ResponsivePhoto
                    photo={secondaryPhoto}
                    alt={data.hero.secondaryPhotoAlt ?? data.hero.photoAlt}
                    sizes="(max-width: 767px) 92vw, 280px"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section 02 — Treatment Overview
         ==================================================================== */}
      <section className="hairline-t hairline-b bg-[var(--surface-lavender)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12" data-reveal>
            <div className="lg:col-span-7">
              <SectionHeader eyebrow={data.overview.eyebrow} heading={data.overview.heading} />
              <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[var(--ink-body)]">
                {data.overview.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:pt-8">
              <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                  {data.overview.keyPointsTitle}
                </p>
                <ul className="mt-5 space-y-3.5">
                  {data.overview.keyPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--muted)]">
                      <Check size={16} className="mt-0.5 flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section 03 — Who Is It For?
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <div data-reveal>
          <SectionHeader eyebrow={data.suitability.eyebrow} heading={data.suitability.heading} lead={data.suitability.lead} />
        </div>

        <div className="mt-12 hairline-t grid grid-cols-1 md:grid-cols-2 gap-x-10" data-reveal>
          {data.suitability.items.map((item, idx) => (
            <div key={item.title} className="hairline-b py-6 flex items-start gap-5">
              <span className="mt-1 text-xs font-bold tracking-[0.16em] text-[var(--brand-text)]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-serif-editorial text-2xl sm:text-[1.75rem] leading-snug text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-8 flex items-start gap-3.5 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface-lavender-soft)] px-5 py-4 text-sm"
          data-reveal
        >
          <Info size={18} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
          <p className="text-xs sm:text-sm leading-relaxed text-[var(--muted)]">{data.suitability.clinicalDisclaimer}</p>
        </div>
      </section>

      {/* ====================================================================
          Section 04 — Benefits & Considerations
         ==================================================================== */}
      <section className="hairline-t hairline-b bg-[var(--surface-lavender)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal>
            <SectionHeader eyebrow={data.balance.eyebrow} heading={data.balance.heading} lead={data.balance.lead} />
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8" data-reveal>
            <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-7 sm:p-8">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--indigo)]" aria-hidden="true" />
                {data.balance.benefitsTitle}
              </p>
              <ul className="mt-5 space-y-3.5">
                {data.balance.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--ink-body)]">
                    <Check size={16} className="mt-1 flex-none text-[var(--brand-text)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-7 sm:p-8">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                {data.balance.considerationsTitle}
              </p>
              <ul className="mt-5 space-y-3.5">
                {data.balance.considerations.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--ink-body)]">
                    <Minus size={16} className="mt-1 flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-6 text-xs sm:text-sm leading-relaxed text-[var(--muted)]" data-reveal>
            {data.balance.expectationNote}
          </p>
        </div>
      </section>

      {/* ====================================================================
          Section 05 — Treatment Process
         ==================================================================== */}
      <section id="treatment-process" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <div data-reveal>
          <SectionHeader eyebrow={data.process.eyebrow} heading={data.process.heading} lead={data.process.lead} />
        </div>

        <div className="mt-12" data-reveal>
          <ProcessTimeline steps={data.process.steps} />
        </div>
      </section>

      {/* ====================================================================
          Section 06 — Treatment FAQ
         ==================================================================== */}
      <section className="hairline-t hairline-b bg-[var(--surface-lavender)] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div data-reveal>
            <SectionHeader eyebrow={data.faq.eyebrow} heading={data.faq.heading} lead={data.faq.lead} />
          </div>

          <div className="mt-10" data-reveal>
            <FaqAccordion items={data.faq.items} idPrefix={`${data.slug}-faq`} defaultOpenId={data.faq.items[0]?.id} />
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section 07 — Related Treatments
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <div data-reveal>
          <SectionHeader eyebrow={data.related.eyebrow} heading={data.related.heading} lead={data.related.lead} />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5" data-reveal>
          {data.related.items.map((item) => (
            <article
              key={item.id}
              className="theme-surface flex flex-col justify-between rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-text)]"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-lavender)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                  {item.tag}
                </span>
                <h3 className="font-serif-editorial mt-4 text-3xl leading-tight text-[var(--ink)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
              </div>

              <div className="mt-7 pt-4 hairline-t flex flex-wrap items-center justify-between gap-3">
                <a
                  href={item.anchorHref}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigateToService(item.id);
                  }}
                  className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[var(--brand-text)]"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight size={15} className="arrow-right" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenBooking({ service: item.id })}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] cursor-pointer"
                >
                  <span>{item.bookingLabel}</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ====================================================================
          Section 08 — Booking CTA
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-20 sm:pb-24">
        <BookingCtaBanner
          eyebrow={data.cta.eyebrow}
          title={data.cta.heading}
          supportingCopy={data.cta.supportingCopy}
          primaryLabel={data.cta.primaryCta}
          onPrimaryClick={openTreatmentBooking}
          directWhatsAppHref={directWhatsAppHref}
          directWhatsAppLabel={data.cta.directWhatsAppLabel}
          callLabel={data.cta.callLabel}
          inquiryNotice={data.cta.inquiryNotice}
        />
      </section>
    </>
  );
}
