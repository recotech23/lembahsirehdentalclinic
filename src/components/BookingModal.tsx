import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Sparkles, X } from 'lucide-react';
import { COPY } from '../data/homeCopy';
import { trackConversionEvent } from '../lib/analytics';
import {
  BOOKING_LEAD_BUFFER_MIN,
  buildWhatsAppUrl,
  getUpcomingDays,
  TIME_SLOTS,
} from '../lib/clinic';
import type { DayInfo, Lang, ServiceId, UpcomingDay } from '../types/site';

export function BookingModal({
  open,
  onClose,
  initialService,
  initialContextNote,
  lang,
  dayInfo,
}: {
  open: boolean;
  onClose: () => void;
  initialService: ServiceId;
  initialContextNote?: string;
  lang: Lang;
  dayInfo: DayInfo;
}) {
  const t = COPY[lang];
  const upcomingDays = useMemo(() => getUpcomingDays(lang, dayInfo.minutes), [lang, dayInfo.minutes]);
  const firstOpenDayObj = useMemo(() => upcomingDays.find((d) => !d.isDisabled), [upcomingDays]);
  const firstOpenDay = firstOpenDayObj?.fullLabel ?? '';

  const [step, setStep] = useState<1 | 2>(1);
  const [stepDir, setStepDir] = useState<'forward' | 'back'>('forward');
  const [serviceId, setServiceId] = useState<ServiceId>(initialService);
  const [selectedDay, setSelectedDay] = useState<string>(firstOpenDay);
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[0].label);
  const [patientName, setPatientName] = useState('');
  const [nameError, setNameError] = useState(false);
  const [comfortNote, setComfortNote] = useState('');
  const [previewPayload, setPreviewPayload] = useState<{ message: string; url: string } | null>(null);
  const [mounted, setMounted] = useState(open);
  const [visualState, setVisualState] = useState<'open' | 'closed'>('closed');

  const isStagingSandbox = useMemo(() => {
    if (import.meta.env.VITE_STAGING_V2 === 'true') return true;
    if (typeof window === 'undefined') return false;
    const host = window.location.hostname.toLowerCase();
    return host.includes('staging') || host.includes('pages.dev') || host === 'localhost' || host === '127.0.0.1';
  }, []);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const selectedDayObj = useMemo(
    () => upcomingDays.find((d) => d.fullLabel === selectedDay) ?? firstOpenDayObj,
    [upcomingDays, selectedDay, firstOpenDayObj]
  );

  const isSlotDisabled = (slotMinutes: number, dayObj: UpcomingDay | undefined) => {
    if (!dayObj || !dayObj.isToday) return false;
    return slotMinutes <= dayInfo.minutes + BOOKING_LEAD_BUFFER_MIN;
  };

  // Smooth mount/exit lifecycle preserving focus restoration
  useEffect(() => {
    if (open) {
      setMounted(true);
      const frame = window.requestAnimationFrame(() => {
        setVisualState('open');
      });
      return () => window.cancelAnimationFrame(frame);
    }
    setVisualState('closed');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const exitTimer = window.setTimeout(() => setMounted(false), reduced ? 0 : 250);
    return () => window.clearTimeout(exitTimer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setServiceId(initialService);
    setStep(1);
    setStepDir('forward');
    setNameError(false);
    setPreviewPayload(null);
    setComfortNote(initialContextNote ?? '');
    const validDay = upcomingDays.find((d) => d.fullLabel === selectedDay && !d.isDisabled) ?? firstOpenDayObj;
    if (validDay && validDay.fullLabel !== selectedDay) {
      setSelectedDay(validDay.fullLabel);
    }
    const validSlot =
      TIME_SLOTS.find((s) => s.label === selectedTime && !isSlotDisabled(s.minutes, validDay)) ??
      TIME_SLOTS.find((s) => !isSlotDisabled(s.minutes, validDay)) ??
      TIME_SLOTS[0];
    if (validSlot && validSlot.label !== selectedTime) {
      setSelectedTime(validSlot.label);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialService, initialContextNote, firstOpenDay]);

  useEffect(() => {
    if (!open || !selectedDayObj) return;
    const currentSlot = TIME_SLOTS.find((s) => s.label === selectedTime);
    if (!currentSlot || isSlotDisabled(currentSlot.minutes, selectedDayObj)) {
      const nextValid = TIME_SLOTS.find((s) => !isSlotDisabled(s.minutes, selectedDayObj));
      if (nextValid) setSelectedTime(nextValid.label);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDay, open, dayInfo.minutes]);

  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      openerRef.current?.focus?.();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 2) {
      window.setTimeout(() => nameInputRef.current?.focus(), 60);
    }
  }, [open, step]);

  if (!mounted) return null;

  const chosenServiceTitle =
    t.services.items.find((item) => item.id === serviceId)?.title ?? t.services.items[0].title;

  const goToStep2 = () => {
    setStepDir('forward');
    setStep(2);
  };

  const goToStep1 = () => {
    setStepDir('back');
    setNameError(false);
    setStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }
    setNameError(false);

    const noteLine = comfortNote.trim()
      ? lang === 'bm'
        ? `\nNota: ${comfortNote.trim()}`
        : `\nNote: ${comfortNote.trim()}`
      : '';

    const message =
      lang === 'bm'
        ? `Salam Klinik Gigi Lembah Sireh, saya ingin membuat pertanyaan slot temujanji:\n\nNama: ${patientName.trim()}\nRawatan: ${chosenServiceTitle}\nHari pilihan: ${selectedDay}\nMasa pilihan: ${selectedTime}${noteLine}\n\nMohon maklumkan kekosongan slot. Terima kasih!`
        : `Hi Lembah Sireh Dental Clinic, I'd like to request an appointment slot:\n\nName: ${patientName.trim()}\nTreatment focus: ${chosenServiceTitle}\nPreferred day: ${selectedDay}\nPreferred time: ${selectedTime}${noteLine}\n\nPlease let me know if this slot is available. Thank you!`;

    trackConversionEvent('booking_request_click', 'booking_modal');
    const waUrl = buildWhatsAppUrl(message);

    // Experimental V2 staging safeguard: never dispatch unreviewed test inquiries directly to live clinic WhatsApp
    if (isStagingSandbox) {
      setPreviewPayload({ message, url: waUrl });
      return;
    }

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const hasDisabledTodaySlots =
    Boolean(selectedDayObj?.isToday) && TIME_SLOTS.some((s) => isSlotDisabled(s.minutes, selectedDayObj));

  return (
    <div
      data-state={visualState}
      className="modal-backdrop fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[var(--modal-backdrop)] p-0 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="modal-card theme-surface relative w-full max-w-xl max-h-[92svh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[var(--surface-white)] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 shadow-xl border border-[var(--hairline)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
              <Sparkles size={13} className="text-[var(--blush)]" aria-hidden="true" />
              {step === 1 ? t.modal.step1Label : t.modal.step2Label}
            </p>
            <h2 id="booking-modal-title" className="font-serif-editorial mt-1.5 text-3xl sm:text-4xl text-[var(--ink)]">
              {step === 1 ? t.modal.title1 : t.modal.title2}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] active:scale-95 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* GPU-composited Step Progress Bar */}
        <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-[var(--surface-lavender)]">
          <div
            className="modal-progress-fill h-full w-full rounded-full bg-[var(--indigo)]"
            style={{ transform: `scaleX(${previewPayload ? 1 : step === 1 ? 0.5 : 1})` }}
          />
        </div>

        {isStagingSandbox && (
          <div className="mt-4 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] px-4 py-2.5 text-[11px] leading-relaxed text-[var(--brand-text)]">
            {lang === 'bm'
              ? 'Pratonton Eksperimen V2 — Borang ini berjalan dalam mod sandbox dan tidak menghantar atau menyimpan data pesakit sebenar.'
              : 'Experimental V2 Staging Preview — This booking flow runs in preview mode and does not store patient data or trigger live clinic notifications.'}
          </div>
        )}

        {previewPayload ? (
          <div className="modal-step-forward mt-6 space-y-5">
            <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender)] p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                {lang === 'bm' ? 'Pratonton Mesej Pertanyaan (Mod Staging)' : 'Inquiry Preview Ready (Staging Mode)'}
              </p>
              <pre className="mt-2.5 whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-[var(--ink-body)]">
                {previewPayload.message}
              </pre>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setPreviewPayload(null);
                  onClose();
                }}
                className="btn-indigo flex-1"
              >
                <span>{lang === 'bm' ? 'Selesai Pratonton' : 'Done'}</span>
              </button>
              <a
                href={previewPayload.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex-1 !text-xs sm:!text-sm"
              >
                <span>{lang === 'bm' ? 'Buka Pautan WhatsApp' : 'Test WhatsApp Link'}</span>
                <ArrowUpRight size={15} className="arrow-diag" />
              </a>
            </div>
          </div>
        ) : step === 1 ? (
          <div key="step-1" className={`${stepDir === 'back' ? 'modal-step-back' : 'modal-step-forward'} mt-6 space-y-6`}>
            {/* Focus selector */}
            <div>
              <p className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                {t.modal.focusLabel}
              </p>
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {t.services.items.map((item) => {
                  const active = item.id === serviceId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setServiceId(item.id)}
                      aria-pressed={active}
                      className={`flex min-h-[46px] items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition duration-200 active:scale-[0.98] cursor-pointer ${
                        active
                          ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                          : 'border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] hover:border-[var(--brand-text)]'
                      }`}
                    >
                      <span>{item.title}</span>
                      {active && <Check size={15} className="flex-none text-[var(--check-on-active)]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Day selector (Tuesdays & ended today disabled) */}
            <div>
              <p className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                {t.modal.dayLabel}
              </p>
              <div className="mt-2.5 grid grid-cols-4 sm:grid-cols-7 gap-2">
                {upcomingDays.map((day) => {
                  const active = !day.isDisabled && selectedDay === day.fullLabel;
                  const subTag =
                    day.disabledReason === 'tuesday'
                      ? t.modal.closedShort
                      : day.disabledReason === 'ended'
                      ? t.modal.endedShort
                      : null;

                  return (
                    <button
                      key={day.key}
                      type="button"
                      disabled={day.isDisabled}
                      aria-pressed={active}
                      onClick={() => setSelectedDay(day.fullLabel)}
                      aria-label={subTag ? `${day.fullLabel} — ${subTag}` : day.fullLabel}
                      className={`flex min-h-[76px] flex-col items-center justify-center rounded-2xl border px-2 py-2.5 text-center transition duration-200 active:scale-[0.97] ${
                        day.isDisabled
                          ? 'cursor-not-allowed border-dashed border-[var(--hairline)] bg-[var(--canvas)] text-[var(--muted)]/65'
                          : active
                          ? 'cursor-pointer border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                          : 'cursor-pointer border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] hover:border-[var(--brand-text)]'
                      }`}
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wide opacity-80">
                        {day.shortDay}
                      </span>
                      <span className="mt-0.5 text-xs font-bold">{day.dateNum}</span>
                      {subTag && (
                        <span className="mt-0.5 text-[10px] font-semibold text-[var(--status-closed-text)]">{subTag}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time slot selector */}
            <div>
              <p className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                {t.modal.timeLabel}
              </p>
              <div className="mt-2.5 grid grid-cols-3 sm:grid-cols-6 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const disabled = isSlotDisabled(slot.minutes, selectedDayObj);
                  const active = !disabled && selectedTime === slot.label;
                  return (
                    <button
                      key={slot.label}
                      type="button"
                      disabled={disabled}
                      aria-pressed={active}
                      onClick={() => setSelectedTime(slot.label)}
                      className={`min-h-[44px] rounded-full border px-2 py-2 text-xs font-semibold transition duration-200 active:scale-[0.97] ${
                        disabled
                          ? 'cursor-not-allowed border-dashed border-[var(--hairline)] bg-[var(--canvas)] text-[var(--muted)]/50 line-through'
                          : active
                          ? 'cursor-pointer border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                          : 'cursor-pointer border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] hover:border-[var(--brand-text)]'
                      }`}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
              {hasDisabledTodaySlots && (
                <p className="mt-2 text-xs text-[var(--muted)]">{t.modal.pastSlotHint}</p>
              )}
            </div>

            <div className="pt-2">
              <button type="button" onClick={goToStep2} className="btn-indigo w-full">
                <span>{t.modal.nextBtn}</span>
                <ArrowRight size={16} className="arrow-right" />
              </button>
            </div>
          </div>
        ) : (
          <form
            key="step-2"
            onSubmit={handleSubmit}
            noValidate
            className={`${stepDir === 'forward' ? 'modal-step-forward' : 'modal-step-back'} mt-6 space-y-5`}
          >
            {/* Selected summary */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender)] px-4 py-3 text-sm">
              <div className="space-y-0.5">
                <div className="font-semibold text-[var(--brand-text)]">{chosenServiceTitle}</div>
                <div className="text-xs text-[var(--muted)]">
                  {selectedDay} · {selectedTime}
                </div>
              </div>
              <button
                type="button"
                onClick={goToStep1}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[var(--surface-white)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-text)] border border-[var(--hairline)] transition duration-200 hover:border-[var(--brand-text)] active:scale-95 cursor-pointer"
              >
                <ArrowLeft size={13} />
                {t.modal.backBtn}
              </button>
            </div>

            <div>
              <label htmlFor="booking-name" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                {t.modal.nameLabel} *
              </label>
              <input
                ref={nameInputRef}
                id="booking-name"
                type="text"
                required
                aria-invalid={nameError || undefined}
                aria-describedby={nameError ? 'booking-name-error' : undefined}
                value={patientName}
                onChange={(e) => {
                  setPatientName(e.target.value);
                  if (nameError && e.target.value.trim()) setNameError(false);
                }}
                placeholder={t.modal.namePlaceholder}
                className={`mt-2 w-full rounded-2xl border bg-[var(--canvas)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--subtle-text)] transition-colors duration-200 focus:outline-none ${
                  nameError
                    ? 'border-[var(--status-closed-text)] focus:border-[var(--status-closed-text)]'
                    : 'border-[var(--hairline-strong)] focus:border-[var(--brand-text)]'
                }`}
              />
              {nameError && (
                <p
                  id="booking-name-error"
                  role="alert"
                  className="quote-crossfade mt-1.5 text-xs font-medium text-[var(--status-closed-text)]"
                >
                  {lang === 'bm' ? 'Sila masukkan nama anda sebelum meneruskan.' : 'Please enter your name before continuing.'}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="booking-note" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                {t.modal.noteLabel}
              </label>
              <textarea
                id="booking-note"
                rows={2}
                value={comfortNote}
                onChange={(e) => setComfortNote(e.target.value)}
                placeholder={t.modal.notePlaceholder}
                className="mt-2 w-full rounded-2xl border border-[var(--hairline-strong)] bg-[var(--canvas)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--subtle-text)] focus:border-[var(--brand-text)] focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {t.modal.quickNotes.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setComfortNote(chip)}
                    className="min-h-[34px] rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] cursor-pointer"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <button type="submit" disabled={!patientName.trim()} className="btn-indigo w-full">
                <span>{t.modal.submitBtn}</span>
                <ArrowUpRight size={17} className="arrow-diag" />
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-[var(--muted)]">{t.modal.disclaimer}</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
