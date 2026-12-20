import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { buildPath } from '../../lib/routing';
import type { BookingRequestOptions, Lang, ServiceId } from '../../types/site';

interface FinderOption {
  id: string;
  label: string;
  serviceId: ServiceId;
  summary: string;
  primaryCta: string;
  guideHref?: string;
  guideLabel?: string;
}

const FINDER_COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    question: string;
    disclaimer: string;
    options: FinderOption[];
  }
> = {
  en: {
    eyebrow: 'Treatment Finder (Preview)',
    heading: 'Not sure where to start?',
    question: 'What brings you in today?',
    disclaimer: 'This guide only helps you navigate our clinic services. It does not diagnose medical conditions, guarantee treatment suitability, or replace an in-person dental examination.',
    options: [
      {
        id: 'clean',
        label: 'I’d like to get my teeth cleaned.',
        serviceId: 'scaling',
        summary: 'Scaling & Polishing focuses on gentle tartar removal, gum health checks, and practical home care tips.',
        primaryCta: 'Request Scaling Inquiry',
      },
      {
        id: 'braces',
        label: 'I’m interested in braces.',
        serviceId: 'braces',
        summary: 'Start with a bite assessment and plain-language overview of orthodontic options and monthly visit rhythm.',
        primaryCta: 'Request Braces Consultation',
        guideHref: buildPath('braces', 'en'),
        guideLabel: 'Read Braces Guide',
      },
      {
        id: 'pain',
        label: 'I have tooth pain or discomfort.',
        serviceId: 'wisdom',
        summary: 'A dentist will need to examine the area directly to find the cause — we can note your discomfort in your appointment inquiry.',
        primaryCta: 'Request Assessment Slot',
      },
      {
        id: 'unsure',
        label: 'I’m not sure. I’d like to speak to a dentist.',
        serviceId: 'checkup',
        summary: 'A routine check-up gives you unhurried time to share your questions and review your dental health clearly.',
        primaryCta: 'Request General Check-Up',
      },
    ],
  },
  bm: {
    eyebrow: 'Panduan Rawatan (Pratonton)',
    heading: 'Kurang pasti nak mula dari mana?',
    question: 'Apa yang membawa anda ke klinik hari ini?',
    disclaimer: 'Panduan ini hanya membantu anda memilih halaman atau pertanyaan rawatan. Ia bukan diagnosis perubatan, tidak menjamin kesesuaian rawatan, dan tidak menggantikan pemeriksaan doktor gigi.',
    options: [
      {
        id: 'clean',
        label: 'Saya nak cuci gigi (scaling).',
        serviceId: 'scaling',
        summary: 'Cuci Gigi & Polish menumpukan pada pembuangan karang gigi yang lembut, semakan gusi, dan tip penjagaan di rumah.',
        primaryCta: 'Mohon Slot Cuci Gigi',
      },
      {
        id: 'braces',
        label: 'Saya berminat nak buat braces.',
        serviceId: 'braces',
        summary: 'Mulakan dengan semakan susunan gigi serta penerangan pilihan pendakap gigi dan jadual susulan bulanan.',
        primaryCta: 'Mohon Konsultasi Braces',
        guideHref: buildPath('braces', 'bm'),
        guideLabel: 'Baca Panduan Braces',
      },
      {
        id: 'pain',
        label: 'Saya ada sakit gigi atau rasa tak selesa.',
        serviceId: 'wisdom',
        summary: 'Doktor perlu memeriksa bahagian berkenaan secara langsung — anda boleh catat rasa tak selesa dalam pertanyaan temujanji.',
        primaryCta: 'Mohon Slot Pemeriksaan',
      },
      {
        id: 'unsure',
        label: 'Saya tak pasti. Saya nak berbincang dengan doktor.',
        serviceId: 'checkup',
        summary: 'Pemeriksaan biasa memberi ruang tenang untuk berkongsi soalan dan menilai kesihatan gigi anda dengan jelas.',
        primaryCta: 'Mohon Check-Up Biasa',
      },
    ],
  },
};

export function TreatmentFinderPreview({
  lang,
  onOpenBooking,
  onNavigate,
}: {
  lang: Lang;
  onOpenBooking: (options?: BookingRequestOptions) => void;
  onNavigate?: (href: string) => void;
}) {
  const copy = FINDER_COPY[lang];
  const [selectedId, setSelectedId] = useState<string>(copy.options[0].id);
  const selected = copy.options.find((opt) => opt.id === selectedId) ?? copy.options[0];

  return (
    <section aria-label={copy.question} className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-24">
      <div className="rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-6 sm:p-10">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
          {copy.eyebrow}
        </p>
        <h2 className="font-serif-editorial mt-3 text-[clamp(2rem,4vw,3rem)] leading-[1.08] text-[var(--ink)]">
          {copy.heading}
        </h2>
        <p className="mt-2 text-sm sm:text-base font-medium text-[var(--muted)]">{copy.question}</p>

        <div role="radiogroup" aria-label={copy.question} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {copy.options.map((opt) => {
            const active = opt.id === selected.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelectedId(opt.id)}
                className={`min-h-[54px] rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition duration-200 active:scale-[0.98] cursor-pointer ${
                  active
                    ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                    : 'border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] hover:border-[var(--brand-text)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div
          key={`${lang}-${selected.id}`}
          className="quote-crossfade mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender-soft)] p-5 sm:p-6 space-y-4"
        >
          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-body)]">{selected.summary}</p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenBooking({ service: selected.serviceId })}
              className="btn-indigo"
            >
              <span>{selected.primaryCta}</span>
              <ArrowUpRight size={16} className="arrow-diag" />
            </button>

            {selected.guideHref && selected.guideLabel && (
              <a
                href={selected.guideHref}
                onClick={(e) => {
                  if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate(selected.guideHref!);
                }}
                className="btn-outline"
              >
                <span>{selected.guideLabel}</span>
                <ArrowRight size={15} className="arrow-right" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[var(--subtle-text)]">{copy.disclaimer}</p>
      </div>
    </section>
  );
}
