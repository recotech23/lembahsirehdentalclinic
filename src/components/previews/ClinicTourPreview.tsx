import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { ResponsivePhoto } from '../ResponsivePhoto';
import { PHOTOS } from '../../lib/clinic';
import type { Lang } from '../../types/site';

interface TourItem {
  id: string;
  category: 'reception' | 'treatment' | 'facilities';
  title: string;
  caption: string;
  photoKey: keyof typeof PHOTOS;
  alt: string;
}

const TOUR_COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    lead: string;
    missingNote: string;
    categories: Array<{ id: 'all' | 'reception' | 'treatment' | 'facilities'; label: string }>;
    items: TourItem[];
  }
> = {
  en: {
    eyebrow: 'Clinic Tour (Preview)',
    heading: 'Look inside our clinic before you visit',
    lead: 'Authentic photographs from Lembah Sireh Dental Clinic at KB Waterfront, Kota Bharu.',
    missingNote: 'Note for client review: Authentic "Parking & Entrance" photographs are not yet supplied and are intentionally omitted.',
    categories: [
      { id: 'all', label: 'All Spaces' },
      { id: 'reception', label: 'Reception' },
      { id: 'treatment', label: 'Treatment Room' },
      { id: 'facilities', label: 'Facilities' },
    ],
    items: [
      {
        id: 'lounge',
        category: 'reception',
        title: 'Reception Lounge',
        caption: 'Illuminated clinic logo wall and check-in space on Tingkat 1.',
        photoKey: 'heroLounge',
        alt: 'Reception lounge with illuminated logo wall at Lembah Sireh Dental Clinic',
      },
      {
        id: 'seating',
        category: 'reception',
        title: 'Waiting Area Seating',
        caption: 'Comfortable seating designed to feel calm before your appointment.',
        photoKey: 'checkup',
        alt: 'Waiting area seating inside Lembah Sireh Dental Clinic',
      },
      {
        id: 'chair',
        category: 'treatment',
        title: 'Dental Treatment Room',
        caption: 'Bright, tidy clinical room for routine care, scaling, and consultations.',
        photoKey: 'heroChair',
        alt: 'Dental treatment chair room at Lembah Sireh Dental Clinic',
      },
      {
        id: 'xray',
        category: 'facilities',
        title: 'On-Site Digital X-Ray Room',
        caption: 'Imaging room available for braces and wisdom tooth assessments.',
        photoKey: 'wisdom',
        alt: 'On-site digital dental X-ray room at Lembah Sireh Dental Clinic',
      },
      {
        id: 'shelf',
        category: 'facilities',
        title: 'Oral Care Display & Credentials',
        caption: 'Everyday oral care essentials displayed near the clinical area.',
        photoKey: 'scaling',
        alt: 'Oral care display shelf and credentials at Lembah Sireh Dental Clinic',
      },
    ],
  },
  bm: {
    eyebrow: 'Lawatan Klinik (Pratonton)',
    heading: 'Lihat suasana klinik sebelum anda datang',
    lead: 'Gambar sebenar di dalam Klinik Gigi Lembah Sireh di KB Waterfront, Kota Bharu.',
    missingNote: 'Nota semakan klien: Gambar sebenar "Parkir & Pintu Masuk" belum dibekalkan dan tidak direka.',
    categories: [
      { id: 'all', label: 'Semua Ruang' },
      { id: 'reception', label: 'Ruang Menunggu' },
      { id: 'treatment', label: 'Bilik Rawatan' },
      { id: 'facilities', label: 'Kemudahan' },
    ],
    items: [
      {
        id: 'lounge',
        category: 'reception',
        title: 'Ruang Sambutan',
        caption: 'Dinding logo klinik dan ruang daftar masuk di Tingkat 1.',
        photoKey: 'heroLounge',
        alt: 'Ruang menunggu dengan dinding logo di Klinik Gigi Lembah Sireh',
      },
      {
        id: 'seating',
        category: 'reception',
        title: 'Tempat Duduk Menunggu',
        caption: 'Suasana selesa dan tenang sementara menunggu giliran.',
        photoKey: 'checkup',
        alt: 'Tempat duduk ruang menunggu di Klinik Gigi Lembah Sireh',
      },
      {
        id: 'chair',
        category: 'treatment',
        title: 'Bilik Rawatan Pergigian',
        caption: 'Bilik rawatan cerah dan kemas untuk pemeriksaan, cuci gigi, dan konsultasi.',
        photoKey: 'heroChair',
        alt: 'Bilik kerusi rawatan di Klinik Gigi Lembah Sireh',
      },
      {
        id: 'xray',
        category: 'facilities',
        title: 'Bilik X-Ray Digital',
        caption: 'Kemudahan pengimejan di klinik untuk semakan braces dan gigi bongsu.',
        photoKey: 'wisdom',
        alt: 'Bilik X-ray digital di Klinik Gigi Lembah Sireh',
      },
      {
        id: 'shelf',
        category: 'facilities',
        title: 'Rak Penjagaan Oral & Sijil',
        caption: 'Barangan penjagaan mulut harian berhampiran kawasan klinikal.',
        photoKey: 'scaling',
        alt: 'Rak penjagaan oral dan sijil klinikal di Klinik Gigi Lembah Sireh',
      },
    ],
  },
};

export function ClinicTourPreview({ lang }: { lang: Lang }) {
  const copy = TOUR_COPY[lang];
  const [category, setCategory] = useState<'all' | 'reception' | 'treatment' | 'facilities'>('all');
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const expandBtnRef = useRef<HTMLButtonElement>(null);

  const filtered = category === 'all' ? copy.items : copy.items.filter((item) => item.category === category);
  const active = filtered[index % filtered.length] ?? filtered[0];

  useEffect(() => {
    setIndex(0);
  }, [category, lang]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        expandBtnRef.current?.focus();
      } else if (e.key === 'ArrowRight') {
        setIndex((p) => (p + 1) % filtered.length);
      } else if (e.key === 'ArrowLeft') {
        setIndex((p) => (p - 1 + filtered.length) % filtered.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, filtered.length]);

  const goPrev = () => setIndex((p) => (p - 1 + filtered.length) % filtered.length);
  const goNext = () => setIndex((p) => (p + 1) % filtered.length);

  return (
    <section aria-label={copy.heading} className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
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

        <div role="tablist" aria-label="Filter clinic spaces" className="flex flex-wrap gap-2">
          {copy.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              onClick={() => setCategory(cat.id)}
              className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-semibold transition duration-200 cursor-pointer ${
                category === cat.id
                  ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                  : 'border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--ink)] hover:border-[var(--brand-text)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="mt-8 overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)]"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const delta = (e.changedTouches[0]?.clientX ?? touchStartXRef.current) - touchStartXRef.current;
            touchStartXRef.current = null;
            if (Math.abs(delta) < 40) return;
            if (delta < 0) goNext();
            else goPrev();
          }}
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-[var(--surface-lavender)]">
            <div key={active.id} className="quote-crossfade h-full w-full">
              <ResponsivePhoto
                photo={PHOTOS[active.photoKey]}
                alt={active.alt}
                sizes="(max-width: 767px) 94vw, 1100px"
                className="h-full w-full object-cover"
              />
            </div>

            <button
              ref={expandBtnRef}
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={lang === 'bm' ? 'Besarkan gambar' : 'Expand photo'}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--header-bg)] text-[var(--ink)] backdrop-blur-sm transition duration-200 hover:border-[var(--brand-text)] cursor-pointer"
            >
              <Maximize2 size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6">
            <div>
              <h3 className="font-serif-editorial text-2xl text-[var(--ink)]">{active.title}</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{active.caption}</p>
            </div>

            <div className="flex items-center gap-2 flex-none">
              <button
                type="button"
                onClick={goPrev}
                aria-label={lang === 'bm' ? 'Gambar sebelumnya' : 'Previous photo'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] transition hover:border-[var(--brand-text)] cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="min-w-[44px] text-center text-xs font-semibold text-[var(--muted)]">
                {index + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label={lang === 'bm' ? 'Gambar seterusnya' : 'Next photo'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] transition hover:border-[var(--brand-text)] cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-[var(--subtle-text)]">{copy.missingNote}</p>

      {lightboxOpen && active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => {
            setLightboxOpen(false);
            expandBtnRef.current?.focus();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--modal-backdrop)] p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] shadow-xl"
          >
            <ResponsivePhoto
              photo={PHOTOS[active.photoKey]}
              alt={active.alt}
              sizes="95vw"
              className="max-h-[75vh] w-full object-contain bg-[var(--surface-lavender)]"
            />
            <div className="flex items-center justify-between gap-4 p-4">
              <div>
                <div className="font-semibold text-sm text-[var(--ink)]">{active.title}</div>
                <div className="text-xs text-[var(--muted)]">{active.caption}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  expandBtnRef.current?.focus();
                }}
                aria-label={lang === 'bm' ? 'Tutup pratonton gambar' : 'Close photo preview'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
