import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { ResponsivePhoto } from '../ResponsivePhoto';
import { DENTIST_COPY, DR_YINNIE } from '../../data/dentistProfile';
import { PHOTOS } from '../../lib/clinic';
import { buildPath } from '../../lib/routing';
import type { BookingRequestOptions, Lang } from '../../types/site';

export function DentistSceneV2({
  lang,
  onNavigate,
  onOpenBooking,
}: {
  lang: Lang;
  onNavigate: (href: string) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const copy = DENTIST_COPY[lang];
  const homeCopy = copy.homeSection;
  const profileHref = buildPath('dentist', lang);
  const isBm = lang === 'bm';

  // Only surface verified non-placeholder clinical focus & language facts from existing DENTIST_COPY
  const verifiedHighlights = copy.profile.credentials.filter((item) => !item.isPlaceholder);

  const handleProfileClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(profileHref);
  };

  return (
    <section
      id="meet-dentist"
      data-v2-scene="dentist"
      aria-labelledby="meet-dentist-heading"
      className="relative overflow-hidden bg-[var(--surface-white)] py-16 sm:py-24 lg:min-h-[84svh] lg:flex lg:items-center"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Content Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p
              data-v2-stagger
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              <span>02 · {homeCopy.eyebrow}</span>
            </p>

            <h2
              id="meet-dentist-heading"
              data-v2-stagger
              className="font-serif-editorial mt-3 text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.04] text-[var(--ink)] text-balance"
            >
              {homeCopy.headline}
            </h2>

            <div
              data-v2-stagger
              aria-hidden="true"
              className="mt-5 h-[2px] w-14 rounded-full bg-[var(--blush)]"
            />

            <p data-v2-stagger className="mt-5 text-sm sm:text-base font-semibold text-[var(--brand-text)]">
              {DR_YINNIE.fullName}{' '}
              <span className="font-normal text-[var(--muted)]">· {homeCopy.designation}</span>
            </p>

            <p
              data-v2-stagger
              className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-body)]"
            >
              {homeCopy.shortIntro}
            </p>

            {/* Verified Clinical Focus & Languages (No fabricated credentials) */}
            {verifiedHighlights.length > 0 && (
              <dl
                data-v2-stagger
                className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 hairline-t"
              >
                {verifiedHighlights.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                      {item.label}
                    </dt>
                    <dd className="text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Editorial CTAs */}
            <div data-v2-stagger className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={profileHref}
                onClick={handleProfileClick}
                className="btn-indigo !min-h-[46px] !px-6"
              >
                <span>{homeCopy.primaryCta}</span>
                <ArrowRight size={16} className="arrow-right" />
              </a>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    service: 'checkup',
                    contextNote: copy.profile.bookingContextNote,
                  })
                }
                className="btn-outline !min-h-[46px] !px-5"
              >
                <span>{copy.profile.primaryCta}</span>
                <ArrowUpRight size={15} className="arrow-diag" />
              </button>

              <a
                href={DR_YINNIE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-[var(--brand-text)] hover:underline"
              >
                <Instagram size={15} aria-hidden="true" />
                <span>{DR_YINNIE.instagramHandle}</span>
                <span className="sr-only"> — {DR_YINNIE.fullName} Instagram</span>
              </a>
            </div>
          </div>

          {/* Right Authentic Doctor & Clinic Team Photography Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div
              data-v2-mask-reveal
              className="relative overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[4/4.6] sm:aspect-[4/3.6] lg:aspect-[4/4.6]"
            >
              <div data-v2-parallax="soft" className="absolute inset-x-0 -top-[10%] -bottom-[10%] will-change-transform">
                <ResponsivePhoto
                  photo={PHOTOS.braces}
                  alt={
                    isBm
                      ? 'Dr. Yinnie Goh bersama pasukan Klinik Gigi Lembah Sireh di KB Waterfront'
                      : 'Dr. Yinnie Goh with the Lembah Sireh Dental Clinic team at KB Waterfront'
                  }
                  sizes="(max-width: 1023px) 92vw, 540px"
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>

              {/* Clean editorial caption badge (no heavy glassmorphism) */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-2xl border border-[var(--hairline)] bg-[var(--surface-white)] px-4 py-2.5 shadow-sm">
                <p className="text-xs font-semibold text-[var(--ink)]">
                  {DR_YINNIE.fullName} &amp; {isBm ? 'Pasukan Klinik' : 'Clinic Team'}
                </p>
                <p className="text-[11px] text-[var(--muted)]">
                  {isBm
                    ? 'KB Waterfront, Kota Bharu · Penjagaan tenang & jelas'
                    : 'KB Waterfront, Kota Bharu · Calm, clearly explained care'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
