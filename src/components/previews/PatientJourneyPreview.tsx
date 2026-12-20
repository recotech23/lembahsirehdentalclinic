import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ResponsivePhoto } from '../ResponsivePhoto';
import { PHOTOS } from '../../lib/clinic';
import type { BookingRequestOptions, Lang } from '../../types/site';

interface JourneyStage {
  id: 'arrival' | 'consultation' | 'treatment' | 'aftercare';
  step: string;
  label: string;
  title: string;
  summary: string;
  reassurance: string;
  photoKey: keyof typeof PHOTOS;
  photoAlt: string;
}

const JOURNEY_COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    lead: string;
    cta: string;
    stages: JourneyStage[];
  }
> = {
  en: {
    eyebrow: 'Patient Journey (Preview)',
    heading: 'Your dental visit, step by step',
    lead: 'Knowing what to expect can make your visit feel much calmer — especially if it has been a while since your last check-up.',
    cta: 'Request an Appointment Slot',
    stages: [
      {
        id: 'arrival',
        step: '01',
        label: 'Arrival',
        title: 'A calm welcome at KB Waterfront',
        summary: 'Check in at our reception lounge on Tingkat 1, opposite Lotus’s Kota Bharu. Take a moment to settle in before the doctor greets you.',
        reassurance: 'Let our team know if you feel nervous — we are happy to take things at your pace.',
        photoKey: 'heroLounge',
        photoAlt: 'Reception lounge at Lembah Sireh Dental Clinic Kota Bharu',
      },
      {
        id: 'consultation',
        step: '02',
        label: 'Consultation',
        title: 'Clear explanations before anything starts',
        summary: 'Your dentist listens to your concerns, checks your teeth and gums, and explains your options plainly before recommending next steps.',
        reassurance: 'No rushed decisions — ask as many questions as you need.',
        photoKey: 'checkup',
        photoAlt: 'Waiting and consultation seating inside Lembah Sireh Dental Clinic',
      },
      {
        id: 'treatment',
        step: '03',
        label: 'Treatment',
        title: 'Gentle care with steady check-ins',
        summary: 'Whether it is scaling, a filling, or a consultation for braces or wisdom teeth, our team checks your comfort throughout.',
        reassurance: 'You can raise your hand to pause anytime during treatment.',
        photoKey: 'heroChair',
        photoAlt: 'Modern dental treatment chair room at Lembah Sireh Dental Clinic',
      },
      {
        id: 'aftercare',
        step: '04',
        label: 'Aftercare',
        title: 'Simple guidance for home care',
        summary: 'Leave with straightforward advice tailored to your visit, plus clear guidance on when to return for follow-up or routine maintenance.',
        reassurance: 'Debit card & NFC payments accepted at the counter.',
        photoKey: 'scaling',
        photoAlt: 'Oral care display shelf inside Lembah Sireh Dental Clinic',
      },
    ],
  },
  bm: {
    eyebrow: 'Perjalanan Pesakit (Pratonton)',
    heading: 'Lawatan gigi anda, langkah demi langkah',
    lead: 'Tahu apa yang akan berlaku membantu hati rasa lebih tenang — lebih-lebih lagi jika sudah lama tidak buat pemeriksaan gigi.',
    cta: 'Mohon Slot Temujanji',
    stages: [
      {
        id: 'arrival',
        step: '01',
        label: 'Ketibaan',
        title: 'Sambutan tenang di KB Waterfront',
        summary: 'Daftar masuk di ruang menunggu Tingkat 1, bertentangan Lotus’s Kota Bharu. Ambil masa seketika sebelum berjumpa doktor.',
        reassurance: 'Maklumkan sahaja jika anda rasa gementar — kami sedia ikut keselesaan anda.',
        photoKey: 'heroLounge',
        photoAlt: 'Ruang menunggu di Klinik Gigi Lembah Sireh Kota Bharu',
      },
      {
        id: 'consultation',
        step: '02',
        label: 'Konsultasi',
        title: 'Penerangan jelas sebelum rawatan bermula',
        summary: 'Doktor mendengar aduan anda, memeriksa gigi dan gusi, serta menerangkan pilihan dengan bahasa mudah sebelum mencadangkan langkah seterusnya.',
        reassurance: 'Tiada tekanan — tanyalah seberapa banyak soalan yang anda perlukan.',
        photoKey: 'checkup',
        photoAlt: 'Tempat duduk ruang menunggu di Klinik Gigi Lembah Sireh',
      },
      {
        id: 'treatment',
        step: '03',
        label: 'Rawatan',
        title: 'Rawatan lembut dengan semakan berkala',
        summary: 'Sama ada cuci gigi, tampalan, atau konsultasi braces dan gigi bongsu, doktor sentiasa memastikan anda selesa sepanjang sesi.',
        reassurance: 'Anda boleh angkat tangan bila-bila masa jika mahu berehat seketika.',
        photoKey: 'heroChair',
        photoAlt: 'Bilik rawatan moden di Klinik Gigi Lembah Sireh',
      },
      {
        id: 'aftercare',
        step: '04',
        label: 'Penjagaan',
        title: 'Panduan mudah untuk penjagaan di rumah',
        summary: 'Pulang dengan nasihat ringkas mengikut rawatan anda serta panduan bila sesuai datang semula untuk susulan atau pemeriksaan berkala.',
        reassurance: 'Bayaran kad debit & NFC diterima di kaunter.',
        photoKey: 'scaling',
        photoAlt: 'Rak penjagaan oral di Klinik Gigi Lembah Sireh',
      },
    ],
  },
};

export function PatientJourneyPreview({
  lang,
  onOpenBooking,
}: {
  lang: Lang;
  onOpenBooking: (options?: BookingRequestOptions) => void;
}) {
  const copy = JOURNEY_COPY[lang];
  const [activeIndex, setActiveIndex] = useState(0);
  const current = copy.stages[activeIndex] ?? copy.stages[0];

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % copy.stages.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + copy.stages.length) % copy.stages.length);
    }
  };

  return (
    <section
      aria-label={copy.heading}
      className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
          {copy.eyebrow}
        </p>
        <h2 className="font-serif-editorial mt-3 text-[clamp(2rem,4vw,3.2rem)] leading-[1.06] text-[var(--ink)] text-balance">
          {copy.heading}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[var(--muted)]">{copy.lead}</p>
      </div>

      <div
        role="tablist"
        aria-label={copy.heading}
        onKeyDown={onTabKeyDown}
        className="mt-8 flex flex-wrap gap-2"
      >
        {copy.stages.map((stage, i) => {
          const active = i === activeIndex;
          return (
            <button
              key={stage.id}
              id={`journey-tab-${stage.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`journey-panel-${stage.id}`}
              onClick={() => setActiveIndex(i)}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition duration-200 cursor-pointer ${
                active
                  ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                  : 'border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--ink)] hover:border-[var(--brand-text)] hover:text-[var(--brand-text)]'
              }`}
            >
              <span className="opacity-75">{stage.step}</span>
              <span>{stage.label}</span>
            </button>
          );
        })}
      </div>

      <div
        key={`${lang}-${current.id}`}
        id={`journey-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`journey-tab-${current.id}`}
        className="panel-crossfade mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-6 sm:p-8 items-center"
      >
        <div className="md:col-span-7 space-y-4">
          <span className="inline-flex items-center rounded-full bg-[var(--surface-lavender)] px-3 py-1 text-xs font-bold tracking-[0.12em] text-[var(--brand-text)]">
            {current.step} · {current.label}
          </span>
          <h3 className="font-serif-editorial text-2xl sm:text-4xl leading-tight text-[var(--ink)]">
            {current.title}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-body)]">{current.summary}</p>
          <p className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender-soft)] px-4 py-3 text-xs sm:text-sm text-[var(--muted)]">
            {current.reassurance}
          </p>
          <div className="pt-1">
            <button type="button" onClick={() => onOpenBooking({ service: 'checkup' })} className="btn-indigo">
              <span>{copy.cta}</span>
              <ArrowRight size={15} className="arrow-right" />
            </button>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[4/3]">
            <ResponsivePhoto
              photo={PHOTOS[current.photoKey]}
              alt={current.photoAlt}
              sizes="(max-width: 767px) 92vw, 420px"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
