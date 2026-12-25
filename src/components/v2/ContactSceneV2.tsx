import { ArrowRight, ArrowUpRight, Clock, CreditCard, MapPin, Phone } from 'lucide-react';
import { ResponsivePhoto } from '../ResponsivePhoto';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { COPY } from '../../data/homeCopy';
import { trackConversionEvent } from '../../lib/analytics';
import { buildGeneralWhatsAppEnquiryUrl, CLINIC, PHOTOS } from '../../lib/clinic';
import { buildPath } from '../../lib/routing';
import type { BookingRequestOptions, DayInfo, Lang } from '../../types/site';

export function ContactSceneV2({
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
  const contactHref = buildPath('contact', lang);
  const generalWhatsAppHref = buildGeneralWhatsAppEnquiryUrl(lang);
  const whatsAppCtaLabel = isBm ? 'Tanya di WhatsApp' : 'Chat on WhatsApp';

  const liveStatusText = dayInfo.isOpen
    ? t.hero.openNow
    : dayInfo.day === 2
    ? t.hero.closedTue
    : t.hero.closedNow;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="visit"
      data-v2-scene="contact"
      aria-labelledby="contact-scene-heading"
      className="hairline-t bg-[var(--visit-band-bg)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          data-v2-stagger
          className="theme-surface overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Conversion Column */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                  <span>06 · {t.visit.ctaEyebrow}</span>
                </p>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-white)] px-3 py-1 text-[11px] font-semibold text-[var(--brand-text)]">
                  <span
                    className={`h-2 w-2 rounded-full ${dayInfo.isOpen ? 'bg-[var(--indigo)]' : 'bg-[var(--blush)]'}`}
                    aria-hidden="true"
                  />
                  {liveStatusText}
                </span>
              </div>

              <h2
                id="contact-scene-heading"
                className="font-serif-editorial mt-3.5 text-[clamp(2.15rem,4.2vw,3.5rem)] leading-[1.05] text-[var(--ink)] text-balance"
              >
                {t.visit.ctaTitle}
              </h2>

              <div aria-hidden="true" className="mt-4 h-[2px] w-14 rounded-full bg-[var(--blush)]" />

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                {t.visit.ctaSub}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking({ service: 'scaling' })}
                  className="btn-indigo w-full sm:w-auto"
                >
                  <span>{t.visit.ctaBtn}</span>
                  <ArrowUpRight size={17} className="arrow-diag" />
                </button>

                <a
                  href={generalWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('whatsapp_enquiry_click', 'contact_scene')}
                  className="btn-outline w-full sm:w-auto bg-[var(--surface-white)]"
                >
                  <WhatsAppIcon size={17} className="text-[var(--brand-text)] flex-none" />
                  <span>{whatsAppCtaLabel}</span>
                </a>

                <a
                  href={contactHref}
                  onClick={(e) => handleLinkClick(e, contactHref)}
                  className="inline-flex min-h-[44px] items-center justify-center sm:justify-start gap-1.5 px-2 text-xs sm:text-sm font-semibold text-[var(--brand-text)] hover:underline"
                >
                  <span>{isBm ? 'Peta, Waktu & Hubungi' : 'Map, Hours & Directions'}</span>
                  <ArrowRight size={15} className="arrow-right" />
                </a>
              </div>
            </div>

            {/* Right Clinic Location, Hours & Reception Card */}
            <div className="lg:col-span-5">
              <div className="theme-surface overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)]">
                <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-[var(--surface-lavender)]">
                  <ResponsivePhoto
                    photo={PHOTOS.heroLounge}
                    alt="Lembah Sireh Dental Clinic reception lounge with illuminated wall logo"
                    sizes="(max-width: 1023px) 92vw, 420px"
                    className="h-full w-full object-cover object-[center_32%]"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full border border-[var(--hairline)] bg-[var(--surface-white)] px-3 py-1 text-[11px] font-semibold text-[var(--ink)]">
                    {t.visit.mapBadge}
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-3.5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
                    <span className="text-[var(--ink-body)] leading-snug text-xs sm:text-sm">
                      {CLINIC.address}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock size={16} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
                    <span className="text-[var(--ink-body)] leading-snug text-xs sm:text-sm">
                      {isBm
                        ? 'Isnin & Rabu–Ahad, 9:30 PG – 6:00 PTG (Tutup Selasa)'
                        : 'Mon & Wed–Sun, 9:30 AM – 6:00 PM (Closed Tuesdays)'}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <CreditCard size={16} className="mt-0.5 flex-none text-[var(--brand-text)]" aria-hidden="true" />
                    <span className="text-[var(--muted)] leading-snug text-xs sm:text-sm">
                      {isBm ? 'Tunai · Kad Debit · NFC Tanpa Sentuh' : 'Cash · Debit Card · Contactless NFC'}
                    </span>
                  </div>

                  <div className="pt-3 hairline-t flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={CLINIC.phoneHref}
                      className="inline-flex items-center gap-2 font-semibold text-[var(--brand-text)] hover:underline"
                    >
                      <Phone size={15} className="flex-none" aria-hidden="true" />
                      <span>{CLINIC.phoneDisplay}</span>
                    </a>

                    <a
                      href={CLINIC.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackConversionEvent('directions_click', 'contact_scene')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-text)] hover:underline"
                    >
                      <span>{t.visit.directions}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
