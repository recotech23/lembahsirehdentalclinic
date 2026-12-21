import { ArrowRight, ArrowUpRight, Check, Info } from 'lucide-react';
import { BookingCtaBanner } from '../components/BookingCtaBanner';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DentistProfileCard } from '../components/DentistProfileCard';
import { ResponsivePhoto } from '../components/ResponsivePhoto';
import { SectionHeader } from '../components/SectionHeader';
import { ABOUT_COPY } from '../data/aboutData';
import { PHOTOS } from '../lib/clinic';
import { buildPath } from '../lib/routing';
import type { BookingRequestOptions, Lang } from '../types/site';

export function AboutPage({
  lang,
  onNavigate,
  onOpenBooking,
}: {
  lang: Lang;
  onNavigate: (href: string) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const c = ABOUT_COPY[lang];

  return (
    <>
      {/* ====================================================================
          Section 01 — About Hero
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-7 pb-16 sm:pt-10 sm:pb-24">
        <Breadcrumbs
          items={[
            { label: c.breadcrumbHome, href: buildPath('home', lang) },
            { label: c.breadcrumbCurrent },
          ]}
          onNavigate={onNavigate}
        />

        <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {c.hero.eyebrow}
            </p>

            <h1 className="font-serif-editorial mt-4 text-[clamp(2.5rem,5.4vw,4.35rem)] leading-[1.03] text-[var(--ink)] text-balance">
              {c.hero.headlineLine1}{' '}
              <em className="italic text-[var(--hero-italic)]">{c.hero.headlineItalic}</em>{' '}
              {c.hero.headlineLine2}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--ink-body)]">{c.hero.intro}</p>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[var(--muted)]">{c.hero.supportingCopy}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    service: 'checkup',
                    contextNote: c.cta.bookingContextNote,
                  })
                }
                className="btn-indigo"
              >
                <span>{c.hero.primaryCta}</span>
                <ArrowUpRight size={17} className="arrow-diag" />
              </button>
              <a href="#dentists" className="btn-outline">
                <span>{c.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <div className="photo-zoom sm:col-span-7 relative overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[4/3] sm:aspect-[4/5]">
                <ResponsivePhoto
                  photo={PHOTOS.heroLounge}
                  alt={c.hero.photoAlt}
                  sizes="(max-width: 767px) 92vw, 380px"
                  className="h-full w-full object-cover object-center"
                  priority
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-full border border-[var(--hairline)] bg-[var(--header-bg)] px-3.5 py-1.5 text-[11px] font-semibold text-[var(--ink)] backdrop-blur-md">
                  {c.hero.photoCaption}
                </div>
              </div>

              <div className="photo-zoom sm:col-span-5 relative overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[4/3] sm:aspect-auto">
                <ResponsivePhoto
                  photo={PHOTOS.heroChair}
                  alt={c.hero.secondaryPhotoAlt}
                  sizes="(max-width: 767px) 92vw, 280px"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section 02 — Clinic Introduction & Philosophy
         ==================================================================== */}
      <section className="hairline-t hairline-b bg-[var(--surface-lavender)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12" data-reveal>
            <div className="lg:col-span-7">
              <SectionHeader eyebrow={c.philosophy.eyebrow} heading={c.philosophy.heading} />
              <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[var(--ink-body)]">
                {c.philosophy.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:pt-8">
              <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                  {c.philosophy.highlightLabel}
                </p>
                <ul className="mt-5 space-y-3.5">
                  {c.philosophy.highlightPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--muted)]">
                      <Check size={16} className="mt-0.5 flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-16" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              {c.philosophy.principlesEyebrow}
            </p>
            <div className="mt-5 hairline-t grid grid-cols-1 md:grid-cols-2 gap-x-10">
              {c.philosophy.principles.map((item) => (
                <div key={item.num} className="hairline-b py-6 flex items-start gap-5">
                  <span className="mt-1 text-xs font-bold tracking-[0.16em] text-[var(--brand-text)]">{item.num}</span>
                  <div>
                    <h3 className="font-serif-editorial text-2xl sm:text-[1.7rem] leading-snug text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section 03 — Meet Our Dentists
         ==================================================================== */}
      <section id="dentists" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4" data-reveal>
          <SectionHeader eyebrow={c.dentists.eyebrow} heading={c.dentists.heading} lead={c.dentists.lead} />
          <a
            href={buildPath('dentist', lang)}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate(buildPath('dentist', lang));
            }}
            className="btn-outline self-start sm:self-auto flex-none !min-h-[44px] !text-xs sm:!text-sm"
          >
            <span>{lang === 'bm' ? 'Lihat Profil Dr. Yinnie Goh' : 'Meet Dr. Yinnie Goh'}</span>
            <ArrowRight size={15} className="arrow-right" />
          </a>
        </div>

        {/* Transparent Verification Banner */}
        <div
          className="mt-8 flex items-start gap-3.5 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface-lavender-soft)] px-5 py-4 text-sm"
          data-reveal
        >
          <Info size={18} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[var(--ink)]">{c.dentists.verificationNoticeTitle}</p>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">{c.dentists.verificationNoticeBody}</p>
          </div>
        </div>

        {/* Reusable Dentist Profile Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6" data-reveal>
          {c.dentists.profiles.map((profile) => (
            <DentistProfileCard key={profile.id} profile={profile} lang={lang} />
          ))}
        </div>

        {/* Genuine Team Feature */}
        <figure
          className="mt-10 overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)]"
          data-reveal
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="photo-zoom md:col-span-5 aspect-[4/3] md:aspect-[5/4] overflow-hidden bg-[var(--surface-lavender)]">
              <ResponsivePhoto
                photo={PHOTOS.braces}
                alt={c.dentists.teamPhotoAlt}
                sizes="(max-width: 767px) 92vw, 460px"
                className="h-full w-full object-cover object-[center_20%]"
              />
            </div>
            <figcaption className="md:col-span-7 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                {lang === 'bm' ? 'Pasukan Klinik Kami' : 'Our Clinic Team'}
              </p>
              <p className="font-serif-editorial mt-2 text-2xl sm:text-3xl leading-snug text-[var(--ink)]">
                {c.dentists.teamPhotoCaption}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                {lang === 'bm'
                  ? 'Pasukan klinikal dan sokongan kami membantu pesakit dalam Bahasa Melayu dan English supaya setiap kunjungan terasa tenang daripada pendaftaran hingga rawatan susulan.'
                  : 'Our clinical and support staff welcome patients in English and Bahasa Melayu so every visit feels calm and clearly guided from check-in to aftercare.'}
              </p>
            </figcaption>
          </div>
        </figure>
      </section>

      {/* ====================================================================
          Section 04 — Clinic Environment
         ==================================================================== */}
      <section className="hairline-t hairline-b bg-[var(--surface-lavender)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal>
            <SectionHeader eyebrow={c.environment.eyebrow} heading={c.environment.heading} lead={c.environment.lead} />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8" data-reveal>
            {c.environment.spaces.map((space) => (
              <article
                key={space.id}
                className="theme-surface overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] flex flex-col"
              >
                <div className="photo-zoom aspect-[16/10] w-full overflow-hidden border-b border-[var(--hairline)] bg-[var(--surface-lavender)]">
                  <ResponsivePhoto
                    photo={PHOTOS[space.photoKey]}
                    alt={space.photoAlt}
                    sizes="(max-width: 767px) 92vw, 560px"
                    className={`h-full w-full object-cover ${space.photoObjectPosition ?? 'object-center'}`}
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                    {space.label}
                  </p>
                  <h3 className="font-serif-editorial mt-2 text-2xl sm:text-3xl leading-snug text-[var(--ink)]">
                    {space.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{space.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div
            className="mt-10 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-white)] px-6 py-5"
            data-reveal
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
              {c.environment.comfortStripTitle}
            </p>
            <ul className="mt-3.5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {c.environment.comfortHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                  <Check size={16} className="mt-0.5 flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section 05 — Booking CTA
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <BookingCtaBanner
          eyebrow={c.cta.eyebrow}
          title={c.cta.heading}
          supportingCopy={c.cta.supportingCopy}
          primaryLabel={c.cta.primaryCta}
          onPrimaryClick={() =>
            onOpenBooking({
              service: 'checkup',
              contextNote: c.cta.bookingContextNote,
            })
          }
          callLabel={c.cta.callLabel}
          inquiryNotice={c.cta.inquiryNotice}
        />
      </section>
    </>
  );
}
