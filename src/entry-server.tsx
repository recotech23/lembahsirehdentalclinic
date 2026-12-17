import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { CLINIC, COPY, type Lang } from './App';

export function render(lang: Lang = 'en') {
  return renderToString(
    <React.StrictMode>
      <App initialLang={lang} />
    </React.StrictMode>
  );
}

export function getSeoData(lang: Lang = 'en') {
  const c = COPY[lang];
  return {
    clinic: CLINIC,
    seo: c.seo,
    faq: c.faq.items,
    services: c.services.items.map((item) => ({
      name: item.title,
      description: item.short,
    })),
  };
}
