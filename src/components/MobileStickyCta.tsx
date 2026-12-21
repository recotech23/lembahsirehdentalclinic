import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, Calendar, Home, MapPin, MessageCircle, Sparkles, User, X } from 'lucide-react';
import { trackConversionEvent } from '../lib/analytics';
import { buildGeneralWhatsAppEnquiryUrl, CLINIC } from '../lib/clinic';
import { buildPath } from '../lib/routing';
import type { Lang, RouteId } from '../types/site';
import { WhatsAppIcon } from './WhatsAppIcon';

export function MobileStickyCta({
  lang,
  route,
  visible,
  onNavigate,
  onBookClick,
}: {
  lang: Lang;
  route: RouteId;
  visible: boolean;
  onNavigate: (href: string) => void;
  onBookClick: () => void;
}) {
  const isBm = lang === 'bm';
  const [sheetOpen, setSheetOpen] = useState(false);
  const contactTriggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible && sheetOpen) {
      setSheetOpen(false);
    }
  }, [visible, sheetOpen]);

  useEffect(() => {
    if (!sheetOpen) return;
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSheetOpen(false);
        window.requestAnimationFrame(() => contactTriggerRef.current?.focus());
        return;
      }
      if (e.key === 'Tab' && sheetRef.current) {
        const focusable = Array.from(
          sheetRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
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
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sheetOpen]);

  const closeSheet = (restoreFocus = true) => {
    setSheetOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => contactTriggerRef.current?.focus());
    }
  };

  const items: Array<{
    id: RouteId;
    label: string;
    href: string;
    isActive: boolean;
    Icon: typeof Home;
  }> = [
    {
      id: 'home',
      label: isBm ? 'Utama' : 'Home',
      href: buildPath('home', lang),
      isActive: route === 'home',
      Icon: Home,
    },
    {
      id: 'treatments',
      label: isBm ? 'Rawatan' : 'Treatments',
      href: buildPath('treatments', lang),
      isActive: route === 'treatments' || route === 'braces',
      Icon: Sparkles,
    },
    {
      id: 'guide',
      label: isBm ? 'Panduan' : 'Guide',
      href: buildPath('guide', lang),
      isActive: route === 'guide',
      Icon: BookOpen,
    },
    {
      id: 'dentist',
      label: isBm ? 'Doktor' : 'Dentist',
      href: buildPath('dentist', lang),
      isActive: route === 'dentist',
      Icon: User,
    },
  ];

  const whatsAppHref = buildGeneralWhatsAppEnquiryUrl(lang);

  return (
    <>
      {/* Accessible Contact Bottom Sheet */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[var(--modal-backdrop)] backdrop-blur-xs md:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-contact-sheet-title"
          onClick={() => closeSheet(true)}
        >
          <div
            ref={sheetRef}
            onClick={(e) => e.stopPropagation()}
            className="gentle-swap w-full max-w-md rounded-t-3xl border-t border-x border-[var(--hairline)] bg-[var(--surface-white)] px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 pb-4 hairline-b">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                  {isBm ? 'Klinik Gigi Lembah Sireh' : 'Lembah Sireh Dental Clinic'}
                </p>
                <h2
                  id="mobile-contact-sheet-title"
                  className="font-serif-editorial mt-0.5 text-2xl text-[var(--ink)]"
                >
                  {isBm ? 'Bagaimana kami boleh bantu?' : 'How can we help today?'}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => closeSheet(true)}
                aria-label={isBm ? 'Tutup menu hubungi' : 'Close contact options'}
                className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] cursor-pointer"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {/* 1. Direct WhatsApp Enquiry (no form) */}
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackConversionEvent('whatsapp_enquiry_click', 'mobile_contact_sheet');
                  closeSheet(false);
                }}
                className="flex min-h-[58px] w-full items-center justify-between gap-3 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] px-4 py-3 text-left transition hover:border-[var(--brand-text)]"
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[var(--surface-white)] text-[var(--brand-text)] border border-[var(--hairline)]">
                    <WhatsAppIcon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[var(--ink)]">
                      {isBm ? 'Tanya di WhatsApp' : 'Chat on WhatsApp'}
                    </span>
                    <span className="block text-xs text-[var(--muted)]">
                      {isBm ? 'Pertanyaan pantas tanpa isi borang' : 'Quick general enquiry — no form needed'}
                    </span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="flex-none text-[var(--brand-text)]" aria-hidden="true" />
              </a>

              {/* 2. Structured Appointment Booking Modal */}
              <button
                type="button"
                onClick={() => {
                  closeSheet(false);
                  onBookClick();
                }}
                className="flex min-h-[58px] w-full items-center justify-between gap-3 rounded-2xl border border-[var(--indigo)] bg-[var(--indigo)] px-4 py-3 text-left text-[var(--indigo-fg)] shadow-[var(--cta-shadow)] cursor-pointer active:scale-[0.99] transition-transform"
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white/15">
                    <Calendar size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">
                      {isBm ? 'Tempah Temujanji' : 'Book an Appointment'}
                    </span>
                    <span className="block text-xs opacity-85">
                      {isBm ? 'Pilih rawatan, hari & masa pilihan' : 'Choose treatment, preferred day & time'}
                    </span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="flex-none" aria-hidden="true" />
              </button>

              {/* 3. Verified Clinic Map Directions */}
              <a
                href={CLINIC.maps}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackConversionEvent('directions_click', 'mobile_contact_sheet');
                  closeSheet(false);
                }}
                className="flex min-h-[58px] w-full items-center justify-between gap-3 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--canvas)] px-4 py-3 text-left transition hover:border-[var(--brand-text)]"
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[var(--surface-lavender)] text-[var(--brand-text)]">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[var(--ink)]">
                      {isBm ? 'Arah Google Maps' : 'Get Directions'}
                    </span>
                    <span className="block text-xs text-[var(--muted)]">
                      KB Waterfront, Kota Bharu
                    </span>
                  </span>
                </span>
                <ArrowUpRight size={16} className="flex-none text-[var(--brand-text)]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 5-Item Mobile Bottom Navigation (Home / Treatments / Guide / Dentist / Contact) */}
      <nav
        aria-label={isBm ? 'Navigasi bawah mudah alih' : 'Mobile bottom navigation'}
        data-shown={visible && !sheetOpen ? 'true' : 'false'}
        aria-hidden={!visible || sheetOpen}
        inert={!visible || sheetOpen}
        className="mobile-sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-[var(--hairline-strong)] bg-[var(--dock-bg)] pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 items-center px-1.5 py-1.5">
          {items.map(({ id, label, href, isActive, Icon }) => (
            <a
              key={id}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                setSheetOpen(false);
                onNavigate(href);
              }}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-semibold transition-colors duration-150 ${
                isActive
                  ? 'text-[var(--brand-text)]'
                  : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
              }`}
            >
              <span
                className={`inline-flex h-6 w-10 items-center justify-center rounded-full transition-colors duration-150 ${
                  isActive ? 'bg-[var(--surface-lavender)]' : ''
                }`}
              >
                <Icon size={17} strokeWidth={isActive ? 2.2 : 1.75} aria-hidden="true" />
              </span>
              <span className="truncate">{label}</span>
            </a>
          ))}

          <button
            ref={contactTriggerRef}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            onClick={() => setSheetOpen(true)}
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-semibold text-[var(--brand-text)] cursor-pointer active:scale-95 transition-transform"
          >
            <span className="inline-flex h-7 w-11 items-center justify-center rounded-full bg-[var(--indigo)] text-[var(--indigo-fg)] shadow-xs">
              <MessageCircle size={15} strokeWidth={2} aria-hidden="true" />
            </span>
            <span>{isBm ? 'Hubungi' : 'Contact'}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
