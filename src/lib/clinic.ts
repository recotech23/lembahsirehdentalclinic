import type { DayInfo, Lang, PhotoMeta, UpcomingDay } from '../types/site';

export const WA_BASE = 'https://wa.me/601137521600?text=';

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

export const TIME_SLOTS: Array<{ label: string; minutes: number }> = [
  { label: '9:30 AM', minutes: 9 * 60 + 30 },
  { label: '10:30 AM', minutes: 10 * 60 + 30 },
  { label: '11:30 AM', minutes: 11 * 60 + 30 },
  { label: '2:00 PM', minutes: 14 * 60 },
  { label: '3:30 PM', minutes: 15 * 60 + 30 },
  { label: '4:45 PM', minutes: 16 * 60 + 45 },
];

export const LAST_SLOT_MINUTES = TIME_SLOTS[TIME_SLOTS.length - 1].minutes;
export const BOOKING_LEAD_BUFFER_MIN = 15;

export const PHOTOS: Record<string, PhotoMeta> = {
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

export const DEFAULT_SSR_DAY_INFO: DayInfo = {
  day: 1,
  isOpen: true,
  minutes: 10 * 60,
  hydrated: false,
};

export function getMalaysiaDayInfo(): DayInfo {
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

export function getUpcomingDays(lang: Lang, currentMinutes: number): UpcomingDay[] {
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

export function buildWhatsAppUrl(message: string): string {
  return `${WA_BASE}${encodeURIComponent(message)}`;
}

export const GENERAL_WHATSAPP_ENQUIRY_TEXT: Record<Lang, string> = {
  en: 'Hi, I would like to enquire about your dental services.',
  bm: 'Hai, saya ingin bertanya tentang perkhidmatan pergigian klinik anda.',
};

export function buildGeneralWhatsAppEnquiryUrl(lang: Lang): string {
  return buildWhatsAppUrl(GENERAL_WHATSAPP_ENQUIRY_TEXT[lang]);
}
