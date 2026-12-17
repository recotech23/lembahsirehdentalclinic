import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  MapPin,
  Menu,
  Moon,
  Pause,
  Phone,
  Play,
  Plus,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

export type Lang = 'en' | 'bm';
type Theme = 'light' | 'dark';
type ServiceId = 'scaling' | 'braces' | 'wisdom' | 'checkup';
type CareTab = 'single' | 'plans';

const WA_BASE = 'https://wa.me/601137521600?text=';
export const CLINIC = {
  name: 'Lembah Sireh Dental Clinic Kota Bharu',
  localName: 'Klinik Gigi Lembah Sireh',
  address:
    'No 29-J (PT374), Tingkat 1, KB Waterfront, Kg. Sireh, Lorong Bawah Lembah, 15050 Kota Bharu, Kelantan, Malaysia',
  phoneDisplay: '+60 11-3752 1600',
  phoneHref: 'tel:+601137521600',
  instagram: 'https://www.instagram.com/klinikgigilembahsireh',
  tiktok: 'https://www.tiktok.com/@klinikgigilembahsireh',
  facebook: 'https://www.facebook.com/p/Lembah-Sireh-Dental-Clinic-Kota-Bharu-61571671516912/',
  maps: 'https://share.google/Jv6SgsUVZIs9SnD5l',
  mapEmbedSrc:
    'https://maps.google.com/maps?q=Lembah+Sireh+Dental+Clinic+Kota+Bharu&t=&z=17&ie=UTF8&iwloc=&output=embed',
  geo: {
    latitude: 6.11502,
    longitude: 102.23089,
  },
};

const TIME_SLOTS: Array<{ label: string; minutes: number }> = [
  { label: '9:30 AM', minutes: 9 * 60 + 30 },
  { label: '10:30 AM', minutes: 10 * 60 + 30 },
  { label: '11:30 AM', minutes: 11 * 60 + 30 },
  { label: '2:00 PM', minutes: 14 * 60 },
  { label: '3:30 PM', minutes: 15 * 60 + 30 },
  { label: '4:45 PM', minutes: 16 * 60 + 45 },
];

const LAST_SLOT_MINUTES = TIME_SLOTS[TIME_SLOTS.length - 1].minutes;
const BOOKING_LEAD_BUFFER_MIN = 15;

interface PhotoMeta {
  base: string;
  fallback: string;
  widths: number[];
  width: number;
  height: number;
}

const PHOTOS: Record<string, PhotoMeta> = {
  heroChair: {
    base: '/images/opt/GBP_dental_treatment_chair_room',
    fallback: '/images/real/GBP_dental_treatment_chair_room.jpg',
    widths: [480, 800, 1200],
    width: 1600,
    height: 1067,
  },
  heroLounge: {
    base: '/images/opt/GBP_waiting_lounge_logo_wall',
    fallback: '/images/real/GBP_waiting_lounge_logo_wall.jpg',
    widths: [480, 800],
    width: 1200,
    height: 1600,
  },
  scaling: {
    base: '/images/opt/GBP_clinic_display_shelf',
    fallback: '/images/real/GBP_clinic_display_shelf.jpg',
    widths: [480, 800],
    width: 1200,
    height: 1600,
  },
  braces: {
    base: '/images/opt/clinic-team',
    fallback: '/images/real/clinic-team.jpg',
    widths: [480, 800],
    width: 903,
    height: 1223,
  },
  wisdom: {
    base: '/images/opt/GBP_cbct_xray_room',
    fallback: '/images/real/GBP_cbct_xray_room.jpg',
    widths: [480, 800],
    width: 1200,
    height: 1600,
  },
  checkup: {
    base: '/images/opt/GBP_waiting_room_seating',
    fallback: '/images/real/GBP_waiting_room_seating.jpg',
    widths: [480, 800],
    width: 1200,
    height: 1600,
  },
};

function ResponsivePhoto({
  photo,
  alt,
  sizes,
  className,
  priority = false,
}: {
  photo: PhotoMeta;
  alt: string;
  sizes: string;
  className: string;
  priority?: boolean;
}) {
  const webpSrcSet = photo.widths.map((w) => `${photo.base}-${w}w.webp ${w}w`).join(', ');
  return (
    <picture className="block h-full w-full">
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={photo.fallback}
        alt={alt}
        width={photo.width}
        height={photo.height}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  );
}

interface DayInfo {
  day: number;
  isOpen: boolean;
  minutes: number;
  hydrated: boolean;
}

const DEFAULT_SSR_DAY_INFO: DayInfo = {
  day: 1,
  isOpen: true,
  minutes: 10 * 60,
  hydrated: false,
};

function getMalaysiaDayInfo(): DayInfo {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kuala_Lumpur',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const map: Record<string, string> = {};
  for (const p of parts) map[p.type] = p.value;

  const dayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const day = dayMap[map.weekday] ?? now.getDay();
  const minutes = (parseInt(map.hour ?? '0', 10) % 24) * 60 + parseInt(map.minute ?? '0', 10);
  const isOpen = day !== 2 && minutes >= 9 * 60 + 30 && minutes < 18 * 60;
  return { day, isOpen, minutes, hydrated: true };
}

interface UpcomingDay {
  key: string;
  shortDay: string;
  dateNum: string;
  fullLabel: string;
  isTuesday: boolean;
  isToday: boolean;
  isDisabled: boolean;
  disabledReason: 'tuesday' | 'ended' | null;
}

function getUpcomingDays(lang: Lang, currentMinutes: number): UpcomingDay[] {
  const days: UpcomingDay[] = [];
  const locale = lang === 'bm' ? 'ms-MY' : 'en-MY';
  const now = new Date();

  for (let i = 0; i < 7; i += 1) {
    const d = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
    const weekdayEn = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kuala_Lumpur',
      weekday: 'short',
    }).format(d);
    const isTuesday = weekdayEn === 'Tue';
    const isToday = i === 0;
    const isTodayEnded = isToday && !isTuesday && currentMinutes + BOOKING_LEAD_BUFFER_MIN >= LAST_SLOT_MINUTES;
    const isDisabled = isTuesday || isTodayEnded;
    const disabledReason = isTuesday ? 'tuesday' : isTodayEnded ? 'ended' : null;

    const shortDay = new Intl.DateTimeFormat(locale, {
      timeZone: 'Asia/Kuala_Lumpur',
      weekday: 'short',
    }).format(d);
    const dateNum = new Intl.DateTimeFormat(locale, {
      timeZone: 'Asia/Kuala_Lumpur',
      day: 'numeric',
      month: 'short',
    }).format(d);
    const fullLabel = new Intl.DateTimeFormat(locale, {
      timeZone: 'Asia/Kuala_Lumpur',
      weekday: 'long',
      day: 'numeric',
      month: 'short',
    }).format(d);

    days.push({
      key: `${i}-${weekdayEn}`,
      shortDay,
      dateNum,
      fullLabel,
      isTuesday,
      isToday,
      isDisabled,
      disabledReason,
    });
  }
  return days;
}

export const COPY = {
  en: {
    seo: {
      htmlLang: 'en-MY',
      ogLocale: 'en_MY',
      ogLocaleAlt: 'ms_MY',
      title: 'Lembah Sireh Dental Clinic Kota Bharu | Gentle Dental Care, Clearly Explained',
      description:
        "Lembah Sireh Dental Clinic Kota Bharu (Klinik Gigi Lembah Sireh) at KB Waterfront opposite Lotus's — gentle scaling, braces, wisdom tooth care & check-ups. Open Fri–Sun, rated 4.8★ (106 reviews).",
      ogDescription:
        "Gentle scaling, braces, wisdom tooth care, and zero-judgment check-ups at KB Waterfront, Kota Bharu (Opposite Lotus's). Open Mon & Wed–Sun, rated 4.8★ across 106 Google reviews.",
    },
    skipLink: 'Skip to main content',
    nav: {
      treatments: 'Treatments',
      approach: 'Approach',
      reviews: 'Reviews',
      faq: 'FAQ',
      visit: 'Visit',
      book: 'Book a Visit',
      altLangLabel: 'Versi Bahasa Melayu',
      darkModeLabel: 'Switch to night mode',
      lightModeLabel: 'Switch to light mode',
    },
    hero: {
      eyebrowBase: '4.8 Rated (106 Reviews) · KB Waterfront',
      eyebrowCity: ', Kota Bharu',
      openNow: 'Open Today until 6:00 PM',
      closedTue: 'Closed Tuesdays · Opens Wed 9:30 AM',
      closedNow: 'Opens 9:30 AM – 6:00 PM (Closed Tue)',
      headlineLine1: 'Gentle dental care,',
      headlineItalic: 'clearly explained',
      headlineLine2: '— so every visit feels calm.',
      subcopy:
        'Whether it’s your first scaling in years, braces, or a wisdom tooth check, our friendly doctors at KB Waterfront explain every step patiently before we begin.',
      primaryCta: 'Book a Visit',
      secondaryCta: 'Explore Treatments',
      photoCaption: 'No 29-J (PT374), Tingkat 1 · KB Waterfront, Kota Bharu',
      sideCardQuote: '“Informative staff & thorough explanations — zero rush.”',
      sideCardMeta: '4.8★ · 106 Google Reviews',
    },
    marquee: [
      '4.8★ Google Rating (106 Reviews)',
      'KB Waterfront, Kota Bharu',
      'Gentle & Informative Doctors',
      'Debit Card & NFC Accepted',
      'Open Mon & Wed–Sun 9:30 AM – 6:00 PM',
      'Closed on Tuesdays',
    ],
    services: {
      eyebrow: 'Signature Treatments',
      heading: 'Care designed around clarity & comfort',
      lead: 'Tap any treatment row to read what happens during your visit — then select it directly to pre-fill your booking request.',
      expectLabel: 'What to expect',
      selectCta: 'Select for Booking',
      items: [
        {
          id: 'scaling' as ServiceId,
          num: '01',
          title: 'Scaling & Polishing',
          tag: 'Gentle & thorough',
          short: 'Low-sensitivity plaque removal and gum care at your pace.',
          description:
            'Say goodbye to rushed, sharp cleanings. Our doctors check in as they clean, lift tartar gently, and walk you through simple ways to keep your gums healthy at home.',
          expects: [
            'Gentle sensitivity check before starting',
            'Clear explanation of gum & enamel health',
            'Polished, fresh finish with zero rushing',
          ],
          photoKey: 'scaling',
          imageAlt: 'Oral care display shelf and clinical credentials inside Lembah Sireh Dental Clinic',
        },
        {
          id: 'braces' as ServiceId,
          num: '02',
          title: 'Braces & Orthodontics',
          tag: 'Clear monthly plan',
          short: 'Thoughtful smile alignment with honest timelines and attentive follow-ups.',
          description:
            'Popular with Kota Bharu students and young adults. We review your bite carefully, explain every suitable option, and map out comfortable monthly adjustments.',
          expects: [
            'Full bite assessment & honest timeline',
            'Transparent upfront consultation & monthly rhythm',
            'Friendly adjustment visits at our KB Waterfront clinic',
          ],
          photoKey: 'braces',
          imageAlt: 'Dr. Yinnie Goh and the Lembah Sireh Dental Clinic team in front of the clinic logo wall',
        },
        {
          id: 'wisdom' as ServiceId,
          num: '03',
          title: 'Wisdom Tooth Surgery',
          tag: 'Calm & numbed first',
          short: 'Carefully numbed minor oral surgery with step-by-step reassurance.',
          description:
            'Dreading an impacted or aching wisdom tooth? We make sure local numbing has fully settled before starting, narrate gently as we work, and send you home with clear recovery care.',
          expects: [
            'Thorough assessment & plain-language explanation',
            'Deep local numbing verified before beginning',
            'Simple aftercare guide for smooth healing',
          ],
          photoKey: 'wisdom',
          imageAlt: 'On-site digital dental X-ray and OPG imaging room at Lembah Sireh Dental Clinic',
        },
        {
          id: 'checkup' as ServiceId,
          num: '04',
          title: 'Routine Check-Up & Fillings',
          tag: 'Zero-judgment care',
          short: 'Unhurried examinations and natural tooth-coloured repairs.',
          description:
            'Haven’t visited a dentist in a while? Start with a warm, zero-judgment check-up. If a cavity or chip needs care, we restore it seamlessly with natural-shade fillings.',
          expects: [
            'Step-by-step walkthrough of what we see',
            'Natural-shade composite fillings that blend right in',
            'No surprises — clear guidance before any procedure',
          ],
          photoKey: 'checkup',
          imageAlt: 'Calm, warm-lit waiting lounge inside Lembah Sireh Dental Clinic at KB Waterfront',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Patient Voices · Kota Bharu',
      badge: '4.8 on Google · 106 Reviews',
      readAll: 'Read on Google Maps',
      pauseLabel: 'Pause auto-advancing quotes',
      playLabel: 'Resume auto-advancing quotes',
      quotes: [
        {
          text: 'Dr. explained everything patiently before starting — zero panic.',
          detail: 'First-Time Consultation · Verified Google Review',
        },
        {
          text: 'Super gentle scaling and friendly, informative staff at KB Waterfront.',
          detail: 'Scaling & Polishing · Verified Google Review',
        },
        {
          text: 'Was nervous about my wisdom tooth surgery, but every step felt calm and clear.',
          detail: 'Wisdom Tooth Surgery · Verified Google Review',
        },
        {
          text: 'Smooth braces visits, spotless clinic, and attentive doctors every time.',
          detail: 'Braces & Orthodontics · Verified Google Review',
        },
      ],
    },
    care: {
      eyebrow: 'Transparent Approach',
      heading: 'Straightforward care, however you visit',
      lead: 'Whether you are coming in for a single gentle cleaning or starting an ongoing braces plan, we explain options and fees clearly upfront — with Debit & NFC contactless checkout.',
      tabs: {
        single: 'Single Visit Care',
        plans: 'Braces & Smile Plans',
      },
      singleCards: [
        {
          title: 'Routine Check-Up & Consultation',
          note: 'Zero-pressure assessment',
          desc: 'We inspect teeth and gums calmly, answer every question plainly, and outline your options before you decide on anything.',
          serviceId: 'checkup' as ServiceId,
        },
        {
          title: 'Gentle Scaling & Polishing',
          note: 'Ideal every 6 months',
          desc: 'Thorough tartar and stain removal paced around your sensitivity so leaving the chair feels refreshing, never stressful.',
          serviceId: 'scaling' as ServiceId,
        },
        {
          title: 'Restorative Fillings & Relief',
          note: 'Natural tooth-coloured finish',
          desc: 'Careful repair for cavities, chips, or wisdom tooth discomfort — numbed gently and explained step by step.',
          serviceId: 'wisdom' as ServiceId,
        },
      ],
      planCards: [
        {
          title: 'Orthodontic Consultation',
          note: 'Start with total clarity',
          desc: 'Evaluate alignment, discuss suitable braces options, and receive an honest timeline before committing.',
          serviceId: 'braces' as ServiceId,
        },
        {
          title: 'Monthly Braces Adjustments',
          note: 'Scheduled around your week',
          desc: 'Unhurried follow-up visits (including weekends, Mon & Wed–Sun) at our convenient Tingkat 1 KB Waterfront clinic.',
          serviceId: 'braces' as ServiceId,
        },
        {
          title: 'Retainers & Long-Term Care',
          note: 'Protect your finished smile',
          desc: 'Post-braces guidance, custom retainers, and gentle maintenance cleanings to keep your alignment steady for years.',
          serviceId: 'braces' as ServiceId,
        },
      ],
      perks: [
        'Convenient Tingkat 1 location at KB Waterfront',
        'Debit card & contactless NFC payments accepted',
        'Clear explanation before any procedure starts',
      ],
      bookThis: 'Book this visit',
    },
    faq: {
      eyebrow: 'Kota Bharu Patient FAQ',
      heading: 'Common questions before your visit',
      lead: 'Everything local patients usually ask about weekend hours, parking opposite Lotus’s, gentle care, and WhatsApp booking.',
      items: [
        {
          id: 'weekend-hours',
          q: 'Are you open on Fridays, Saturdays, and Sundays in Kota Bharu?',
          a: 'Yes! Lembah Sireh Dental Clinic is open Monday and Wednesday through Sunday from 9:30 AM to 6:00 PM (GMT+8) — including Kelantan weekends (Friday and Saturday) as well as Sunday. We are only closed on Tuesdays.',
        },
        {
          id: 'location-parking',
          q: 'Where is Lembah Sireh Dental Clinic located, and is parking easy?',
          a: "We are at No 29-J (PT374), Tingkat 1, KB Waterfront, Lembah Sireh — directly opposite Lotus's Kota Bharu and just minutes from AEON Mall Kota Bharu, with convenient ground-level parking right outside.",
        },
        {
          id: 'fees-clarity',
          q: 'Will the doctor explain treatment options and fees before starting?',
          a: 'Always. Whether you visit for scaling & polishing, a braces consultation, tooth-coloured fillings, or wisdom tooth assessment, our doctors explain what they see and share clear upfront fee options before any procedure begins.',
        },
        {
          id: 'xray-wisdom',
          q: 'Do you have an on-site dental X-ray for wisdom tooth or braces checks?',
          a: 'Yes, our KB Waterfront clinic has an on-site digital dental X-ray / OPG imaging room so wisdom tooth and orthodontic assessments can be completed comfortably under one roof.',
        },
        {
          id: 'nervous-patients',
          q: 'I feel nervous or haven’t seen a dentist in years — is the treatment gentle?',
          a: 'You are in safe, zero-judgment hands. Patients rate us 4.8★ across 106 Google reviews specifically because our doctors check sensitivity first, verify deep local numbing before starting, and explain every step without rushing.',
        },
        {
          id: 'payment-booking',
          q: 'What payment methods are accepted, and do I need to book ahead?',
          a: 'We accept Debit Card, contactless NFC tap payments, and cash. Appointments are recommended so you do not have to wait — reserve your preferred treatment and slot in 2 quick steps via WhatsApp right on this page.',
        },
      ],
    },
    visit: {
      eyebrow: 'Visit Klinik Gigi Lembah Sireh',
      heading: "Opposite Lotus's Lembah Sireh — gentle, stress-free dental care.",
      mapBadge: "Opposite Lotus's · Tingkat 1",
      addressLabel: 'Clinic Address',
      hoursLabel: 'Operating Hours',
      closedLabel: 'Closed',
      firstVisitLabel: 'Good to Know Before You Visit',
      firstVisitPoints: [
        "Easy ground-level parking right outside KB Waterfront (opposite Lotus's)",
        'Bilingual doctors & friendly team (English & Bahasa Melayu)',
        'Upfront fee discussion before treatment — Debit Card & NFC accepted',
      ],
      days: [
        { idx: 1, name: 'Monday', time: '9:30 AM – 6:00 PM', closed: false },
        { idx: 2, name: 'Tuesday', time: 'Closed', closed: true },
        { idx: 3, name: 'Wednesday', time: '9:30 AM – 6:00 PM', closed: false },
        { idx: 4, name: 'Thursday', time: '9:30 AM – 6:00 PM', closed: false },
        { idx: 5, name: 'Friday', time: '9:30 AM – 6:00 PM', closed: false },
        { idx: 6, name: 'Saturday', time: '9:30 AM – 6:00 PM', closed: false },
        { idx: 0, name: 'Sunday', time: '9:30 AM – 6:00 PM', closed: false },
      ],
      directions: 'Open in Google Maps',
      socialTitle: 'Follow @klinikgigilembahsireh',
      ctaEyebrow: 'Appointments Recommended · Kota Bharu',
      ctaTitle: 'Ready for a calmer, clearly explained dental visit?',
      ctaSub: 'Reserve your preferred treatment and time slot in two quick steps — confirmed directly on WhatsApp.',
      ctaBtn: 'Book a Visit',
      callBtn: 'Call +60 11-3752 1600',
    },
    modal: {
      step1Label: 'Step 1 of 2 · Pick Focus & Time',
      step2Label: 'Step 2 of 2 · Your Details',
      title1: 'What brings you in?',
      title2: 'Almost done — confirm via WhatsApp',
      focusLabel: 'Treatment focus',
      dayLabel: 'Preferred day (Closed Tuesdays)',
      closedShort: 'Closed',
      endedShort: 'Ended',
      timeLabel: 'Preferred time (9:30 AM – 6:00 PM)',
      pastSlotHint: 'Past times for today are automatically disabled.',
      nextBtn: 'Continue to Details',
      backBtn: 'Edit slot',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Aisyah Rahman',
      noteLabel: 'Comfort note (optional)',
      notePlaceholder: 'e.g. First time / slightly nervous, sensitive gums...',
      quickNotes: ['First time / slightly nervous', 'Sensitive teeth', 'Bringing family'],
      submitBtn: 'Confirm Booking on WhatsApp',
      disclaimer: 'Opens WhatsApp pre-filled with your selected slot so our front desk can confirm right away.',
    },
  },

  bm: {
    seo: {
      htmlLang: 'ms-MY',
      ogLocale: 'ms_MY',
      ogLocaleAlt: 'en_MY',
      title: 'Klinik Gigi Kota Bharu (Lembah Sireh) | Cuci Gigi, Braces & Gigi Bongsu',
      description:
        "Klinik Gigi Lembah Sireh di KB Waterfront (berhadapan Lotus's Kota Bharu) — cuci gigi lembut, braces, bedah gigi bongsu & check-up. Buka Jumaat, Sabtu & Ahad (9:30 PG–6:00 PTG), rating 4.8★ (106 review).",
      ogDescription:
        "Klinik gigi lembut & jelas diterangkan di KB Waterfront, Kota Bharu (berhadapan Lotus's). Cuci gigi, braces, gigi bongsu & tampalan. Buka Isnin & Rabu–Ahad, rating 4.8★ di Google.",
    },
    skipLink: 'Langkau ke kandungan utama',
    nav: {
      treatments: 'Rawatan',
      approach: 'Kenapa Kami',
      reviews: 'Review',
      faq: 'Soalan Lazim',
      visit: 'Lokasi',
      book: 'Booking Slot',
      altLangLabel: 'English Version',
      darkModeLabel: 'Tukar ke mod malam',
      lightModeLabel: 'Tukar ke mod cerah',
    },
    hero: {
      eyebrowBase: '4.8 di Google (106 Review) · KB Waterfront',
      eyebrowCity: ', Kota Bharu',
      openNow: 'Buka Hari Ini sampai 6:00 PTG',
      closedTue: 'Tutup Hari Selasa · Buka Rabu 9:30 PG',
      closedNow: 'Buka 9:30 PG – 6:00 PTG (Tutup Selasa)',
      headlineLine1: 'Rawatan gigi lembut,',
      headlineItalic: 'doktor terangkan satu-satu',
      headlineLine2: '— baru hati rasa tenang.',
      subcopy:
        'Nak cuci gigi, buat braces, atau cabut gigi bongsu? Jangan risau — doktor dan staf kami di KB Waterfront akan terangkan semua dulu sebelum mula, ikut keselesaan anda.',
      primaryCta: 'Booking Slot',
      secondaryCta: 'Tengok Rawatan',
      photoCaption: 'No 29-J (PT374), Tingkat 1 · KB Waterfront, Kota Bharu',
      sideCardQuote: '“Doktor dan staf sangat friendly, terangkan satu-satu — tak rasa tergesa langsung.”',
      sideCardMeta: '4.8★ · 106 Review Google',
    },
    marquee: [
      'Rating 4.8★ di Google (106 Review)',
      'KB Waterfront, Kota Bharu',
      'Doktor Friendly & Terangkan Jelas',
      'Boleh Bayar Kad Debit & NFC',
      'Buka Isnin & Rabu–Ahad, 9:30 PG – 6:00 PTG',
      'Tutup Setiap Hari Selasa',
    ],
    services: {
      eyebrow: 'Rawatan Pilihan',
      heading: 'Rawatan gigi tanpa rasa takut & tergesa',
      lead: 'Klik mana-mana rawatan di bawah untuk tahu apa yang berlaku semasa sesi — terus pilih kalau nak booking slot.',
      expectLabel: 'Apa yang anda boleh jangkakan',
      selectCta: 'Pilih & Booking Slot',
      items: [
        {
          id: 'scaling' as ServiceId,
          num: '01',
          title: 'Cuci Gigi (Scaling) & Polish',
          tag: 'Lembut & tak ngilu',
          short: 'Bersihkan karang gigi perlahan-lahan, ikut tahap sensitif anda.',
          description:
            'Tak perlu risau cuci gigi rasa ngilu atau tergesa-gesa. Doktor sentiasa tanya kalau anda rasa tak selesa, bersihkan karang dengan cermat, dan kongsi cara jaga gusi di rumah.',
          expects: [
            'Doktor semak bahagian gigi sensitif dulu sebelum mula',
            'Penerangan jelas tentang keadaan gusi & gigi anda',
            'Gigi rasa bersih dan segar tanpa rasa tergesa',
          ],
          photoKey: 'scaling',
          imageAlt: 'Rak penjagaan oral dan sijil klinikal di dalam Klinik Gigi Lembah Sireh',
        },
        {
          id: 'braces' as ServiceId,
          num: '02',
          title: 'Braces (Pendakap Gigi)',
          tag: 'Jadual bulanan teratur',
          short: 'Susun gigi lebih kemas dengan penerangan jelas dan follow-up yang rapi.',
          description:
            'Ramai pelajar dan anak muda sekitar Kota Bharu buat braces di sini. Kami periksa susunan gigi dulu, terangkan pilihan yang sesuai, dan susun jadual bulanan yang mudah.',
          expects: [
            'Periksa susunan gigi & anggaran tempoh yang jujur',
            'Penerangan kos yang jelas & jadual bulanan teratur',
            'Sesi follow-up mesra di klinik KB Waterfront kami',
          ],
          photoKey: 'braces',
          imageAlt: 'Dr. Yinnie Goh dan pasukan Klinik Gigi Lembah Sireh di ruang sambutan klinik',
        },
        {
          id: 'wisdom' as ServiceId,
          num: '03',
          title: 'Cabut / Bedah Gigi Bongsu',
          tag: 'Bius dulu sampai kebas',
          short: 'Rawatan gigi bongsu dengan X-ray di klinik dan bius penuh supaya tak sakit.',
          description:
            'Seriau dengar pasal gigi bongsu? Kami buat X-ray dulu kalau perlu, pastikan bius betul-betul kebas sebelum mula, dan bekalkan panduan penjagaan lengkap untuk balik rumah.',
          expects: [
            'X-ray di klinik & penerangan mudah faham sebelum mula',
            'Bius dipastikan betul-betul kebas supaya anda selesa',
            'Panduan jaga luka yang ringkas untuk cepat sembuh',
          ],
          photoKey: 'wisdom',
          imageAlt: 'Bilik X-ray pergigian digital di Klinik Gigi Lembah Sireh',
        },
        {
          id: 'checkup' as ServiceId,
          num: '04',
          title: 'Check-Up & Tampal Gigi',
          tag: 'Santai & tak kekok',
          short: 'Pemeriksaan gigi menyeluruh dan tampalan sewarna gigi asli.',
          description:
            'Dah lama tak pergi klinik gigi? Tak apa, mula dengan check-up santai dulu. Kalau ada gigi berlubang atau serpih, kami tampal kemas ikut warna gigi asal anda.',
          expects: [
            'Doktor tunjuk dan terangkan satu-satu hasil check-up',
            'Tampalan komposit sewarna gigi yang nampak natural',
            'Tiada caj tersembunyi — tahu anggaran kos sebelum mula',
          ],
          photoKey: 'checkup',
          imageAlt: 'Ruang menunggu yang tenang dan moden di Klinik Gigi Lembah Sireh KB Waterfront',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Apa Kata Pesakit · Kota Bharu',
      badge: '4.8 di Google · 106 Review',
      readAll: 'Baca di Google Maps',
      pauseLabel: 'Hentikan pusingan testimoni automatik',
      playLabel: 'Sambung pusingan testimoni automatik',
      quotes: [
        {
          text: 'Doktor terangkan satu-satu dengan sabar sebelum mula — langsung tak rasa panik.',
          detail: 'Check-Up Kali Pertama · Review Google',
        },
        {
          text: 'Cuci gigi sangat lembut, staf dekat KB Waterfront pun friendly dan senang berurusan.',
          detail: 'Scaling & Polish · Review Google',
        },
        {
          text: 'Mula-mula memang takut nak cabut gigi bongsu, tapi doktor buat lembut dan tenang je.',
          detail: 'Gigi Bongsu · Review Google',
        },
        {
          text: 'Follow-up braces senang, klinik bersih dan doktor sentiasa ambil berat.',
          detail: 'Rawatan Braces · Review Google',
        },
      ],
    },
    care: {
      eyebrow: 'Cara Kami Bekerja',
      heading: 'Jelas dari awal, tak ada caj tersembunyi',
      lead: 'Sama ada datang untuk cuci gigi sekali atau nak mulakan rawatan braces, doktor terangkan pilihan dan kos dulu — nak bayar pun senang, boleh guna Kad Debit atau NFC.',
      tabs: {
        single: 'Rawatan Sekali Datang',
        plans: 'Rawatan Braces & Susulan',
      },
      singleCards: [
        {
          title: 'Check-Up & Konsultasi',
          note: 'Tak wajib terus buat',
          desc: 'Kami periksa gigi dan gusi dulu, jawab semua soalan anda, dan bagi pilihan jelas sebelum anda buat keputusan.',
          serviceId: 'checkup' as ServiceId,
        },
        {
          title: 'Cuci Gigi (Scaling) & Polish',
          note: 'Elok buat 6 bulan sekali',
          desc: 'Buang karang dan kesan kopi/teh perlahan-lahan ikut tahap sensitif anda supaya mulut rasa bersih dan selesa.',
          serviceId: 'scaling' as ServiceId,
        },
        {
          title: 'Tampal Gigi & Rawat Sakit',
          note: 'Tampalan sewarna gigi',
          desc: 'Rawatan kemas untuk gigi berlubang, serpih, atau sakit gigi bongsu — dibius lembut dan diterangkan setiap langkah.',
          serviceId: 'wisdom' as ServiceId,
        },
      ],
      planCards: [
        {
          title: 'Konsultasi Braces',
          note: 'Tanya dulu, baru buat keputusan',
          desc: 'Semak keadaan gigitan, bincang jenis braces yang sesuai, dan dapatkan anggaran tempoh yang realistik.',
          serviceId: 'braces' as ServiceId,
        },
        {
          title: 'Follow-Up Braces Bulanan',
          note: 'Hujung minggu pun buka',
          desc: 'Sesi susulan yang teratur (buka Isnin & Rabu–Ahad, termasuk Sabtu & Ahad) di Tingkat 1, KB Waterfront.',
          serviceId: 'braces' as ServiceId,
        },
        {
          title: 'Retainer & Penjagaan',
          note: 'Kekalkan susunan gigi',
          desc: 'Panduan selepas buka braces, retainer khas, dan cuci gigi berkala supaya gigi kekal tersusun rapi.',
          serviceId: 'braces' as ServiceId,
        },
      ],
      perks: [
        'Senang dicari di Tingkat 1, KB Waterfront',
        'Boleh bayar guna Kad Debit & NFC (tap je)',
        'Doktor terangkan pilihan & kos dulu sebelum mula',
      ],
      bookThis: 'Booking rawatan ini',
    },
    faq: {
      eyebrow: 'Soalan Lazim · Klinik Gigi Kota Bharu',
      heading: 'Soalan yang selalu ditanya sebelum datang',
      lead: 'Info ringkas tentang waktu operasi hujung minggu Kelantan, parking depan Lotus’s, rawatan tanpa rasa takut, dan cara booking WhatsApp.',
      items: [
        {
          id: 'weekend-hours',
          q: 'Adakah Klinik Gigi Lembah Sireh buka hari Jumaat, Sabtu dan Ahad?',
          a: 'Ya! Kami buka setiap Isnin serta Rabu hingga Ahad dari 9:30 pagi hingga 6:00 petang — termasuk hujung minggu Kelantan (Jumaat & Sabtu) dan juga hari Ahad. Klinik hanya tutup pada hari Selasa.',
        },
        {
          id: 'location-parking',
          q: 'Di mana lokasi Klinik Gigi Lembah Sireh dan senang tak cari parking?',
          a: "Klinik kami terletak di No 29-J (PT374), Tingkat 1, KB Waterfront, Lembah Sireh — betul-betul berhadapan Lotus's Kota Bharu dan beberapa minit sahaja dari AEON Mall Kota Bharu, dengan ruang parking mudah di hadapan klinik.",
        },
        {
          id: 'fees-clarity',
          q: 'Adakah doktor terangkan pilihan rawatan dan anggaran kos dulu sebelum mula?',
          a: 'Ya, sentiasa. Sama ada anda datang untuk cuci gigi (scaling), konsultasi braces, tampal gigi atau periksa gigi bongsu, doktor kami akan terangkan keadaan gigi dan anggaran kos dengan jelas sebelum sebarang rawatan dimulakan.',
        },
        {
          id: 'xray-wisdom',
          q: 'Ada mesin X-ray gigi di klinik untuk check gigi bongsu atau braces?',
          a: 'Ada. Klinik kami di KB Waterfront dilengkapi bilik X-ray pergigian digital (OPG) di dalam klinik sendiri supaya pemeriksaan gigi bongsu dan susunan braces dapat dibuat terus di satu tempat.',
        },
        {
          id: 'nervous-patients',
          q: 'Saya dah lama tak pergi klinik gigi atau agak takut — rawatan di sini lembut ke?',
          a: 'Jangan risau, langsung tak kekok. Klinik kami dinilai 4.8★ daripada 106 review Google kerana doktor sentiasa semak tahap sensitif dahulu, pastikan bius betul-betul kebas, dan terangkan satu-satu tanpa tergesa.',
        },
        {
          id: 'payment-booking',
          q: 'Boleh bayar guna kad debit atau NFC? Perlu booking slot dulu ke?',
          a: 'Boleh — kami terima Kad Debit, pembayaran tanpa sentuh (NFC tap), dan tunai. Booking awal digalakkan supaya anda tak perlu menunggu lama; pilih rawatan dan masa dalam 2 langkah mudah terus ke WhatsApp di halaman ini.',
        },
      ],
    },
    visit: {
      eyebrow: 'Datang ke Klinik Gigi Lembah Sireh',
      heading: "Berhadapan Lotus's Lembah Sireh — rawatan pergigian yang lembut dan tanpa rasa risau.",
      mapBadge: "Berhadapan Lotus's · Tingkat 1",
      addressLabel: 'Alamat Klinik',
      hoursLabel: 'Waktu Operasi',
      closedLabel: 'Tutup',
      firstVisitLabel: 'Info Ringkas Sebelum Datang',
      firstVisitPoints: [
        "Parkir mudah di hadapan KB Waterfront (berhadapan Lotus's)",
        'Doktor & staf mesra dwibahasa (Bahasa Melayu & English)',
        'Penerangan anggaran kos sebelum rawatan — terima Kad Debit & NFC',
      ],
      days: [
        { idx: 1, name: 'Isnin', time: '9:30 PG – 6:00 PTG', closed: false },
        { idx: 2, name: 'Selasa', time: 'Tutup', closed: true },
        { idx: 3, name: 'Rabu', time: '9:30 PG – 6:00 PTG', closed: false },
        { idx: 4, name: 'Khamis', time: '9:30 PG – 6:00 PTG', closed: false },
        { idx: 5, name: 'Jumaat', time: '9:30 PG – 6:00 PTG', closed: false },
        { idx: 6, name: 'Sabtu', time: '9:30 PG – 6:00 PTG', closed: false },
        { idx: 0, name: 'Ahad', time: '9:30 PG – 6:00 PTG', closed: false },
      ],
      directions: 'Buka Google Maps',
      socialTitle: 'Follow @klinikgigilembahsireh',
      ctaEyebrow: 'Digalakkan Booking Awal · Kota Bharu',
      ctaTitle: 'Nak datang check-up atau cuci gigi tanpa rasa takut?',
      ctaSub: 'Pilih rawatan dan masa yang sesuai dalam 2 langkah mudah — terus masuk WhatsApp untuk kaunter kami sahkan slot.',
      ctaBtn: 'Booking Slot',
      callBtn: 'Call +60 11-3752 1600',
    },
    modal: {
      step1Label: 'Langkah 1 / 2 · Pilih Rawatan & Masa',
      step2Label: 'Langkah 2 / 2 · Isi Nama & Nota',
      title1: 'Nak buat rawatan apa?',
      title2: 'Sikit lagi — terus hantar ke WhatsApp',
      focusLabel: 'Jenis rawatan',
      dayLabel: 'Pilih hari (Klinik tutup setiap Selasa)',
      closedShort: 'Tutup',
      endedShort: 'Tamat',
      timeLabel: 'Pilih masa (9:30 PG – 6:00 PTG)',
      pastSlotHint: 'Masa yang telah berlalu hari ini ditutup secara automatik.',
      nextBtn: 'Seterusnya',
      backBtn: 'Tukar slot',
      nameLabel: 'Nama anda',
      namePlaceholder: 'cth. Aisyah Rahman',
      noteLabel: 'Nota tambahan untuk doktor (pilihan)',
      notePlaceholder: 'cth. Kali pertama datang / agak takut, gigi ngilu...',
      quickNotes: ['Kali pertama / agak takut', 'Gigi sensitif / ngilu', 'Datang dengan keluarga'],
      submitBtn: 'Hantar Booking ke WhatsApp',
      disclaimer: 'WhatsApp akan terbuka dengan butiran slot pilihan anda supaya kaunter kami boleh sahkan terus.',
    },
  },
};

function TypewriterTestimonial({
  quotes,
  lang,
  pauseLabel,
  playLabel,
}: {
  quotes: Array<{ text: string; detail: string }>;
  lang: Lang;
  pauseLabel: string;
  playLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState(quotes[0]?.text ?? '');
  const [isTyping, setIsTyping] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const current = quotes[index % quotes.length];

  useEffect(() => {
    if (reduced) {
      setDisplayed(current.text);
      setIsTyping(false);
      return;
    }

    let charIdx = 0;
    setDisplayed('');
    setIsTyping(true);
    let advanceTimer: number | undefined;

    const typeTimer = window.setInterval(() => {
      charIdx += 1;
      setDisplayed(current.text.slice(0, charIdx));
      if (charIdx >= current.text.length) {
        window.clearInterval(typeTimer);
        setIsTyping(false);
        if (!paused) {
          advanceTimer = window.setTimeout(() => {
            setIndex((prev) => (prev + 1) % quotes.length);
          }, 4200);
        }
      }
    }, 32);

    return () => {
      window.clearInterval(typeTimer);
      if (advanceTimer) window.clearTimeout(advanceTimer);
    };
  }, [current.text, quotes.length, reduced, lang, paused]);

  const goPrev = () => setIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  const goNext = () => setIndex((prev) => (prev + 1) % quotes.length);

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <div className="mx-auto max-w-3xl text-center">
      <div
        className="mb-3 flex items-center justify-center gap-1 text-base tracking-[0.22em] text-[var(--star-color)]"
        aria-label="5 stars"
      >
        ★★★★★
      </div>

      <div
        id="patient-quote-panel"
        role="tabpanel"
        aria-live="polite"
        aria-atomic="true"
        className="min-h-[140px] sm:min-h-[155px] flex items-center justify-center"
      >
        <blockquote className="font-serif-editorial text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.12] text-[var(--ink)] text-balance">
          <span className="text-[var(--brand-text)]" aria-hidden="true">“</span>
          {displayed}
          {isTyping && !reduced && <span className="typewriter-cursor" aria-hidden="true" />}
          <span className="text-[var(--brand-text)]" aria-hidden="true">”</span>
        </blockquote>
      </div>

      <div className="mt-5 flex justify-center">
        <p className="inline-flex items-center rounded-full border border-[var(--hairline)] bg-[var(--surface-lavender)] px-4 py-1.5 text-xs sm:text-sm font-medium text-[var(--muted)]">
          {current.detail}
        </p>
      </div>

      <div className="mt-7 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous patient quote"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        <div
          className="flex items-center gap-0.5"
          role="tablist"
          aria-label="Select patient quote"
          onKeyDown={onTabKeyDown}
        >
          {quotes.map((q, i) => (
            <button
              key={q.text}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-controls="patient-quote-panel"
              aria-label={`Quote ${i + 1}`}
              onClick={() => setIndex(i)}
              className="group inline-flex h-8 min-w-8 items-center justify-center rounded-full px-1 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-all duration-200 ${
                  i === index ? 'w-7 bg-[var(--indigo)]' : 'w-2 bg-[var(--hairline-strong)] group-hover:bg-[var(--brand-text)]'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next patient quote"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>

        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? playLabel : pauseLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--muted)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)] cursor-pointer"
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        )}
      </div>
    </div>
  );
}

function BookingModal({
  open,
  onClose,
  initialService,
  lang,
  dayInfo,
}: {
  open: boolean;
  onClose: () => void;
  initialService: ServiceId;
  lang: Lang;
  dayInfo: DayInfo;
}) {
  const t = COPY[lang];
  const upcomingDays = useMemo(() => getUpcomingDays(lang, dayInfo.minutes), [lang, dayInfo.minutes]);
  const firstOpenDayObj = useMemo(() => upcomingDays.find((d) => !d.isDisabled), [upcomingDays]);
  const firstOpenDay = firstOpenDayObj?.fullLabel ?? '';

  const [step, setStep] = useState<1 | 2>(1);
  const [serviceId, setServiceId] = useState<ServiceId>(initialService);
  const [selectedDay, setSelectedDay] = useState<string>(firstOpenDay);
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[0].label);
  const [patientName, setPatientName] = useState('');
  const [comfortNote, setComfortNote] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const selectedDayObj = useMemo(
    () => upcomingDays.find((d) => d.fullLabel === selectedDay) ?? firstOpenDayObj,
    [upcomingDays, selectedDay, firstOpenDayObj]
  );

  const isSlotDisabled = (slotMinutes: number, dayObj: UpcomingDay | undefined) => {
    if (!dayObj || !dayObj.isToday) return false;
    return slotMinutes <= dayInfo.minutes + BOOKING_LEAD_BUFFER_MIN;
  };

  // Sync valid day & valid future time slot when modal opens or time updates
  useEffect(() => {
    if (!open) return;
    setServiceId(initialService);
    setStep(1);
    const validDay = upcomingDays.find((d) => d.fullLabel === selectedDay && !d.isDisabled) ?? firstOpenDayObj;
    if (validDay && validDay.fullLabel !== selectedDay) {
      setSelectedDay(validDay.fullLabel);
    }
    const validSlot =
      TIME_SLOTS.find((s) => s.label === selectedTime && !isSlotDisabled(s.minutes, validDay)) ??
      TIME_SLOTS.find((s) => !isSlotDisabled(s.minutes, validDay)) ??
      TIME_SLOTS[0];
    if (validSlot && validSlot.label !== selectedTime) {
      setSelectedTime(validSlot.label);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialService, firstOpenDay]);

  // Whenever user changes selectedDay, make sure selectedTime is not in the past
  useEffect(() => {
    if (!open || !selectedDayObj) return;
    const currentSlot = TIME_SLOTS.find((s) => s.label === selectedTime);
    if (!currentSlot || isSlotDisabled(currentSlot.minutes, selectedDayObj)) {
      const nextValid = TIME_SLOTS.find((s) => !isSlotDisabled(s.minutes, selectedDayObj));
      if (nextValid) setSelectedTime(nextValid.label);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDay, open, dayInfo.minutes]);

  // Focus trap, body scroll lock, Escape close, and focus restoration
  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      openerRef.current?.focus?.();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && step === 2) {
      window.setTimeout(() => nameInputRef.current?.focus(), 60);
    }
  }, [open, step]);

  if (!open) return null;

  const chosenServiceTitle =
    t.services.items.find((item) => item.id === serviceId)?.title ?? t.services.items[0].title;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;

    const noteLine = comfortNote.trim()
      ? lang === 'bm'
        ? `\nNota: ${comfortNote.trim()}`
        : `\nComfort note: ${comfortNote.trim()}`
      : '';

    const message =
      lang === 'bm'
        ? `Salam Klinik Gigi Lembah Sireh, saya nak booking slot:\n\nNama: ${patientName.trim()}\nRawatan: ${chosenServiceTitle}\nHari pilihan: ${selectedDay}\nMasa pilihan: ${selectedTime}${noteLine}\n\nTerima kasih!`
        : `Hi Lembah Sireh Dental Clinic, I'd like to book a visit:\n\nName: ${patientName.trim()}\nTreatment: ${chosenServiceTitle}\nPreferred day: ${selectedDay}\nPreferred time: ${selectedTime}${noteLine}\n\nThank you!`;

    window.open(`${WA_BASE}${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const hasDisabledTodaySlots =
    Boolean(selectedDayObj?.isToday) && TIME_SLOTS.some((s) => isSlotDisabled(s.minutes, selectedDayObj));

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[var(--modal-backdrop)] p-0 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="modal-card theme-surface relative w-full max-w-xl max-h-[92svh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[var(--surface-white)] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 shadow-xl border border-[var(--hairline)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
              <Sparkles size={13} className="text-[var(--blush)]" aria-hidden="true" />
              {step === 1 ? t.modal.step1Label : t.modal.step2Label}
            </p>
            <h2 id="booking-modal-title" className="font-serif-editorial mt-1.5 text-3xl sm:text-4xl text-[var(--ink)]">
              {step === 1 ? t.modal.title1 : t.modal.title2}
            </h2>
          </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close booking modal"
              className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)]"
            >
              <X size={18} />
            </button>
          </div>

          {/* Step Progress Bar */}
          <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-[var(--surface-lavender)]">
            <div
              className="h-full rounded-full bg-[var(--indigo)] transition-all duration-300"
              style={{ width: step === 1 ? '50%' : '100%' }}
            />
          </div>

        {step === 1 ? (
          <div className="mt-6 space-y-6">
            {/* Focus selector */}
            <div>
              <p className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                {t.modal.focusLabel}
              </p>
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {t.services.items.map((item) => {
                  const active = item.id === serviceId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setServiceId(item.id)}
                      aria-pressed={active}
                      className={`flex min-h-[46px] items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition duration-200 ${
                        active
                          ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                          : 'border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] hover:border-[var(--brand-text)]'
                      }`}
                    >
                      <span>{item.title}</span>
                      {active && <Check size={15} className="flex-none text-[var(--check-on-active)]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Day selector (Tuesdays & ended today grayed out / disabled) */}
            <div>
              <p className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                {t.modal.dayLabel}
              </p>
              <div className="mt-2.5 grid grid-cols-4 sm:grid-cols-7 gap-2">
                {upcomingDays.map((day) => {
                  const active = !day.isDisabled && selectedDay === day.fullLabel;
                  const subTag =
                    day.disabledReason === 'tuesday'
                      ? t.modal.closedShort
                      : day.disabledReason === 'ended'
                      ? t.modal.endedShort
                      : null;

                  return (
                    <button
                      key={day.key}
                      type="button"
                      disabled={day.isDisabled}
                      aria-pressed={active}
                      onClick={() => setSelectedDay(day.fullLabel)}
                      aria-label={subTag ? `${day.fullLabel} — ${subTag}` : day.fullLabel}
                      className={`flex min-h-[76px] flex-col items-center justify-center rounded-2xl border px-2 py-2.5 text-center transition duration-200 ${
                        day.isDisabled
                          ? 'cursor-not-allowed border-dashed border-[var(--hairline)] bg-[var(--canvas)] text-[var(--muted)]/65'
                          : active
                          ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                          : 'border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] hover:border-[var(--brand-text)]'
                      }`}
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wide opacity-80">
                        {day.shortDay}
                      </span>
                      <span className="mt-0.5 text-xs font-bold">{day.dateNum}</span>
                      {subTag && (
                        <span className="mt-0.5 text-[10px] font-semibold text-[var(--status-closed-text)]">{subTag}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time slot selector */}
            <div>
              <p className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                {t.modal.timeLabel}
              </p>
              <div className="mt-2.5 grid grid-cols-3 sm:grid-cols-6 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const disabled = isSlotDisabled(slot.minutes, selectedDayObj);
                  const active = !disabled && selectedTime === slot.label;
                  return (
                    <button
                      key={slot.label}
                      type="button"
                      disabled={disabled}
                      aria-pressed={active}
                      onClick={() => setSelectedTime(slot.label)}
                      className={`min-h-[44px] rounded-full border px-2 py-2 text-xs font-semibold transition duration-200 ${
                        disabled
                          ? 'cursor-not-allowed border-dashed border-[var(--hairline)] bg-[var(--canvas)] text-[var(--muted)]/50 line-through'
                          : active
                          ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                          : 'border-[var(--hairline-strong)] bg-[var(--surface-lavender)] text-[var(--ink)] hover:border-[var(--brand-text)]'
                      }`}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
              {hasDisabledTodaySlots && (
                <p className="mt-2 text-xs text-[var(--muted)]">{t.modal.pastSlotHint}</p>
              )}
            </div>

            <div className="pt-2">
              <button type="button" onClick={() => setStep(2)} className="btn-indigo w-full">
                <span>{t.modal.nextBtn}</span>
                <ArrowRight size={16} className="arrow-right" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Selected summary */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender)] px-4 py-3 text-sm">
              <div className="space-y-0.5">
                <div className="font-semibold text-[var(--brand-text)]">{chosenServiceTitle}</div>
                <div className="text-xs text-[var(--muted)]">
                  {selectedDay} · {selectedTime}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[var(--surface-white)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-text)] border border-[var(--hairline)] hover:border-[var(--brand-text)]"
              >
                <ArrowLeft size={13} />
                {t.modal.backBtn}
              </button>
            </div>

            <div>
              <label htmlFor="booking-name" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                {t.modal.nameLabel} *
              </label>
              <input
                ref={nameInputRef}
                id="booking-name"
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder={t.modal.namePlaceholder}
                className="mt-2 w-full rounded-2xl border border-[var(--hairline-strong)] bg-[var(--canvas)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--subtle-text)] focus:border-[var(--brand-text)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="booking-note" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                {t.modal.noteLabel}
              </label>
              <textarea
                id="booking-note"
                rows={2}
                value={comfortNote}
                onChange={(e) => setComfortNote(e.target.value)}
                placeholder={t.modal.notePlaceholder}
                className="mt-2 w-full rounded-2xl border border-[var(--hairline-strong)] bg-[var(--canvas)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--subtle-text)] focus:border-[var(--brand-text)] focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {t.modal.quickNotes.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setComfortNote(chip)}
                    className="min-h-[34px] rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)]"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <button type="submit" disabled={!patientName.trim()} className="btn-indigo w-full">
                <span>{t.modal.submitBtn}</span>
                <ArrowUpRight size={17} className="arrow-diag" />
              </button>
              <p className="mt-3 text-center text-xs text-[var(--muted)]">{t.modal.disclaimer}</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function App({ initialLang = 'en' }: { initialLang?: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [theme, setTheme] = useState<Theme>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openServiceId, setOpenServiceId] = useState<ServiceId | null>('scaling');
  const [openFaqId, setOpenFaqId] = useState<string | null>('weekend-hours');
  const [careTab, setCareTab] = useState<CareTab>('single');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<ServiceId>('scaling');
  const [dayInfo, setDayInfo] = useState<DayInfo>(DEFAULT_SSR_DAY_INFO);

  const t = COPY[lang];

  // Hydrate persisted manual preference or follow OS prefers-color-scheme live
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
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (saved === 'dark' || saved === 'light') {
        applyThemeDom(saved);
      } else {
        applyThemeDom(mq.matches ? 'dark' : 'light');
      }

      const onSystemChange = (e: MediaQueryListEvent) => {
        try {
          if (!window.localStorage.getItem('lsdc_theme')) {
            applyThemeDom(e.matches ? 'dark' : 'light');
          }
        } catch {
          // ignore storage errors
        }
      };

      mq.addEventListener('change', onSystemChange);
      return () => mq.removeEventListener('change', onSystemChange);
    } catch {
      return undefined;
    }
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

  // Respect explicit ?lang= query param and sync browser back/forward navigation between / and /bm/
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get('lang');
      if (qLang === 'bm' && lang !== 'bm') {
        setLang('bm');
        window.history.replaceState(null, '', `/bm/${window.location.hash}`);
      } else if (qLang === 'en' && lang !== 'en') {
        setLang('en');
        window.history.replaceState(null, '', `/${window.location.hash}`);
      }
    } catch {
      // ignore history/URL errors
    }

    const onPopState = () => {
      const pathLang: Lang = window.location.pathname.startsWith('/bm') ? 'bm' : 'en';
      setLang(pathLang);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const switchLang = (next: Lang) => {
    if (next === lang) return;
    setLang(next);
    try {
      const targetPath = next === 'bm' ? '/bm/' : '/';
      window.history.pushState(null, '', `${targetPath}${window.location.hash}`);
    } catch {
      // ignore history errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = COPY[lang].seo.htmlLang;
    document.title = COPY[lang].seo.title;
  }, [lang]);

  // Live Malaysia timezone clock synced after hydration
  useEffect(() => {
    setDayInfo(getMalaysiaDayInfo());
    const interval = window.setInterval(() => setDayInfo(getMalaysiaDayInfo()), 60000);
    return () => window.clearInterval(interval);
  }, []);

  // Scroll Reveal Observer with progressive enhancement & anchor-jump safety net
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

    // Mark already-in-view elements before enabling CSS reveal hiding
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
      { threshold: 0.06, rootMargin: '0px 0px -16px 0px' }
    );

    els.forEach((el) => {
      if (!el.classList.contains('is-visible')) observer.observe(el);
    });

    const onHashOrScrollFallback = () => revealVisibleOrPassed();
    window.addEventListener('hashchange', onHashOrScrollFallback);
    window.addEventListener('scroll', onHashOrScrollFallback, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', onHashOrScrollFallback);
      window.removeEventListener('scroll', onHashOrScrollFallback);
    };
  }, []);

  const openBooking = (service: ServiceId = 'scaling') => {
    setModalService(service);
    setModalOpen(true);
    setMobileMenuOpen(false);
  };

  const liveStatusText = dayInfo.isOpen
    ? t.hero.openNow
    : dayInfo.day === 2
    ? t.hero.closedTue
    : t.hero.closedNow;

  const activeCareCards = careTab === 'single' ? t.care.singleCards : t.care.planCards;

  const onCareTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setCareTab((prev) => (prev === 'single' ? 'plans' : 'single'));
    }
  };

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <a href="#top" className="skip-link">
        {t.skipLink}
      </a>

      {/* ====================================================================
          1. Minimal Sticky Header
         ==================================================================== */}
      <header className="sticky top-0 z-40 border-b border-[var(--hairline)] bg-[var(--header-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-2 sm:gap-4 px-4 sm:px-8">
          <a href="#top" className="flex items-center py-1 flex-none" aria-label={CLINIC.name}>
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

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8 text-sm font-medium text-[var(--muted)]">
            <a href="#treatments" className="transition hover:text-[var(--brand-text)]">
              {t.nav.treatments}
            </a>
            <a href="#approach" className="transition hover:text-[var(--brand-text)]">
              {t.nav.approach}
            </a>
            <a href="#reviews" className="transition hover:text-[var(--brand-text)]">
              {t.nav.reviews}
            </a>
            <a href="#faq" className="transition hover:text-[var(--brand-text)]">
              {t.nav.faq}
            </a>
            <a href="#visit" className="transition hover:text-[var(--brand-text)]">
              {t.nav.visit}
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3 flex-none">
            {/* Night / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? t.nav.lightModeLabel : t.nav.darkModeLabel}
              title={theme === 'dark' ? t.nav.lightModeLabel : t.nav.darkModeLabel}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)] transition duration-200 hover:border-[var(--brand-text)] hover:bg-[var(--surface-lavender)] cursor-pointer"
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>

            {/* EN | BM Pill Switch */}
            <div
              className="inline-flex items-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => switchLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[32px] sm:min-h-[34px] rounded-full px-2.5 sm:px-3 py-1 text-xs font-bold tracking-wide transition duration-200 ${
                  lang === 'en' ? 'bg-[var(--indigo)] text-[var(--indigo-fg)]' : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => switchLang('bm')}
                aria-pressed={lang === 'bm'}
                className={`min-h-[32px] sm:min-h-[34px] rounded-full px-2.5 sm:px-3 py-1 text-xs font-bold tracking-wide transition duration-200 ${
                  lang === 'bm' ? 'bg-[var(--indigo)] text-[var(--indigo-fg)]' : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
                }`}
              >
                BM
              </button>
            </div>

            <button
              type="button"
              onClick={() => openBooking('scaling')}
              className="btn-indigo hidden sm:inline-flex !min-h-[42px] !px-5 !py-2 !text-xs"
            >
              <span>{t.nav.book}</span>
              <ArrowUpRight size={15} className="arrow-diag" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)]"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown + Click-Outside Scrim */}
        {mobileMenuOpen && (
          <>
            <div
              className="fixed inset-x-0 top-[77px] bottom-0 z-30 bg-[var(--modal-backdrop)] backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative z-40 lg:hidden border-t border-[var(--hairline)] bg-[var(--canvas)] px-6 py-5 shadow-lg">
              <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[var(--hairline)]">
                {[
                  { href: '#treatments', label: t.nav.treatments },
                  { href: '#approach', label: t.nav.approach },
                  { href: '#reviews', label: t.nav.reviews },
                  { href: '#faq', label: t.nav.faq },
                  { href: '#visit', label: t.nav.visit },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif-editorial py-3 text-2xl text-[var(--ink)] hover:text-[var(--brand-text)]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <button type="button" onClick={() => openBooking('scaling')} className="btn-indigo mt-4 w-full">
                <span>{t.nav.book}</span>
                <ArrowUpRight size={16} className="arrow-diag" />
              </button>
            </div>
          </>
        )}
      </header>

      <main id="top">
        {/* ====================================================================
            2. Booking-First Editorial Hero
           ==================================================================== */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-8 pb-14 sm:pt-10 sm:pb-20">
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="#reviews"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-white)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] shadow-xs transition hover:border-[var(--brand-text)]"
              >
                <Sparkles size={13} className="flex-none text-[var(--blush)]" aria-hidden="true" />
                <span>
                  ★ {t.hero.eyebrowBase}
                  <span className="hidden sm:inline">{t.hero.eyebrowCity}</span>
                </span>
              </a>

              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-lavender)] px-3.5 py-1.5 text-xs font-semibold text-[var(--brand-text)]">
                <span
                  className={`h-2 w-2 rounded-full ${dayInfo.isOpen ? 'bg-[var(--indigo)]' : 'bg-[var(--blush)]'}`}
                  aria-hidden="true"
                />
                {liveStatusText}
              </span>
            </div>

            <h1 className="font-serif-editorial mt-5 text-[clamp(2.75rem,6vw,4.95rem)] leading-[1.02] text-[var(--ink)] text-balance">
              {t.hero.headlineLine1}{' '}
              <em className="italic text-[var(--hero-italic)]">{t.hero.headlineItalic}</em>{' '}
              {t.hero.headlineLine2}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--muted)]">
              {t.hero.subcopy}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button type="button" onClick={() => openBooking('scaling')} className="btn-indigo">
                <span>{t.hero.primaryCta}</span>
                <ArrowUpRight size={17} className="arrow-diag" />
              </button>
              <a href="#treatments" className="btn-outline">
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Editorial Photography Showcase (Constrained single-row desktop grid prevents overflow into marquee) */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-12 md:grid-rows-[minmax(0,1fr)] gap-5 items-stretch md:h-[520px]">
            <div className="photo-zoom md:col-span-8 relative min-h-0 overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[16/10] md:aspect-auto md:h-full">
              <div className="h-full w-full md:absolute md:inset-0">
                <ResponsivePhoto
                  photo={PHOTOS.heroChair}
                  alt="Sunlit modern dental treatment room inside Lembah Sireh Dental Clinic Kota Bharu"
                  sizes="(max-width: 767px) 92vw, (max-width: 1152px) 62vw, 720px"
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-full bg-[var(--header-bg)] px-4 py-2 text-xs font-semibold text-[var(--ink)] backdrop-blur-md border border-[var(--hairline)]">
                {t.hero.photoCaption}
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-5 min-h-0 md:h-full">
              <div className="photo-zoom relative flex-1 min-h-0 overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[4/3] md:aspect-auto">
                <div className="h-full w-full md:absolute md:inset-0">
                  <ResponsivePhoto
                    photo={PHOTOS.heroLounge}
                    alt="Lembah Sireh Dental Clinic reception lounge with illuminated wall logo"
                    sizes="(max-width: 767px) 92vw, 350px"
                    className="h-full w-full object-cover object-[center_32%] md:object-center"
                  />
                </div>
              </div>

              <div className="theme-surface flex-none rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-6">
                <div className="flex items-center gap-1.5 text-[var(--brand-text)]">
                  <span className="text-sm tracking-widest text-[var(--star-color)]" aria-label="5 stars">
                    ★★★★★
                  </span>
                  <span className="text-xs font-semibold text-[var(--muted)]">{t.hero.sideCardMeta}</span>
                </div>
                <p className="font-serif-editorial mt-2.5 text-2xl leading-snug text-[var(--ink)]">
                  {t.hero.sideCardQuote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. Subtle Infinite Marquee Strip
           ==================================================================== */}
        <section className="hairline-t hairline-b bg-[var(--surface-white)] py-4" aria-label="Clinic trust highlights">
          <div className="marquee-viewport">
            <div className="marquee-rail">
              {[0, 1].map((dup) => (
                <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
                  {t.marquee.map((item) => (
                    <div key={`${dup}-${item}`} className="flex items-center gap-9 whitespace-nowrap">
                      <span className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--brand-text)]">{item}</span>
                      <span className="text-[var(--blush)] text-sm" aria-hidden="true">
                        ✦
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            4. Expanding Service Rows (Signature Interaction)
           ==================================================================== */}
        <section id="treatments" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-2xl" data-reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
              {t.services.eyebrow}
            </p>
            <h2 className="font-serif-editorial mt-3 text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.06] text-[var(--ink)] text-balance">
              {t.services.heading}
            </h2>
            <p className="mt-4 text-base text-[var(--muted)]">{t.services.lead}</p>
          </div>

          <div className="mt-12 hairline-t" data-reveal>
            {t.services.items.map((service) => {
              const isOpen = openServiceId === service.id;
              const triggerId = `service-trigger-${service.id}`;
              const panelId = `service-panel-${service.id}`;
              return (
                <article
                  key={service.id}
                  data-open={isOpen}
                  className="service-row hairline-b transition-colors hover:bg-[var(--surface-row-hover)]"
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenServiceId(isOpen ? null : service.id)}
                    className="flex w-full items-center justify-between gap-4 py-6 sm:py-8 text-left cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-7">
                      <span className="text-xs font-bold tracking-[0.16em] text-[var(--brand-text)]">{service.num}</span>
                      <div>
                        <h3 className="font-serif-editorial text-[clamp(1.75rem,3vw,2.65rem)] leading-tight text-[var(--ink)]">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-sm text-[var(--muted)]">{service.short}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-none">
                      <span className="hidden md:inline-flex items-center rounded-full bg-[var(--surface-lavender)] px-3.5 py-1 text-xs font-semibold text-[var(--brand-text)]">
                        {service.tag}
                      </span>
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isOpen
                            ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                            : 'border-[var(--hairline-subtle)] bg-[var(--surface-white)] text-[var(--brand-text)]'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={18} className="service-plus-icon" />
                      </span>
                    </div>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    className="service-accordion"
                  >
                    <div className="service-accordion-inner">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 pb-8 pt-1 sm:pl-12">
                        <div className="md:col-span-7 flex flex-col justify-between gap-5">
                          <div>
                            <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-body)]">
                              {service.description}
                            </p>
                            <div className="mt-5">
                              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                                {t.services.expectLabel}
                              </div>
                              <ul className="mt-2.5 space-y-2">
                                {service.expects.map((point) => (
                                  <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                                    <Check size={16} className="mt-0.5 flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div>
                            <button
                              type="button"
                              onClick={() => openBooking(service.id)}
                              className="btn-indigo !min-h-[44px] !px-5 !text-xs sm:!text-sm"
                            >
                              <span>{t.services.selectCta}</span>
                              <ArrowUpRight size={16} className="arrow-diag" />
                            </button>
                          </div>
                        </div>

                        <div className="md:col-span-5">
                          <div className="photo-zoom overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender)] aspect-[4/3]">
                            <ResponsivePhoto
                              photo={PHOTOS[service.photoKey]}
                              alt={service.imageAlt}
                              sizes="(max-width: 767px) 92vw, 420px"
                              className={`h-full w-full object-cover ${
                                service.id === 'braces' ? 'object-[center_22%]' : 'object-center'
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ====================================================================
            5. Typewriter Testimonials Spotlight (Calm Boutique Card Stage)
           ==================================================================== */}
        <section
          id="reviews"
          className="hairline-t hairline-b bg-[var(--surface-lavender)] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-8" data-reveal>
            <div
              className="theme-surface rounded-3xl border px-6 py-10 sm:px-12 sm:py-14"
              style={{
                backgroundColor: 'var(--review-card-bg)',
                borderColor: 'var(--review-card-border)',
                boxShadow: 'var(--review-card-shadow)',
              }}
            >
              <div className="mb-8 flex flex-col items-center gap-3.5 text-center">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                  <Sparkles size={13} className="text-[var(--blush)]" aria-hidden="true" />
                  {t.testimonials.eyebrow}
                </p>
                <a
                  href={CLINIC.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-lavender)] px-4 py-1.5 text-xs font-semibold text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)]"
                >
                  <span className="text-[var(--star-color)]" aria-hidden="true">
                    ★
                  </span>
                  <span>{t.testimonials.badge}</span>
                  <ArrowUpRight size={13} className="arrow-diag" aria-hidden="true" />
                </a>
              </div>

              <TypewriterTestimonial
                quotes={t.testimonials.quotes}
                lang={lang}
                pauseLabel={t.testimonials.pauseLabel}
                playLabel={t.testimonials.playLabel}
              />
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. Interactive Care & Payment Toggle (Single Visit vs. Ongoing Plans)
           ==================================================================== */}
        <section id="approach" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8" data-reveal>
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                {t.care.eyebrow}
              </p>
              <h2 className="font-serif-editorial mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.06] text-[var(--ink)] text-balance">
                {t.care.heading}
              </h2>
              <p className="mt-4 text-base text-[var(--muted)]">{t.care.lead}</p>
            </div>

            {/* Segmented Pill Toggle */}
            <div
              className="inline-flex self-start rounded-full border border-[var(--hairline-subtle)] bg-[var(--surface-lavender)] p-1"
              role="tablist"
              aria-label="Care options toggle"
              onKeyDown={onCareTabKeyDown}
            >
              <button
                id="care-tab-single"
                type="button"
                role="tab"
                aria-selected={careTab === 'single'}
                aria-controls="care-tabpanel"
                onClick={() => setCareTab('single')}
                className={`min-h-[42px] rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  careTab === 'single'
                    ? 'bg-[var(--indigo)] text-[var(--indigo-fg)] shadow-sm'
                    : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
                }`}
              >
                {t.care.tabs.single}
              </button>
              <button
                id="care-tab-plans"
                type="button"
                role="tab"
                aria-selected={careTab === 'plans'}
                aria-controls="care-tabpanel"
                onClick={() => setCareTab('plans')}
                className={`min-h-[42px] rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  careTab === 'plans'
                    ? 'bg-[var(--indigo)] text-[var(--indigo-fg)] shadow-sm'
                    : 'text-[var(--muted)] hover:text-[var(--brand-text)]'
                }`}
              >
                {t.care.tabs.plans}
              </button>
            </div>
          </div>

          <div
            id="care-tabpanel"
            role="tabpanel"
            aria-labelledby={careTab === 'single' ? 'care-tab-single' : 'care-tab-plans'}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            data-reveal
          >
            {activeCareCards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-3xl border border-[var(--hairline)] bg-[var(--surface-white)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-text)] hover:shadow-lg hover:shadow-black/10"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-lavender)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                    {card.note}
                  </span>
                  <h3 className="font-serif-editorial mt-4 text-3xl leading-tight text-[var(--ink)]">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{card.desc}</p>
                </div>

                <div className="mt-7 pt-3 hairline-t">
                  <button
                    type="button"
                    onClick={() => openBooking(card.serviceId)}
                    className="group inline-flex min-h-[44px] items-center gap-2 py-2 text-sm font-semibold text-[var(--brand-text)] transition duration-200 cursor-pointer"
                  >
                    <span>{t.care.bookThis}</span>
                    <ArrowRight size={15} className="arrow-right" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Transparent Amenities Strip (Balanced 3-column grid on md+) */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-lavender-soft)] px-6 py-4 text-xs sm:text-sm font-medium text-[var(--ink)]">
            <span className="inline-flex items-center md:justify-center gap-2">
              <MapPin size={17} className="flex-none text-[var(--brand-text)]" aria-hidden="true" />
              <span>{t.care.perks[0]}</span>
            </span>
            <span className="inline-flex items-center md:justify-center gap-2">
              <CreditCard size={17} className="flex-none text-[var(--brand-text)]" aria-hidden="true" />
              <span>{t.care.perks[1]}</span>
            </span>
            <span className="inline-flex items-center md:justify-center gap-2">
              <Calendar size={17} className="flex-none text-[var(--brand-text)]" aria-hidden="true" />
              <span>{t.care.perks[2]}</span>
            </span>
          </div>
        </section>

        {/* ====================================================================
            6b. Kota Bharu Local Patient FAQ (Matches FAQPage JSON-LD)
           ==================================================================== */}
        <section id="faq" className="hairline-t hairline-b bg-[var(--surface-lavender)] py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="max-w-2xl" data-reveal>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                {t.faq.eyebrow}
              </p>
              <h2 className="font-serif-editorial mt-3 text-[clamp(2.2rem,4.3vw,3.4rem)] leading-[1.06] text-[var(--ink)] text-balance">
                {t.faq.heading}
              </h2>
              <p className="mt-4 text-base text-[var(--muted)]">{t.faq.lead}</p>
            </div>

            <div className="mt-10 hairline-t" data-reveal>
              {t.faq.items.map((item) => {
                const isOpen = openFaqId === item.id;
                const triggerId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;
                return (
                  <article
                    key={item.id}
                    data-open={isOpen}
                    className="service-row hairline-b transition-colors hover:bg-[var(--surface-faq-hover)]"
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 sm:py-6 text-left cursor-pointer"
                    >
                      <h3 className="font-serif-editorial text-2xl sm:text-[1.75rem] leading-snug text-[var(--ink)]">
                        {item.q}
                      </h3>
                      <span
                        className={`inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border transition-colors duration-300 ${
                          isOpen
                            ? 'border-[var(--indigo)] bg-[var(--indigo)] text-[var(--indigo-fg)]'
                            : 'border-[var(--hairline-subtle)] bg-[var(--surface-white)] text-[var(--brand-text)]'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={17} className="service-plus-icon" />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                      className="service-accordion"
                    >
                      <div className="service-accordion-inner">
                        <p className="pb-6 pr-12 text-sm sm:text-base leading-relaxed text-[var(--muted)]">{item.a}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            7. Location, Social & Final CTA Footer
           ==================================================================== */}
        <section id="visit" className="bg-[var(--visit-band-bg)] pt-20 pb-14 sm:pt-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start" data-reveal>
              {/* Left: Clinic Brand, Map Facade, Address, Social */}
              <div className="lg:col-span-6 space-y-6">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--blush)]" aria-hidden="true" />
                  {t.visit.eyebrow}
                </p>
                <h2 className="font-serif-editorial text-[clamp(2.2rem,4.2vw,3.35rem)] leading-[1.06] text-[var(--ink)] text-balance">
                  {t.visit.heading}
                </h2>

                <div className="theme-surface overflow-hidden rounded-3xl border border-[var(--hairline)] bg-[var(--visit-card-bg)] isolate">
                  <div className="relative h-[240px] sm:h-[260px] w-full bg-[var(--surface-lavender)]">
                    <iframe
                      title="Google Map — Lembah Sireh Dental Clinic Kota Bharu (Opposite Lotus's Lembah Sireh)"
                      src={CLINIC.mapEmbedSrc}
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                    <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#4A3D83]/92 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm">
                      <MapPin size={12} className="text-[var(--blush)]" aria-hidden="true" />
                      {t.visit.mapBadge}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="mt-1 flex-none text-[var(--brand-text)]" aria-hidden="true" />
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
                          {t.visit.addressLabel}
                        </div>
                        <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink)]">{CLINIC.address}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={CLINIC.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline !min-h-[44px] !px-4 !text-xs"
                      >
                        <span>{t.visit.directions}</span>
                        <ArrowUpRight size={14} className="arrow-diag" />
                      </a>
                      <a
                        href={CLINIC.phoneHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--surface-lavender)] px-4 py-2.5 text-xs font-semibold text-[var(--brand-text)] transition hover:bg-[var(--indigo)] hover:text-[var(--indigo-fg)]"
                      >
                        <Phone size={14} />
                        <span>{CLINIC.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Life Handles */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                    {t.visit.socialTitle}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {[
                      { label: 'Instagram', href: CLINIC.instagram },
                      { label: 'TikTok', href: CLINIC.tiktok },
                      { label: 'Facebook', href: CLINIC.facebook },
                      { label: 'Google Maps', href: CLINIC.maps },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--canvas)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition duration-200 hover:border-[var(--brand-text)] hover:text-[var(--brand-text)]"
                      >
                        <span>{s.label}</span>
                        <ArrowUpRight size={13} className="arrow-diag" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Operating Hours Card + First Visit Quick Guide (balances bottom-right space) */}
              <div className="lg:col-span-6 space-y-6">
                <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--visit-card-bg)] p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Clock size={18} className="text-[var(--brand-text)]" aria-hidden="true" />
                      <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[var(--ink)]">
                        {t.visit.hoursLabel}
                      </h3>
                    </div>
                    <span className="rounded-full bg-[var(--surface-lavender)] px-3 py-1 text-xs font-semibold text-[var(--brand-text)]">
                      GMT+8
                    </span>
                  </div>

                  <div className="mt-5 divide-y divide-[var(--hairline)] text-sm">
                    {t.visit.days.map((row) => {
                      const isToday = dayInfo.hydrated && row.idx === dayInfo.day;
                      return (
                        <div
                          key={row.name}
                          className={`flex items-center justify-between py-3 px-3 rounded-xl ${
                            isToday ? 'bg-[var(--surface-lavender)] font-semibold' : ''
                          }`}
                        >
                          <span className="flex items-center gap-2 text-[var(--ink)]">
                            {isToday && <span className="h-1.5 w-1.5 rounded-full bg-[var(--indigo)]" aria-hidden="true" />}
                            {row.name}
                          </span>
                          <span
                            className={
                              row.closed
                                ? 'rounded-full bg-[var(--blush-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-closed-text)]'
                                : 'font-medium text-[var(--brand-text)]'
                            }
                          >
                            {row.time}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="theme-surface rounded-3xl border border-[var(--hairline)] bg-[var(--visit-card-bg)] p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                    {t.visit.firstVisitLabel}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {t.visit.firstVisitPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--muted)]">
                        <Check size={16} className="mt-0.5 flex-none text-[var(--status-closed-text)]" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Final Large Serif CTA Block */}
            <div
              className="mt-16 rounded-3xl border border-[var(--hairline)] bg-[var(--surface-lavender)] px-6 py-12 sm:px-12 sm:py-16 text-center"
              data-reveal
            >
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                <Sparkles size={13} className="text-[var(--blush)]" aria-hidden="true" />
                {t.visit.ctaEyebrow}
              </p>
              <h2 className="font-serif-editorial mx-auto mt-3 max-w-2xl text-[clamp(2.35rem,5vw,4rem)] leading-[1.04] text-[var(--ink)] text-balance">
                {t.visit.ctaTitle}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[var(--muted)]">{t.visit.ctaSub}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <button type="button" onClick={() => openBooking('scaling')} className="btn-indigo">
                  <span>{t.visit.ctaBtn}</span>
                  <ArrowUpRight size={17} className="arrow-diag" />
                </button>
                <a href={CLINIC.phoneHref} className="btn-outline bg-[var(--surface-white)]">
                  <span>{t.visit.callBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="hairline-t bg-[var(--canvas)] pt-10 pb-28 md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-5 sm:px-8">
          <div className="flex flex-col gap-3">
            <picture className="brand-logo-light self-start">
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
              className="brand-logo-dark h-16 sm:h-20 w-auto self-start"
              width={100}
              height={80}
              loading="lazy"
              decoding="async"
            />
            <p className="text-xs text-[var(--subtle-text)]">
              {CLINIC.name} ({CLINIC.localName}) · KB Waterfront, Kota Bharu, Kelantan
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[var(--brand-text)]">
            <a href={lang === 'en' ? '/bm/' : '/'} className="hover:underline">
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
      </footer>

      {/* Mobile Floating Bottom Book a Visit Pill Bar (<768px; hidden when menu drawer or modal is open) */}
      {!mobileMenuOpen && !modalOpen && (
        <div className="fixed inset-x-4 bottom-4 z-40 md:hidden">
          <div className="mx-auto flex max-w-sm items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--dock-bg)] p-1.5 shadow-[var(--dock-shadow)] backdrop-blur-md">
            <a
              href={CLINIC.maps}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Google Maps Directions"
              className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-white)] text-[var(--brand-text)]"
            >
              <MapPin size={18} />
            </a>
            <button type="button" onClick={() => openBooking('scaling')} className="btn-indigo flex-1 !min-h-[44px] !text-sm">
              <span>{t.nav.book}</span>
              <ArrowUpRight size={16} className="arrow-diag" />
            </button>
          </div>
        </div>
      )}

      {/* Signature Two-Step WhatsApp Booking Modal */}
      <BookingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={modalService}
        lang={lang}
        dayInfo={dayInfo}
      />
    </div>
  );
}
