import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { CLINIC, COPY, type Lang, type RouteId } from './App';
import { getRouteSeoMeta } from './data/seo';

export function render(lang: Lang = 'en', route: RouteId = 'home') {
  return renderToString(
    <React.StrictMode>
      <App initialLang={lang} initialRoute={route} />
    </React.StrictMode>
  );
}

export function getSeoData(lang: Lang = 'en', route: RouteId = 'home') {
  const c = COPY[lang];
  const seo = getRouteSeoMeta(route, lang);
  return {
    clinic: CLINIC,
    seo,
    faq: seo.faq ?? [],
    services: c.services.items.map((item) => ({
      name: item.title,
      description: item.short,
    })),
  };
}
