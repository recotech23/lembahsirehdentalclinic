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

  if (route === 'treatments') {
    return lang === 'bm'
      ? {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Rawatan Pergigian Kota Bharu | Klinik Gigi Lembah Sireh',
          description:
            'Terokai rawatan pergigian lembut di Klinik Gigi Lembah Sireh, KB Waterfront Kota Bharu — cuci gigi, braces, gigi bongsu, tampalan & Peneroka Pergigian Interaktif.',
          ogDescription:
            'Pilihan rawatan pergigian, Peneroka Lengkung Gigi Interaktif, serta pelan bayaran telus di KB Waterfront, Kota Bharu.',
          ogImagePath: '/images/real/GBP_dental_treatment_chair_room.jpg',
          ogImageAlt: 'Bilik rawatan pergigian moden di Klinik Gigi Lembah Sireh Kota Bharu',
          enPath,
          bmPath,
        }
      : {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Dental Treatments Kota Bharu | Lembah Sireh Dental Clinic',
          description:
            'Explore gentle dental treatments at Lembah Sireh Dental Clinic, KB Waterfront Kota Bharu — scaling & polishing, braces, wisdom tooth care, fillings & Interactive Dental Explorer.',
          ogDescription:
            'Signature dental treatments, Interactive Dental Explorer, and transparent single-visit or smile-plan options in Kota Bharu.',
          ogImagePath: '/images/real/GBP_dental_treatment_chair_room.jpg',
          ogImageAlt: 'Sunlit modern dental treatment room at Lembah Sireh Dental Clinic Kota Bharu',
          enPath,
          bmPath,
        };
  }

  if (route === 'guide') {
    return lang === 'bm'
      ? {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Panduan Pesakit & Soalan Lazim | Klinik Gigi Lembah Sireh Kota Bharu',
          description:
            'Langkah demi langkah lawatan pergigian, persediaan lawatan pertama untuk pesakit gementar, dan soalan lazim Klinik Gigi Lembah Sireh di KB Waterfront, Kota Bharu.',
          ogDescription:
            'Perjalanan pesakit 5 langkah, panduan keselesaan lawatan pertama, dan soalan lazim klinik gigi di Kota Bharu.',
          ogImagePath: '/images/real/GBP_waiting_lounge_logo_wall.jpg',
          ogImageAlt: 'Ruang menunggu tenang di Klinik Gigi Lembah Sireh Kota Bharu',
          enPath,
          bmPath,
          faq: COPY.bm.faq.items,
        }
      : {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Patient Guide & FAQ | Lembah Sireh Dental Clinic Kota Bharu',
          description:
            'Step-by-step patient journey, first-visit preparation for anxious patients, and frequently asked questions at Lembah Sireh Dental Clinic, KB Waterfront Kota Bharu.',
          ogDescription:
            'Interactive 5-step patient journey, calm first-visit checklist, and practical dental clinic FAQs in Kota Bharu.',
          ogImagePath: '/images/real/GBP_waiting_lounge_logo_wall.jpg',
          ogImageAlt: 'Welcoming reception lounge at Lembah Sireh Dental Clinic Kota Bharu',
          enPath,
          bmPath,
          faq: COPY.en.faq.items,
        };
  }

  if (route === 'contact') {
    return lang === 'bm'
      ? {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Hubungi Kami & Lokasi | Klinik Gigi Lembah Sireh Kota Bharu',
          description:
            "Alamat rasmi, peta Google, waktu operasi (Buka Isnin & Rabu–Ahad, tutup Selasa), telefon dan WhatsApp Klinik Gigi Lembah Sireh di KB Waterfront, Kota Bharu.",
          ogDescription:
            "Kunjungi Klinik Gigi Lembah Sireh di Tingkat 1 KB Waterfront (berhadapan Lotus's Kota Bharu) atau hantar pertanyaan slot WhatsApp.",
          ogImagePath: '/images/real/GBP_waiting_lounge_logo_wall.jpg',
          ogImageAlt: 'Lokasi Klinik Gigi Lembah Sireh di KB Waterfront Kota Bharu',
          enPath,
          bmPath,
        }
      : {
          htmlLang: baseLang.htmlLang,
          ogLocale: baseLang.ogLocale,
          ogLocaleAlt: baseLang.ogLocaleAlt,
          title: 'Contact & Location | Lembah Sireh Dental Clinic Kota Bharu',
          description:
            "Address, Google Maps directions, opening hours (Mon & Wed–Sun, closed Tuesdays), phone, and WhatsApp booking for Lembah Sireh Dental Clinic at KB Waterfront, Kota Bharu.",
          ogDescription:
            "Find Lembah Sireh Dental Clinic on Tingkat 1, KB Waterfront opposite Lotus's Kota Bharu, or request an appointment via WhatsApp.",
          ogImagePath: '/images/real/GBP_waiting_lounge_logo_wall.jpg',
          ogImageAlt: 'Lembah Sireh Dental Clinic at KB Waterfront, Kota Bharu',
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
  };
}
