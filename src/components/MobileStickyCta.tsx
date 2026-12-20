import { useEffect, useState } from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { COPY } from '../data/homeCopy';
import { CLINIC } from '../lib/clinic';
import type { Lang, RouteId } from '../types/site';

export function MobileStickyCta({
  lang,
  route,
  visible,
  ctaLabel,
  onBookClick,
}: {
  lang: Lang;
  route?: RouteId;
  visible: boolean;
  ctaLabel?: string;
  onBookClick: () => void;
}) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const heroBtn = document.querySelector('#hero .btn-indigo, main section:first-of-type .btn-indigo');
    if (heroBtn && 'IntersectionObserver' in window) {
      const checkInitial = () => {
        const rect = heroBtn.getBoundingClientRect();
        setPastHero(rect.bottom < 0);
      };
      checkInitial();
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
        },
        { threshold: 0 }
      );
      observer.observe(heroBtn);
      return () => observer.disconnect();
    }

    const onScroll = () => setPastHero(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route, lang]);

  const shown = visible && pastHero;
  const label = ctaLabel ?? COPY[lang].nav.book;
  const callLabel = lang === 'bm' ? 'Hubungi' : 'Call';

  return (
    <div
      data-shown={shown ? 'true' : 'false'}
      aria-hidden={!shown}
      inert={!shown}
      className="mobile-sticky-cta fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 md:hidden"
    >
      <div className="mx-auto flex max-w-sm items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--dock-bg)] p-1.5 shadow-[var(--dock-shadow)] backdrop-blur-sm">
        <a
          href={CLINIC.phoneHref}
          aria-label={lang === 'bm' ? `Hubungi klinik ${CLINIC.phoneDisplay}` : `Call clinic ${CLINIC.phoneDisplay}`}
          className="inline-flex h-11 flex-none items-center justify-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] px-4 text-xs font-semibold text-[var(--brand-text)] transition duration-200 hover:border-[var(--brand-text)] active:scale-95"
        >
          <Phone size={15} aria-hidden="true" />
          <span>{callLabel}</span>
        </a>
        <button type="button" onClick={onBookClick} className="btn-indigo flex-1 !min-h-[44px] !text-sm">
          <span>{label}</span>
          <ArrowUpRight size={16} className="arrow-diag" />
        </button>
      </div>
    </div>
  );
}
