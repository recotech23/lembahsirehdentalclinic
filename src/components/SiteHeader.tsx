import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { COPY } from '../data/homeCopy';
import { CLINIC } from '../lib/clinic';
import { buildPath } from '../lib/routing';
import type { Lang, RouteId, Theme } from '../types/site';

interface NavLinkItem {
  id: 'home' | 'about' | 'treatments' | 'faq' | 'contact';
  label: string;
  href: string;
  isActive: boolean;
  isCurrentPage: boolean;
}

export function SiteHeader({
  lang,
  route,
  theme,
  mobileMenuOpen,
  setMobileMenuOpen,
  onToggleTheme,
  onSwitchLang,
  onNavigate,
  onBookClick,
}: {
  lang: Lang;
  route: RouteId;
  theme: Theme;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  onToggleTheme: () => void;
  onSwitchLang: (next: Lang) => void;
  onNavigate: (href: string) => void;
  onBookClick: () => void;
}) {
  const t = COPY[lang];
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<'home' | 'treatments' | 'faq' | 'contact'>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (route !== 'home') return;
    const sectionIds: Array<{ id: string; navId: 'treatments' | 'faq' | 'contact' }> = [
      { id: 'treatments', navId: 'treatments' },
      { id: 'faq', navId: 'faq' },
      { id: 'visit', navId: 'contact' },
    ];

    const computeActive = () => {
      const marker = window.scrollY + 180;
      let current: 'home' | 'treatments' | 'faq' | 'contact' = 'home';
      for (const s of sectionIds) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= marker) {
          current = s.navId;
        }
      }
      setActiveSection(current);
    };

    computeActive();
    window.addEventListener('scroll', computeActive, { passive: true });
    window.addEventListener('resize', computeActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', computeActive);
      window.removeEventListener('resize', computeActive);
    };
  }, [route, lang]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const homeHref = buildPath('home', lang);
  const aboutHref = buildPath('about', lang);
  const treatmentsHref = buildPath('home', lang, 'treatments');
  const faqHref = buildPath('home', lang, 'faq');
  const contactHref = buildPath('home', lang, 'visit');

  const navItems: NavLinkItem[] = [
    {
      id: 'home',
      label: t.nav.home,
      href: homeHref,
      isActive: route === 'home' && activeSection === 'home',
      isCurrentPage: route === 'home',
    },
    {
      id: 'about',
      label: t.nav.about,
      href: aboutHref,
      isActive: route === 'about' || route === 'dentist',
      isCurrentPage: route === 'about',
    },
    {
      id: 'treatments',
      label: t.nav.treatments,
      href: treatmentsHref,
      isActive: route === 'braces' || (route === 'home' && activeSection === 'treatments'),
      isCurrentPage: false,
    },
    {
      id: 'faq',
      label: t.nav.faq,
      href: faqHref,
      isActive: route === 'home' && activeSection === 'faq',
      isCurrentPage: false,
    },
    {
      id: 'contact',
      label: t.nav.contact,
      href: contactHref,
      isActive: route === 'home' && activeSection === 'contact',
      isCurrentPage: false,
    },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header
      data-scrolled={scrolled ? 'true' : undefined}
      className="site-header sticky top-0 z-40 border-b border-[var(--hairline)] bg-[var(--header-bg)] backdrop-blur-sm"
    >
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-2 sm:gap-4 px-4 sm:px-8">
        <a
          href={homeHref}
          onClick={(e) => handleLinkClick(e, homeHref)}
          className="flex items-center py-1 flex-none"
          aria-label={CLINIC.name}
        >
          <picture className="brand-logo-light">
            <source type="image/webp" srcSet="/images/opt/logo-horizontal.webp" />
            <img
              src="/logo-horizontal.png"
              alt="Lembah Sireh Dental Clinic"
              className="h-8 sm:h-11 w-auto"
              width={182}
              height={44}
              decoding="async"
            />
          </picture>
          <img
            src="/images/opt/logo-horizontal-dark.webp"
            alt="Lembah Sireh Dental Clinic"
            className="brand-logo-dark h-8 sm:h-11 w-auto"
            width={182}
            height={44}
            decoding="async"
          />
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={item.isCurrentPage ? 'page' : undefined}
              data-active={item.isActive ? 'true' : 'false'}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`nav-link relative py-1 transition-colors duration-200 ${
                item.isActive
                  ? 'font-semibold text-[var(--brand-text)]'
                  : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className="nav-underline absolute inset-x-0 -bottom-1 mx-auto h-0.5 w-4 rounded-full bg-[var(--blush)]"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 flex-none">
          {/* Night / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? t.nav.lightModeLabel : t.nav.darkModeLabel}
            title={theme === 'dark' ? t.nav.lightModeLabel : t.nav.darkModeLabel}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)] transition duration-200 hover:border-[var(--brand-text)] hover:bg-[var(--surface-lavender)] cursor-pointer"
          >
            <span key={theme} className="theme-icon-swap">
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </span>
          </button>

          {/* EN | BM Pill Switch */}
          <div
            className="inline-flex items-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onSwitchLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[32px] sm:min-h-[34px] rounded-full px-2.5 sm:px-3 py-1 text-xs font-bold tracking-wide transition duration-200 cursor-pointer ${
                lang === 'en' ? 'bg-[var(--indigo)] text-[var(--indigo-fg)]' : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onSwitchLang('bm')}
              aria-pressed={lang === 'bm'}
              className={`min-h-[32px] sm:min-h-[34px] rounded-full px-2.5 sm:px-3 py-1 text-xs font-bold tracking-wide transition duration-200 cursor-pointer ${
                lang === 'bm' ? 'bg-[var(--indigo)] text-[var(--indigo-fg)]' : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
              }`}
            >
              BM
            </button>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="btn-indigo hidden sm:inline-flex !min-h-[42px] !px-5 !py-2 !text-xs whitespace-nowrap"
          >
            <span>{t.nav.book}</span>
            <ArrowUpRight size={15} className="arrow-diag" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)] transition duration-200 hover:border-[var(--brand-text)] hover:bg-[var(--surface-lavender)] active:scale-95 cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown + Click-Outside Scrim (CSS animated) */}
      <div
        data-open={mobileMenuOpen ? 'true' : 'false'}
        className="mobile-nav-scrim absolute inset-x-0 top-[77px] h-[calc(100dvh-77px)] z-30 bg-[var(--modal-backdrop)] lg:hidden"
        aria-hidden="true"
        onClick={() => setMobileMenuOpen(false)}
      />
      <div
        id="mobile-navigation-drawer"
        data-open={mobileMenuOpen ? 'true' : 'false'}
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className="mobile-nav-panel absolute inset-x-0 top-[77px] z-40 lg:hidden border-t border-[var(--hairline)] bg-[var(--canvas)] px-6 py-5 shadow-lg"
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[var(--hairline)]">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={item.isCurrentPage ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`font-serif-editorial flex items-center justify-between py-3 text-2xl transition-colors ${
                item.isActive ? 'text-[var(--brand-text)]' : 'text-[var(--ink)] hover:text-[var(--brand-text)]'
              }`}
            >
              <span>{item.label}</span>
              {item.isActive && <span className="h-2 w-2 rounded-full bg-[var(--blush)]" aria-hidden="true" />}
            </a>
          ))}
        </nav>
        <button type="button" onClick={onBookClick} className="btn-indigo mt-4 w-full">
          <span>{t.nav.book}</span>
          <ArrowUpRight size={16} className="arrow-diag" />
        </button>
      </div>
    </header>
  );
}
