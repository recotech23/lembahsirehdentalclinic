import { COPY } from '../data/homeCopy';
import { CLINIC } from '../lib/clinic';
import { buildPath, getEquivalentLangPath } from '../lib/routing';
import type { Lang, RouteId } from '../types/site';

export function SiteFooter({
  lang,
  route,
  onNavigate,
  onSwitchLang,
}: {
  lang: Lang;
  route: RouteId;
  onNavigate: (href: string) => void;
  onSwitchLang: (next: Lang) => void;
}) {
  const t = COPY[lang];
  const altLang: Lang = lang === 'en' ? 'bm' : 'en';
  const altHref = getEquivalentLangPath(route, altLang);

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

          {/* Connect & Language */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              {t.nav.footerConnectHeading}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-semibold text-[var(--brand-text)]">
              <a
                href={altHref}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onSwitchLang(altLang);
                }}
                className="hover:underline"
              >
                {t.nav.altLangLabel}
              </a>
              <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">
                Instagram
              </a>
              <a href={CLINIC.tiktok} target="_blank" rel="noopener noreferrer" className="hover:underline">
                TikTok
              </a>
              <a href={CLINIC.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline">
                Facebook
              </a>
              <a href={CLINIC.maps} target="_blank" rel="noopener noreferrer" className="hover:underline">
                Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
