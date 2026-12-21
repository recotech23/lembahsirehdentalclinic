import type { Lang, RouteId } from '../types/site';

export interface ParsedRoute {
  lang: Lang;
  route: RouteId;
}

/**
 * Exact Phase 1 Route Map (3 logical pages x 2 languages = 6 localized routes):
 * - Home:          "/"                   | "/bm/"
 * - About Us:      "/about"              | "/bm/about"
 * - Braces Detail: "/treatments/braces"  | "/bm/treatments/braces"
 */
export const ROUTE_PATHS: Record<RouteId, Record<Lang, string>> = {
  home: {
    en: '/',
    bm: '/bm/',
  },
  about: {
    en: '/about',
    bm: '/bm/about',
  },
  treatments: {
    en: '/treatments',
    bm: '/bm/treatments',
  },
  braces: {
    en: '/treatments/braces',
    bm: '/bm/treatments/braces',
  },
  guide: {
    en: '/patient-guide',
    bm: '/bm/patient-guide',
  },
  dentist: {
    en: '/our-dentist/dr-yinnie-goh',
    bm: '/bm/our-dentist/dr-yinnie-goh',
  },
  contact: {
    en: '/contact',
    bm: '/bm/contact',
  },
};

export function normalizePathname(pathname: string): string {
  if (!pathname) return '/';
  const cleaned = pathname.split('?')[0].split('#')[0];
  if (cleaned === '/' || cleaned === '') return '/';
  return cleaned.replace(/\/+$/, '') || '/';
}

export function parseRoute(pathname: string): ParsedRoute {
  const norm = normalizePathname(pathname).toLowerCase();

  if (norm === '/bm') {
    return { lang: 'bm', route: 'home' };
  }
  if (norm === '/bm/about') {
    return { lang: 'bm', route: 'about' };
  }
  if (norm === '/bm/treatments') {
    return { lang: 'bm', route: 'treatments' };
  }
  if (norm === '/bm/treatments/braces' || norm === '/bm/braces') {
    return { lang: 'bm', route: 'braces' };
  }
  if (norm === '/bm/patient-guide') {
    return { lang: 'bm', route: 'guide' };
  }
  if (norm === '/bm/our-dentist/dr-yinnie-goh' || norm === '/bm/our-dentist') {
    return { lang: 'bm', route: 'dentist' };
  }
  if (norm === '/bm/contact') {
    return { lang: 'bm', route: 'contact' };
  }
  if (norm.startsWith('/bm/')) {
    return { lang: 'bm', route: 'home' };
  }
  if (norm === '/about') {
    return { lang: 'en', route: 'about' };
  }
  if (norm === '/treatments') {
    return { lang: 'en', route: 'treatments' };
  }
  if (norm === '/treatments/braces' || norm === '/braces') {
    return { lang: 'en', route: 'braces' };
  }
  if (norm === '/patient-guide') {
    return { lang: 'en', route: 'guide' };
  }
  if (norm === '/our-dentist/dr-yinnie-goh' || norm === '/our-dentist') {
    return { lang: 'en', route: 'dentist' };
  }
  if (norm === '/contact') {
    return { lang: 'en', route: 'contact' };
  }
  return { lang: 'en', route: 'home' };
}

export function buildPath(route: RouteId, lang: Lang, hash?: string): string {
  const base = ROUTE_PATHS[route][lang];
  if (!hash) return base;
  const cleanHash = hash.startsWith('#') ? hash : `#${hash}`;
  return `${base}${cleanHash}`;
}

export function getEquivalentLangPath(route: RouteId, nextLang: Lang, hash?: string): string {
  return buildPath(route, nextLang, hash);
}
