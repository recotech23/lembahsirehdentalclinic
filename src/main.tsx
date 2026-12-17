import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { type Lang } from './App';
import './index.css';

const container = document.getElementById('root')!;
const initialLang: Lang = window.location.pathname.startsWith('/bm') ? 'bm' : 'en';
const app = (
  <React.StrictMode>
    <App initialLang={initialLang} />
  </React.StrictMode>
);

if (container.hasChildNodes() && container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
