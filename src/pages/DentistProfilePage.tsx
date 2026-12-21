import { ArrowUpRight, Info, Instagram } from 'lucide-react';
import { BookingCtaBanner } from '../components/BookingCtaBanner';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DoctorPortraitPlaceholder } from '../components/MeetDentistSection';
import { SectionHeader } from '../components/SectionHeader';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { DENTIST_COPY, DR_YINNIE } from '../data/dentistProfile';
import { trackConversionEvent } from '../lib/analytics';
import { buildGeneralWhatsAppEnquiryUrl } from '../lib/clinic';
import { buildPath } from '../lib/routing';
import type { BookingRequestOptions, Lang } from '../types/site';

export function DentistProfilePage({
  lang,
  onNavigate,
  onOpenBooking,
}: {
  lang: Lang;
  onNavigate: (href: string) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const c = DENTIST_COPY[lang];
  const p = c.profile;

  return (
    <>
      {/* ====================================================================
          Section A — Doctor Introduction
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-7 pb-16 sm:pt-10 sm:pb-24">
        <Breadcrumbs
          items={[
            { label: c.breadcrumbHome, href: buildPath('home', lang) },
            { label: c.breadcrumbAbout, href: buildPath('about', lang) },
            { label: c.breadcrumbCurrent },
          ]}
          onNavigate={onNavigate}
        />

        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <DoctorPortraitPlaceholder
              label={c.homeSection.portraitPlaceholderLabel}
              sublabel={c.homeSection.portraitPlaceholderSub}
            />
          </div>

          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {p.eyebrow}
            </p>

            <h1 className="font-serif-editorial mt-3 text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.03] text-[var(--ink)] text-balance">
              {DR_YINNIE.fullName}
            </h1>

            <p className="mt-2.5 text-sm sm:text-base font-semibold text-[var(--brand-text)]">
              {p.designation}
            </p>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--ink-body)]">
              {p.intro}
            </p>

            <div className="mt-4 space-y-3.5 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
              {p.bioParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    service: 'checkup',
                    contextNote: p.bookingContextNote,
                  })
                }
                className="btn-indigo"
              >
                <span>{p.primaryCta}</span>
                <ArrowUpRight size={17} className="arrow-diag" />
              </button>

              <a
                href={buildGeneralWhatsAppEnquiryUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('whatsapp_enquiry_click', 'dentist_profile')}
                className="btn-outline"
              >
                <WhatsAppIcon size={16} className="text-[var(--brand-text)] flex-none" />
                <span>{lang === 'bm' ? 'Tanya di WhatsApp' : 'Chat on WhatsApp'}</span>
              </a>

              <a
                href={DR_YINNIE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Instagram size={16} aria-hidden="true" />
                <span>{p.instagramCta}</span>
              </a>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--muted)]">
              <Info size={15} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
              <span>{p.demoNotice}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section B — Qualifications & Credentials (Clean Editorial List)
         ==================================================================== */}
      <section className="hairline-t hairline-b bg-[var(--surface-lavender)] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8" data-reveal>
          <SectionHeader
            eyebrow={p.credentialsEyebrow}
            heading={p.credentialsHeading}
            lead={p.credentialsNote}
          />

          <dl className="mt-10 hairline-t divide-y divide-[var(--hairline)]">
            {p.credentials.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-8 py-5 sm:py-6"
              >
                <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)] sm:pt-1">
                  {item.label}
                </dt>
                <dd
                  className={`sm:col-span-8 text-sm sm:text-base leading-relaxed ${
                    item.isPlaceholder ? 'italic text-[var(--muted)]' : 'text-[var(--ink-body)]'
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ====================================================================
          Section C — Philosophy of Care
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <div data-reveal>
          <SectionHeader
            eyebrow={p.philosophyEyebrow}
            heading={p.philosophyHeading}
            lead={p.philosophyLead}
          />

          <ol className="mt-10 hairline-t divide-y divide-[var(--hairline)]">
            {p.philosophyPillars.map((pillar) => (
              <li
                key={pillar.num}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 py-6 sm:py-8 sm:items-baseline"
              >
                <span className="sm:col-span-1 text-xs font-bold tracking-[0.16em] text-[var(--brand-text)]">
                  {pillar.num}
                </span>
                <h3 className="sm:col-span-4 font-serif-editorial text-2xl sm:text-3xl leading-snug text-[var(--ink)]">
                  {pillar.title}
                </h3>
                <p className="sm:col-span-7 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ====================================================================
          Section D — Beyond the Dental Chair (Lightweight Static Previews)
         ==================================================================== */}
      <section className="hairline-t hairline-b bg-[var(--surface-lavender)] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8" data-reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow={p.socialEyebrow}
              heading={p.socialHeading}
              lead={p.socialLead}
            />
            <a
              href={DR_YINNIE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline self-start md:self-auto flex-none"
            >
              <Instagram size={15} aria-hidden="true" />
              <span>{p.socialFollowCta}</span>
              <ArrowUpRight size={14} className="arrow-diag" />
            </a>
          </div>

          {/* Horizontal snap carousel on mobile, clean 4-col editorial grid on desktop */}
          <div className="mt-10 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
            {p.socialHighlights.map((post) => (
              <a
                key={post.id}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group theme-surface snap-start flex-none w-[78vw] max-w-[280px] md:w-auto md:max-w-none flex flex-col overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] transition duration-200 hover:-translate-y-1 hover:border-[var(--brand-text)]"
              >
                {/* Lightweight static placeholder thumbnail (zero embeds/scraping) */}
                <div className="relative flex aspect-[4/5] flex-col items-center justify-center border-b border-[var(--hairline)] bg-[var(--surface-lavender-soft)] p-5 text-center">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)]">
                    <Instagram size={18} aria-hidden="true" />
                  </span>
                  <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                    {post.category}
                  </span>
                  <span className="mt-1.5 text-[10px] text-[var(--muted)]">{p.socialPlaceholderTag}</span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-serif-editorial text-xl leading-snug text-[var(--ink)] group-hover:text-[var(--brand-text)] transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{post.caption}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-text)]">
                    <span>{DR_YINNIE.instagramHandle}</span>
                    <ArrowUpRight size={13} className="arrow-diag" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section E — Appointment CTA (Reuses Existing WhatsApp Booking Modal)
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <BookingCtaBanner
          eyebrow={p.ctaEyebrow}
          title={p.ctaTitle}
          supportingCopy={p.ctaSupporting}
          primaryLabel={p.ctaPrimary}
          onPrimaryClick={() =>
            onOpenBooking({
              service: 'checkup',
              contextNote: p.bookingContextNote,
            })
          }
          callLabel={p.ctaCall}
        />
      </section>
    </>
  );
}
