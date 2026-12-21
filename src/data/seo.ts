import { COPY } from './homeCopy';
import { BRACES_TREATMENT } from './treatments/braces';
import { ROUTE_PATHS } from '../lib/routing';
import type { FaqItem, Lang, RouteId } from '../types/site';

export interface RouteSeoMeta {
  htmlLang: string;
  ogLocale: string;
  ogLocaleAlt: string;
  title: string;
  description: string;
  ogDescription: string;
  ogImagePath: string;
  ogImageAlt: string;
  enPath: string;
  bmPath: string;
  faq?: FaqItem[];
}

export function getRouteSeoMeta(route: RouteId, lang: Lang): RouteSeoMeta {
  const baseLang = COPY[lang].seo;
  const enPath = ROUTE_PATHS[route].en;
  const bmPath = ROUTE_PATHS[route].bm;

  if (route === 'about') {
    return lang === 'bm'
      ? {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Tentang Kami | Klinik Gigi Lembah Sireh Kota Bharu',
          description:
            "Kenali falsafah penjagaan pesakit, pasukan doktor, dan suasana moden Klinik Gigi Lembah Sireh di KB Waterfront, Kota Bharu (berhadapan Lotus's).",
          ogDescription:
            'Pendekatan rawatan gigi yang tenang, penerangan jelas, bilik rawatan moden dan pengimejan X-ray OPG di KB Waterfront, Kota Bharu.',
          ogImagePath: '/images/real/GBP_waiting_lounge_logo_wall.jpg',
          ogImageAlt: 'Ruang sambutan dan dinding logo Klinik Gigi Lembah Sireh Kota Bharu',
          enPath,
          bmPath,
        }
      : {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'About Us | Lembah Sireh Dental Clinic Kota Bharu',
          description:
            "Meet Lembah Sireh Dental Clinic (Klinik Gigi Lembah Sireh) at KB Waterfront, Kota Bharu — our calm patient care philosophy, dental team, and modern clinic facilities opposite Lotus's.",
          ogDescription:
            'Gentle, clearly explained dental care, modern treatment suites, and on-site digital OPG X-ray imaging at KB Waterfront, Kota Bharu.',
          ogImagePath: '/images/real/GBP_waiting_lounge_logo_wall.jpg',
          ogImageAlt: 'Reception lounge and illuminated logo wall inside Lembah Sireh Dental Clinic Kota Bharu',
          enPath,
          bmPath,
        };
  }

  if (route === 'braces') {
    return lang === 'bm'
      ? {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Braces (Pendakap Gigi) Kota Bharu | Klinik Gigi Lembah Sireh',
          description:
            'Panduan rawatan braces (pendakap gigi) di Klinik Gigi Lembah Sireh, KB Waterfront Kota Bharu — kesesuaian, manfaat, proses 6 langkah, soalan lazim & konsultasi WhatsApp.',
          ogDescription:
            'Ketahui cara rawatan braces berfungsi, proses langkah demi langkah, dan cara menempah sesi konsultasi ortodontik di KB Waterfront, Kota Bharu.',
          ogImagePath: '/images/real/GBP_dental_treatment_chair_room.jpg',
          ogImageAlt: 'Bilik rawatan pergigian moden untuk konsultasi braces di Klinik Gigi Lembah Sireh Kota Bharu',
          enPath,
          bmPath,
          faq: BRACES_TREATMENT.bm.faq.items,
        }
      : {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Braces & Orthodontics Kota Bharu | Lembah Sireh Dental Clinic',
          description:
            'Learn about braces and orthodontic care at Lembah Sireh Dental Clinic, KB Waterfront Kota Bharu — who it is for, balanced considerations, 6-step process, FAQ & WhatsApp consultation.',
          ogDescription:
            'Patient-focused guide to braces at KB Waterfront, Kota Bharu: consultation, assessment, fitting, follow-up care, and practical FAQs.',
          ogImagePath: '/images/real/GBP_dental_treatment_chair_room.jpg',
          ogImageAlt: 'Sunlit dental treatment suite for orthodontic consultations at Lembah Sireh Dental Clinic Kota Bharu',
          enPath,
          bmPath,
          faq: BRACES_TREATMENT.en.faq.items,
        };
  }

  if (route === 'dentist') {
    return lang === 'bm'
      ? {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Dr. Yinnie Goh | Doktor Pergigian — Klinik Gigi Lembah Sireh Kota Bharu',
          description:
            'Kenali Dr. Yinnie Goh di Klinik Gigi Lembah Sireh, KB Waterfront Kota Bharu — falsafah penjagaan pesakit yang tenang, latar belakang klinikal, dan tempahan temujanji WhatsApp.',
          ogDescription:
            'Profil doktor pergigian Dr. Yinnie Goh di Klinik Gigi Lembah Sireh Kota Bharu: komunikasi jelas, rawatan lembut, dan penjagaan mengikut keselesaan anda.',
          ogImagePath: '/images/real/GBP_waiting_lounge_logo_wall.jpg',
          ogImageAlt: 'Dr. Yinnie Goh — Klinik Gigi Lembah Sireh Kota Bharu',
          enPath,
          bmPath,
        }
      : {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Dr. Yinnie Goh | Our Dentist — Lembah Sireh Dental Clinic Kota Bharu',
          description:
            'Meet Dr. Yinnie Goh at Lembah Sireh Dental Clinic, KB Waterfront Kota Bharu — patient-centered dental care philosophy, clinical background, and WhatsApp appointment booking.',
          ogDescription:
            'Clinician profile of Dr. Yinnie Goh at Lembah Sireh Dental Clinic Kota Bharu: gentle communication, unhurried dental care, and clear explanations.',
          ogImagePath: '/images/real/GBP_waiting_lounge_logo_wall.jpg',
          ogImageAlt: 'Dr. Yinnie Goh — Lembah Sireh Dental Clinic Kota Bharu',
          enPath,
          bmPath,
        };
  }

  return {
    htmlLang: baseLang.htmlLang,
    ogLocale: baseLang.ogLocale,
    ogLocaleAlt: baseLang.ogLocaleAlt,
    title: baseLang.title,
    description: baseLang.description,
    ogDescription: baseLang.ogDescription,
    ogImagePath: '/images/real/GBP_dental_treatment_chair_room.jpg',
    ogImageAlt: 'Sunlit modern dental treatment room inside Lembah Sireh Dental Clinic Kota Bharu',
    enPath,
    bmPath,
    faq: COPY[lang].faq.items,
  };
}
