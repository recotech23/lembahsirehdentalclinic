import { COPY } from '../data/homeCopy';
import { CLINIC } from '../lib/clinic';
import { buildPath } from '../lib/routing';
import type { Lang, RouteId } from '../types/site';

export function SiteFooter({
  lang,
  onNavigate,
}: {
  lang: Lang;
  route?: RouteId;
  onNavigate: (href: string) => void;
  onSwitchLang?: (next: Lang) => void;
}) {
  const t = COPY[lang];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="hairline-t bg-[var(--canvas)] pt-12 pb-28 md:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <a
              href={buildPath('home', lang)}
              onClick={(e) => handleLinkClick(e, buildPath('home', lang))}
              className="self-start"
              aria-label={CLINIC.name}
            >
              <picture className="brand-logo-light block">
                <source type="image/webp" srcSet="/images/opt/logo-stacked.webp" />
                <img
                  src="/logo-stacked.png"
                  alt="Lembah Sireh Dental Clinic"
                  className="h-16 sm:h-20 w-auto"
                  width={100}
                  height={80}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <img
                src="/images/opt/logo-stacked-dark.webp"
                alt="Lembah Sireh Dental Clinic"
                className="brand-logo-dark h-16 sm:h-20 w-auto"
                width={100}
                height={80}
                loading="lazy"
                decoding="async"
              />
            </a>
            <p className="text-xs leading-relaxed text-[var(--subtle-text)]">
              {CLINIC.name} ({CLINIC.localName}) · KB Waterfront, Kota Bharu, Kelantan
            </p>
            <p className="text-xs text-[var(--subtle-text)]">
              Mon & Wed–Sun 9:30 AM – 6:00 PM · Closed Tuesdays ·{' '}
              <a href={CLINIC.phoneHref} className="font-semibold text-[var(--brand-text)] hover:underline">
                {CLINIC.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Pages */}
          <div className="md:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              {t.nav.footerPagesHeading}
            </p>
            <ul className="mt-3 space-y-2.5 text-xs font-semibold text-[var(--brand-text)]">
              <li>
                <a
                  href={buildPath('home', lang)}
                  onClick={(e) => handleLinkClick(e, buildPath('home', lang))}
                  className="hover:underline"
                >
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a
                  href={buildPath('treatments', lang)}
                  onClick={(e) => handleLinkClick(e, buildPath('treatments', lang))}
                  className="hover:underline"
                >
                  {t.nav.treatments}
                </a>
              </li>
              <li>
                <a
                  href={buildPath('braces', lang)}
                  onClick={(e) => handleLinkClick(e, buildPath('braces', lang))}
                  className="hover:underline"
                >
                  {t.nav.bracesDetailLink}
                </a>
              </li>
              <li>
                <a
                  href={buildPath('about', lang)}
                  onClick={(e) => handleLinkClick(e, buildPath('about', lang))}
                  className="hover:underline"
                >
                  {t.nav.about}
                </a>
              </li>
            </ul>
          </div>

          {/* Patient Resources */}
          <div className="md:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              {lang === 'bm' ? 'Maklumat Klinik' : 'Clinic & Care'}
            </p>
            <ul className="mt-3 space-y-2.5 text-xs font-semibold text-[var(--brand-text)]">
              <li>
                <a
                  href={buildPath('guide', lang)}
                  onClick={(e) => handleLinkClick(e, buildPath('guide', lang))}
                  className="hover:underline"
                >
                  {lang === 'bm' ? 'Panduan Pesakit & Soalan Lazim' : 'Patient Guide & FAQ'}
                </a>
              </li>
              <li>
                <a
                  href={buildPath('dentist', lang)}
                  onClick={(e) => handleLinkClick(e, buildPath('dentist', lang))}
                  className="hover:underline"
                >
                  {lang === 'bm' ? 'Dr. Yinnie Goh (Doktor Kami)' : 'Dr. Yinnie Goh (Our Dentist)'}
                </a>
              </li>
              <li>
                <a
                  href={buildPath('contact', lang)}
                  onClick={(e) => handleLinkClick(e, buildPath('contact', lang))}
                  className="hover:underline"
                >
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Connect — Official Social Media Icons */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              {t.nav.footerConnectHeading}
            </p>
            <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
              {/* Instagram */}
              <a
                href={CLINIC.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-text)] hover:bg-[var(--surface-lavender)] active:scale-95"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href={CLINIC.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                title="TikTok"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-text)] hover:bg-[var(--surface-lavender)] active:scale-95"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href={CLINIC.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-text)] hover:bg-[var(--surface-lavender)] active:scale-95"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* Google Maps */}
              <a
                href={CLINIC.maps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                title="Google Maps"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-text)] hover:bg-[var(--surface-lavender)] active:scale-95"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
