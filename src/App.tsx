import { useCallback, useEffect, useRef, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { MobileStickyCta } from './components/MobileStickyCta';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { COPY } from './data/homeCopy';
import { getRouteSeoMeta } from './data/seo';
import { BRACES_TREATMENT } from './data/treatments/braces';
import { ABOUT_COPY } from './data/aboutData';
import { DENTIST_COPY } from './data/dentistProfile';
import { trackConversionEvent } from './lib/analytics';
import { CLINIC, DEFAULT_SSR_DAY_INFO, getMalaysiaDayInfo } from './lib/clinic';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildPath, getEquivalentLangPath, parseRoute } from './lib/routing';
import { initSmoothScroll, scrollToPosition, setSmoothScrollPaused } from './lib/smoothScroll';
import { AboutPage } from './pages/AboutPage';
import { BracesPage } from './pages/BracesPage';
import { ContactPage } from './pages/ContactPage';
import { DentistProfilePage } from './pages/DentistProfilePage';
import { HomePage } from './pages/HomePage';
import { PatientGuidePage } from './pages/PatientGuidePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import type { BookingRequestOptions, DayInfo, Lang, RouteId, ServiceId, Theme } from './types/site';

export { CLINIC, COPY };
export type { Lang, RouteId };

export default function App({
  initialLang = 'en',
  initialRoute = 'home',
}: {
  initialLang?: Lang;
  initialRoute?: RouteId;
}) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [route, setRoute] = useState<RouteId>(initialRoute);
  const [theme, setTheme] = useState<Theme>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<ServiceId>('scaling');
  const [modalContextNote, setModalContextNote] = useState<string | undefined>(undefined);
  const [focusedHomeService, setFocusedHomeService] = useState<ServiceId | null>(null);
  const [dayInfo, setDayInfo] = useState<DayInfo>(DEFAULT_SSR_DAY_INFO);

  const pendingHashRef = useRef<string | null>(null);
  const t = COPY[lang];

  // Default to light mode unless the user explicitly persisted dark mode
  useEffect(() => {
    const applyThemeDom = (next: Theme) => {
      setTheme(next);
      if (next === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#17151F');
      } else {
        document.documentElement.removeAttribute('data-theme');
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#FAF9FC');
      }
    };

    try {
      const saved = window.localStorage.getItem('lsdc_theme');
      applyThemeDom(saved === 'dark' ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }

    const readyFrame = window.requestAnimationFrame(() => {
      document.documentElement.classList.add('theme-ready');
    });
    return () => window.cancelAnimationFrame(readyFrame);
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      if (next === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#17151F');
      } else {
        document.documentElement.removeAttribute('data-theme');
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#FAF9FC');
      }
      window.localStorage.setItem('lsdc_theme', next);
    } catch {
      // ignore storage errors
    }
  };

  // Sync browser back/forward navigation and legacy ?lang= param
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get('lang');
      const parsed = parseRoute(window.location.pathname);
      const targetLang: Lang = qLang === 'bm' || qLang === 'en' ? qLang : parsed.lang;
      const canonicalPath = buildPath(parsed.route, targetLang);
      const currentPath = window.location.pathname;
      if (targetLang !== parsed.lang || currentPath !== canonicalPath) {
        const target = buildPath(parsed.route, targetLang, window.location.hash || undefined);
        setLang(targetLang);
        setRoute(parsed.route);
        window.history.replaceState(null, '', target);
      }
    } catch {
      // ignore URL errors
    }

    const onPopState = () => {
      const parsed = parseRoute(window.location.pathname);
      setLang(parsed.lang);
      setRoute(parsed.route);
      setMobileMenuOpen(false);
      const hash = window.location.hash.replace(/^#/, '');
      pendingHashRef.current = hash || null;
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Desktop smooth scrolling via Lenis (disabled automatically on mobile/touch & reduced-motion)
  useEffect(() => {
    return initSmoothScroll();
  }, []);

  // Pause smooth scroll while modal or mobile drawer is open
  useEffect(() => {
    setSmoothScrollPaused(modalOpen || mobileMenuOpen);
  }, [modalOpen, mobileMenuOpen]);

  // Refresh ScrollTrigger layout metrics when route or language changes
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [route, lang]);

  // Scroll to target anchor after route changes (or scroll to top when switching pages without hash)
  const scrollToHash = useCallback((hashId: string) => {
    const target = document.getElementById(hashId);
    if (!target) return false;
    scrollToPosition(target, { offset: -80 });
    return true;
  }, []);

  useEffect(() => {
    const hash = pendingHashRef.current;
    if (hash) {
      pendingHashRef.current = null;
      const frame = window.requestAnimationFrame(() => {
        scrollToHash(hash);
      });
      return () => window.cancelAnimationFrame(frame);
    }
    return undefined;
  }, [route, lang, scrollToHash]);

  // Update <html lang>, <title>, and <meta name="description"> dynamically per route and language
  useEffect(() => {
    const seo = getRouteSeoMeta(route, lang);
    document.documentElement.lang = seo.htmlLang;
    document.title = seo.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', seo.description);
    }
  }, [route, lang]);

  // Live Malaysia timezone clock synced after hydration
  useEffect(() => {
    setDayInfo(getMalaysiaDayInfo());
    const interval = window.setInterval(() => setDayInfo(getMalaysiaDayInfo()), 60000);
    return () => window.clearInterval(interval);
  }, []);

  // Scroll Reveal Observer re-initialized on every route / language view
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const revealVisibleOrPassed = () => {
      const thresholdY = window.innerHeight * 0.98;
      els.forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= thresholdY) {
            el.classList.add('is-visible');
          }
        }
      });
    };

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    revealVisibleOrPassed();
    document.documentElement.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' }
    );

    els.forEach((el) => {
      if (!el.classList.contains('is-visible')) observer.observe(el);
    });

    const rafCheck = window.requestAnimationFrame(revealVisibleOrPassed);
    const onHashOrScrollFallback = () => revealVisibleOrPassed();
    window.addEventListener('hashchange', onHashOrScrollFallback);
    window.addEventListener('scroll', onHashOrScrollFallback, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafCheck);
      observer.disconnect();
      window.removeEventListener('hashchange', onHashOrScrollFallback);
      window.removeEventListener('scroll', onHashOrScrollFallback);
    };
  }, [route, lang]);

  const navigate = useCallback(
    (href: string) => {
      const [rawPath, rawHash] = href.split('#');
      const parsed = parseRoute(rawPath || '/');
      const hash = rawHash || '';
      const targetUrl = buildPath(parsed.route, parsed.lang, hash || undefined);
      const samePage = parsed.route === route && parsed.lang === lang;

      setMobileMenuOpen(false);

      try {
        if (window.location.pathname + window.location.hash !== targetUrl) {
          window.history.pushState(null, '', targetUrl);
        }
      } catch {
        // ignore history errors
      }

      if (samePage) {
        if (hash) {
          scrollToHash(hash);
        } else {
          scrollToPosition(0);
        }
        return;
      }

      pendingHashRef.current = hash || null;
      if (parsed.route === 'home' && !hash) {
        setFocusedHomeService(null);
      }
      setLang(parsed.lang);
      setRoute(parsed.route);

      if (!hash) {
        scrollToPosition(0, { immediate: true });
      }
    },
    [route, lang, scrollToHash]
  );

  const navigateToService = useCallback(
    (serviceId: ServiceId) => {
      setFocusedHomeService(serviceId);
      navigate(buildPath('treatments', lang, 'treatments'));
    },
    [lang, navigate]
  );

  const switchLang = useCallback(
    (nextLang: Lang) => {
      if (nextLang === lang) return;
      const hash = route === 'home' ? window.location.hash.replace(/^#/, '') : '';
      const targetPath = getEquivalentLangPath(route, nextLang, hash || undefined);
      setLang(nextLang);
      setMobileMenuOpen(false);
      try {
        window.history.pushState(null, '', targetPath);
      } catch {
        // ignore history errors
      }
    },
    [lang, route]
  );

  const getDefaultBookingOptions = useCallback((): BookingRequestOptions => {
    if (route === 'braces') {
      return {
        service: 'braces',
        contextNote: BRACES_TREATMENT[lang].bookingContextNote,
      };
    }
    if (route === 'about') {
      return {
        service: 'checkup',
        contextNote: ABOUT_COPY[lang].cta.bookingContextNote,
      };
    }
    if (route === 'dentist') {
      return {
        service: 'checkup',
        contextNote: DENTIST_COPY[lang].profile.bookingContextNote,
      };
    }
    return { service: 'scaling' };
  }, [route, lang]);

  const openBooking = useCallback(
    (options?: BookingRequestOptions) => {
      const defaults = getDefaultBookingOptions();
      setModalService(options?.service ?? defaults.service ?? 'scaling');
      setModalContextNote(options?.contextNote ?? (options?.service ? undefined : defaults.contextNote));
      setModalOpen(true);
      setMobileMenuOpen(false);
      trackConversionEvent('booking_modal_open', route);
    },
    [getDefaultBookingOptions, route]
  );

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <a href="#top" className="skip-link">
        {t.skipLink}
      </a>

      <SiteHeader
        lang={lang}
        route={route}
        theme={theme}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onToggleTheme={toggleTheme}
        onSwitchLang={switchLang}
        onNavigate={navigate}
        onBookClick={() => openBooking()}
      />

      <main id="top">
        {route === 'home' && (
          <HomePage
            lang={lang}
            dayInfo={dayInfo}
            onNavigate={navigate}
            onNavigateToService={navigateToService}
            onOpenBooking={openBooking}
          />
        )}
        {route === 'about' && (
          <AboutPage lang={lang} onNavigate={navigate} onOpenBooking={openBooking} />
        )}
        {route === 'treatments' && (
          <TreatmentsPage
            lang={lang}
            focusedServiceId={focusedHomeService}
            onNavigate={navigate}
            onOpenBooking={openBooking}
          />
        )}
        {route === 'braces' && (
          <BracesPage
            lang={lang}
            onNavigate={navigate}
            onNavigateToService={navigateToService}
            onOpenBooking={openBooking}
          />
        )}
        {route === 'guide' && (
          <PatientGuidePage lang={lang} onNavigate={navigate} onOpenBooking={openBooking} />
        )}
        {route === 'dentist' && (
          <DentistProfilePage lang={lang} onNavigate={navigate} onOpenBooking={openBooking} />
        )}
        {route === 'contact' && (
          <ContactPage lang={lang} dayInfo={dayInfo} onNavigate={navigate} onOpenBooking={openBooking} />
        )}
      </main>

      <SiteFooter lang={lang} route={route} onNavigate={navigate} onSwitchLang={switchLang} />

      <MobileStickyCta
        lang={lang}
        route={route}
        visible={!mobileMenuOpen && !modalOpen}
        onNavigate={navigate}
        onBookClick={() => openBooking()}
      />

      <BookingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={modalService}
        initialContextNote={modalContextNote}
        lang={lang}
        dayInfo={dayInfo}
      />
    </div>
  );
}
