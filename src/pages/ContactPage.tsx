import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { BookingCtaBanner } from '../components/BookingCtaBanner';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COPY } from '../data/homeCopy';
import { CLINIC } from '../lib/clinic';
import { buildPath } from '../lib/routing';
import type { BookingRequestOptions, DayInfo, Lang } from '../types/site';

export function ContactPage({
  lang,
  dayInfo,
  onNavigate,
  onOpenBooking,
}: {
  lang: Lang;
  dayInfo: DayInfo;
  onNavigate: (href: string) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const t = COPY[lang];
  const isBm = lang === 'bm';

  return (
    <section id="visit" className="bg-[var(--visit-band-bg)] pt-7 pb-16 sm:pt-10 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Breadcrumbs
          items={[
            { label: t.nav.home, href: buildPath('home', lang) },
            { label: t.nav.contact },
          ]}
          onNavigate={onNavigate}
        />

        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Verified Address, Interactive Map, Phone & Social */}
          <div className="lg:col-span-6 space-y-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {t.visit.eyebrow}
            </p>
            <h1 className="font-serif-editorial text-[clamp(2.35rem,4.6vw,3.75rem)] leading-[1.04] text-[var(--ink)] text-balance">
              {t.visit.heading}
            </h1>

            <div className="theme-surface overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--visit-card-bg)] isolate">
              <div className="relative h-[250px] sm:h-[280px] w-full bg-[var(--surface-lavender)]">
                <iframe
                  title="Google Map — Lembah Sireh Dental Clinic Kota Bharu (Opposite Lotus's Lembah Sireh)"
                  src={CLINIC.mapEmbedSrc}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#4A3D83]/92 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm">
                  <MapPin size={12} className="text-[var(--blush)]" aria-hidden="true" />
                  {t.visit.mapBadge}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 flex-none text-[var(--brand-text)]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                      {t.visit.addressLabel}
                    </div>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink)]">{CLINIC.address}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                      {isBm
                        ? "Terletak di Tingkat 1 KB Waterfront (berhadapan Lotus's Kota Bharu) dengan ruang parkir awam berhampiran."
                        : "Located on Tingkat 1 at KB Waterfront (opposite Lotus's Kota Bharu) with convenient public parking nearby."}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={CLINIC.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline !min-h-[44px] !px-4 !text-xs"
                  >
                    <span>{t.visit.directions}</span>
                    <ArrowUpRight size={14} className="arrow-diag" />
                  </a>
                  <a
                    href={CLINIC.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--surface-lavender)] px-4 py-2.5 text-xs font-semibold text-[var(--brand-text)] transition hover:bg-[var(--indigo)] hover:text-[var(--indigo-fg)]"
                  >
                    <Phone size={14} aria-hidden="true" />
                    <span>{CLINIC.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                {t.visit.socialTitle}
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {[
                  { label: 'Instagram', href: CLINIC.instagram },
                  { label: 'TikTok', href: CLINIC.tiktok },
                  { label: 'Facebook', href: CLINIC.facebook },
                  { label: 'Google Maps', href: CLINIC.maps },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)]"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight size={13} className="arrow-diag" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live GMT+8 Operating Hours + Quick Booking Prompt */}
          <div className="lg:col-span-6 space-y-6">
            <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--visit-card-bg)] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Clock size={18} className="text-[var(--brand-text)]" aria-hidden="true" />
                  <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--ink)]">
                    {t.visit.hoursLabel}
                  </h2>
                </div>
                <span className="rounded-full bg-[var(--surface-lavender)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]">
                  GMT+8
                </span>
              </div>

              <div className="mt-5 divide-y divide-[var(--hairline)] text-sm">
                {t.visit.days.map((row) => {
                  const isToday = dayInfo.hydrated && row.idx === dayInfo.day;
                  return (
                    <div
                      key={row.name}
                      className={`flex items-center justify-between py-3 px-3 rounded-xl ${
                        isToday ? 'bg-[var(--surface-lavender)] font-semibold' : ''
                      }`}
                    >
                      <span className="flex items-center gap-2 text-[var(--ink)]">
                        {isToday && <span className="h-1.5 w-1.5 rounded-full bg-[var(--indigo)]" aria-hidden="true" />}
                        {row.name}
                      </span>
                      <span
                        className={
                          row.closed
                            ? 'rounded-full bg-[var(--blush-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-closed-text)]'
                            : 'font-medium text-[var(--brand-text)]'
                        }
                      >
                        {row.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--visit-card-bg)] p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                {isBm ? 'Pertanyaan Slot WhatsApp' : 'WhatsApp Appointment Inquiry'}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                {isBm
                  ? 'Pilih rawatan, hari dan masa pilihan anda — mesej WhatsApp akan diisi automatik untuk semakan kekosongan oleh staf kaunter kami.'
                  : 'Choose your treatment focus, preferred day, and time — your WhatsApp message is pre-filled so our reception team can confirm slot availability clearly.'}
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking({ service: 'scaling' })}
                className="btn-indigo mt-5 w-full sm:w-auto"
              >
                <span>{t.visit.ctaBtn}</span>
                <ArrowUpRight size={17} className="arrow-diag" />
              </button>
            </div>
          </div>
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
      </div>
    </section>
  );
}
