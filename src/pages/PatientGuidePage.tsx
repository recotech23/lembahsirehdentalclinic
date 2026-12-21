import { ArrowUpRight, Check } from 'lucide-react';
import { BookingCtaBanner } from '../components/BookingCtaBanner';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { PatientJourneySection } from '../components/PatientJourneySection';
import { COPY } from '../data/homeCopy';
import { buildPath } from '../lib/routing';
import type { BookingRequestOptions, Lang } from '../types/site';

export function PatientGuidePage({
  lang,
  onNavigate,
  onOpenBooking,
}: {
  lang: Lang;
  onNavigate: (href: string) => void;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const t = COPY[lang];
  const isBm = lang === 'bm';

  return (
    <>
      {/* ====================================================================
          Section 01 — Patient Guide Hero
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-7 pb-10 sm:pt-10 sm:pb-14">
        <Breadcrumbs
          items={[
            { label: t.nav.home, href: buildPath('home', lang) },
            { label: isBm ? 'Panduan Pesakit' : 'Patient Guide' },
          ]}
          onNavigate={onNavigate}
        />

        <div className="mt-7 max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
            {isBm ? 'Panduan Pesakit · Kota Bharu' : 'Patient Guide · Kota Bharu'}
          </p>
          <h1 className="font-serif-editorial mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[1.04] text-[var(--ink)] text-balance">
            {isBm
              ? 'Semua yang anda perlu tahu sebelum lawatan pertama.'
              : 'Everything you need to know for a calm dental visit.'}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
            {isBm
              ? 'Fahami setiap langkah lawatan, persediaan untuk pesakit yang gementar, dan jawapan kepada soalan lazim pesakit di KB Waterfront.'
              : 'Walk through each step of your visit, how we support anxious or returning patients, and plain-language answers to common clinic questions.'}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a href="#patient-journey" className="btn-outline !min-h-[42px] !px-4 !text-xs sm:!text-sm">
              <span>{isBm ? 'Langkah Lawatan' : 'Visit Timeline'}</span>
            </a>
            <a href="#first-visit" className="btn-outline !min-h-[42px] !px-4 !text-xs sm:!text-sm">
              <span>{isBm ? 'Persediaan & Pesakit Gementar' : 'First Visit & Comfort'}</span>
            </a>
            <a href="#faq" className="btn-outline !min-h-[42px] !px-4 !text-xs sm:!text-sm">
              <span>{t.nav.faq}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section 02 — Interactive Patient Journey (Relocated from Homepage)
         ==================================================================== */}
      <PatientJourneySection lang={lang} onOpenBooking={onOpenBooking} />

      {/* ====================================================================
          Section 03 — First Visit Preparation & Guidance for Anxious Patients
         ==================================================================== */}
      <section id="first-visit" className="hairline-t bg-[var(--surface-white)] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8" data-reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                {t.visit.firstVisitLabel}
              </p>
              <h2 className="font-serif-editorial mt-3 text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] text-[var(--ink)] text-balance">
                {isBm
                  ? 'Rasa gementar atau sudah lama tidak buat pemeriksaan?'
                  : 'Nervous or returning after years away?'}
              </h2>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                {isBm
                  ? 'Anda tidak keseorangan. Maklumkan tahap keselesaan anda semasa membuat pertanyaan WhatsApp — pasukan kami akan menerangkan setiap langkah dahulu tanpa rasa tergesa.'
                  : 'You are never judged here. Let us know your comfort preferences in your WhatsApp inquiry and our doctors will talk you through each step before beginning.'}
              </p>

              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    service: 'checkup',
                    contextNote: isBm
                      ? 'Panduan Pesakit — lawatan pertama / mohon sesi yang lembut dan tenang'
                      : 'Patient Guide — first visit / prefer a gentle, unhurried pace',
                  })
                }
                className="btn-indigo mt-6"
              >
                <span>{isBm ? 'Mohon Lawatan Yang Tenang' : 'Request a Calm First Visit'}</span>
                <ArrowUpRight size={17} className="arrow-diag" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender-soft)] p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                  {isBm ? 'Checklist ringkas sebelum datang' : 'Simple checklist before you arrive'}
                </p>
                <ul className="mt-4 space-y-3.5">
                  {t.visit.firstVisitPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[var(--ink-body)]">
                      <Check size={17} className="mt-1 flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[var(--ink-body)]">
                    <Check size={17} className="mt-1 flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
                    <span>
                      {isBm
                        ? 'Tiada keputusan tergesa — doktor menerangkan pilihan dan anggaran kos sebelum sebarang rawatan dimulakan.'
                        : 'No rushed decisions — your dentist explains findings, options, and estimated fees before starting any treatment.'}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section 04 — Frequently Asked Questions (Relocated from Homepage)
         ==================================================================== */}
      <section id="faq" className="hairline-t hairline-b bg-[var(--surface-lavender)] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="max-w-2xl" data-reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {t.faq.eyebrow}
            </p>
            <h2 className="font-serif-editorial mt-3 text-[clamp(2.15rem,4.2vw,3.3rem)] leading-[1.06] text-[var(--ink)] text-balance">
              {t.faq.heading}
            </h2>
            <p className="mt-3.5 text-base text-[var(--muted)]">{t.faq.lead}</p>
          </div>

          <div className="mt-10" data-reveal>
            <FaqAccordion items={t.faq.items} idPrefix="faq" defaultOpenId="weekend-hours" />
          </div>
        </div>
      </section>

      {/* ====================================================================
          Section 05 — Appointment CTA
         ==================================================================== */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <BookingCtaBanner
          eyebrow={t.visit.ctaEyebrow}
          title={t.visit.ctaTitle}
          supportingCopy={t.visit.ctaSub}
          primaryLabel={t.visit.ctaBtn}
          onPrimaryClick={() => onOpenBooking({ service: 'checkup' })}
          callLabel={t.visit.callBtn}
        />
      </section>
    </>
  );
}
