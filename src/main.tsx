import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { parseRoute } from './lib/routing';
import './index.css';

const container = document.getElementById('root')!;
const { lang: initialLang, route: initialRoute } = parseRoute(window.location.pathname);

const app = (
  <React.StrictMode>
    <App initialLang={initialLang} initialRoute={initialRoute} />
  </React.StrictMode>
);

const canHydrate =
  Boolean(container.hasChildNodes() && container.firstElementChild) &&
  container.dataset.ssrRoute === initialRoute &&
  container.dataset.ssrLang === initialLang;

if (canHydrate) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
