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
  Phone,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';

type Lang = 'en' | 'bm';
type ServiceId = 'scaling' | 'braces' | 'wisdom' | 'checkup';
type CareTab = 'single' | 'plans';

const WA_BASE = 'https://wa.me/601137521600?text=';
const CLINIC = {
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
};

const TIME_SLOTS = ['9:30 AM', '10:30 AM', '11:30 AM', '2:00 PM', '3:30 PM', '4:45 PM'];

function getMalaysiaDayInfo() {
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
  return { day, isOpen, minutes };
}

function getUpcomingDays(lang: Lang) {
  const days: Array<{
    key: string;
    shortDay: string;
    dateNum: string;
    fullLabel: string;
    isTuesday: boolean;
  }> = [];

  const locale = lang === 'bm' ? 'ms-MY' : 'en-MY';
  const now = new Date();

  for (let i = 0; i < 7; i += 1) {
    const d = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
    const weekdayEn = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kuala_Lumpur',
      weekday: 'short',
    }).format(d);
    const isTuesday = weekdayEn === 'Tue';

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
    });
  }
  return days;
}

const COPY = {
  en: {
    nav: {
      treatments: 'Treatments',
      approach: 'Approach',
      reviews: 'Reviews',
      visit: 'Visit',
      book: 'Book a Visit',
    },
    hero: {
      eyebrow: '★ 4.8 Rated (106 Reviews) · KB Waterfront, Kota Bharu',
      openNow: 'Open Today until 6:00 PM',
      closedTue: 'Closed Tuesdays · Opens Wed 9:30 AM',
      closedNow: 'Opens 9:30 AM – 6:00 PM (Closed Tue)',
      headlineLine1: 'Gentle dental care,',
      headlineItalic: 'clearly explained',
      headlineLine2: '— so every visit feels calm.',
      subcopy:
        'Whether it’s your first scaling in years, braces, or a wisdom tooth check, our friendly doctors at KB Waterfront explain every step patiently before we begin.',
      primaryCta: 'Book Your Visit',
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
          image: '/images/real/GBP_clinic_display_shelf.jpg',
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
          image: '/images/real/clinic-team.jpg',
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
          image: '/images/real/GBP_cbct_xray_room.jpg',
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
          image: '/images/real/GBP_waiting_room_seating.jpg',
          imageAlt: 'Calm, warm-lit waiting lounge inside Lembah Sireh Dental Clinic at KB Waterfront',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Patient Voices · Kota Bharu',
      badge: '4.8★ on Google · 106 Reviews',
      readAll: 'Read on Google Maps',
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
    visit: {
      eyebrow: 'Visit Klinik Gigi Lembah Sireh',
      heading: "Opposite Lotus's Lembah Sireh — gentle, stress-free dental care.",
      mapBadge: "Opposite Lotus's · Tingkat 1",
      addressLabel: 'Clinic Address',
      hoursLabel: 'Operating Hours',
      closedLabel: 'Closed',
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
      ctaBtn: 'Book Your Visit',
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
      timeLabel: 'Preferred time (9:30 AM – 6:00 PM)',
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
    nav: {
      treatments: 'Rawatan',
      approach: 'Kenapa Kami',
      reviews: 'Review',
      visit: 'Lokasi',
      book: 'Booking Slot',
    },
    hero: {
      eyebrow: '★ 4.8 di Google (106 Review) · KB Waterfront, Kota Bharu',
      openNow: 'Buka Hari Ini sampai 6:00 PTG',
      closedTue: 'Tutup Hari Selasa · Buka Rabu 9:30 PG',
      closedNow: 'Buka 9:30 PG – 6:00 PTG (Tutup Selasa)',
      headlineLine1: 'Rawatan gigi lembut,',
      headlineItalic: 'doktor terangkan satu-satu',
      headlineLine2: '— baru hati rasa tenang.',
      subcopy:
        'Nak cuci gigi, buat braces, atau cabut gigi bongsu? Jangan risau — doktor dan staf kami di KB Waterfront akan terangkan semua dulu sebelum mula, ikut keselesaan anda.',
      primaryCta: 'Booking Slot Sekarang',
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
          image: '/images/real/GBP_clinic_display_shelf.jpg',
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
          image: '/images/real/clinic-team.jpg',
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
          image: '/images/real/GBP_cbct_xray_room.jpg',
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
          image: '/images/real/GBP_waiting_room_seating.jpg',
          imageAlt: 'Ruang menunggu yang tenang dan moden di Klinik Gigi Lembah Sireh KB Waterfront',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Apa Kata Pesakit · Kota Bharu',
      badge: '4.8★ di Google · 106 Review',
      readAll: 'Baca di Google Maps',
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
    visit: {
      eyebrow: 'Datang ke Klinik Gigi Lembah Sireh',
      heading: "Berhadapan Lotus's Lembah Sireh — rawatan pergigian yang lembut dan tanpa rasa risau.",
      mapBadge: "Berhadapan Lotus's · Tingkat 1",
      addressLabel: 'Alamat Klinik',
      hoursLabel: 'Waktu Operasi',
      closedLabel: 'Tutup',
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
      ctaBtn: 'Booking Slot Sekarang',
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
      timeLabel: 'Pilih masa (9:30 PG – 6:00 PTG)',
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
}: {
  quotes: Array<{ text: string; detail: string }>;
  lang: Lang;
}) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [reduced, setReduced] = useState(false);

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
      return;
    }

    let charIdx = 0;
    setDisplayed('');
    let advanceTimer: number | undefined;

    const typeTimer = window.setInterval(() => {
      charIdx += 1;
      setDisplayed(current.text.slice(0, charIdx));
      if (charIdx >= current.text.length) {
        window.clearInterval(typeTimer);
        advanceTimer = window.setTimeout(() => {
          setIndex((prev) => (prev + 1) % quotes.length);
        }, 4200);
      }
    }, 32);

    return () => {
      window.clearInterval(typeTimer);
      if (advanceTimer) window.clearTimeout(advanceTimer);
    };
  }, [current.text, quotes.length, reduced, lang]);

  const goPrev = () => setIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  const goNext = () => setIndex((prev) => (prev + 1) % quotes.length);

  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="min-h-[140px] sm:min-h-[155px] flex items-center justify-center">
        <blockquote className="font-serif-editorial text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.12] text-[#1D1A27]">
          “{displayed}
          <span className="typewriter-cursor" aria-hidden="true" />”
        </blockquote>
      </div>

      <p className="mt-5 text-sm font-medium text-[#666275]">{current.detail}</p>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous patient quote"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(78,61,130,0.18)] bg-white text-[#4A3D83] transition hover:border-[#4A3D83] hover:bg-[#FAF9FC]"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Select patient quote">
          {quotes.map((q, i) => (
            <button
              key={q.text}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Quote ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? 'w-7 bg-[#4A3D83]' : 'w-2 bg-[#EFA8C1]/65 hover:bg-[#EFA8C1]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next patient quote"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(78,61,130,0.18)] bg-white text-[#4A3D83] transition hover:border-[#4A3D83] hover:bg-[#FAF9FC]"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

function BookingModal({
  open,
  onClose,
  initialService,
  lang,
}: {
  open: boolean;
  onClose: () => void;
  initialService: ServiceId;
  lang: Lang;
}) {
  const t = COPY[lang];
  const upcomingDays = useMemo(() => getUpcomingDays(lang), [lang]);
  const firstOpenDay = useMemo(() => upcomingDays.find((d) => !d.isTuesday)?.fullLabel ?? '', [upcomingDays]);

  const [step, setStep] = useState<1 | 2>(1);
  const [serviceId, setServiceId] = useState<ServiceId>(initialService);
  const [selectedDay, setSelectedDay] = useState<string>(firstOpenDay);
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[0]);
  const [patientName, setPatientName] = useState('');
  const [comfortNote, setComfortNote] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setServiceId(initialService);
      setStep(1);
      if (!selectedDay || !upcomingDays.some((d) => d.fullLabel === selectedDay && !d.isTuesday)) {
        setSelectedDay(firstOpenDay);
      }
    }
  }, [open, initialService, firstOpenDay, selectedDay, upcomingDays]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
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

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1D1A27]/45 p-0 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-card relative w-full max-w-xl max-h-[92svh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FAF9FC] p-6 sm:p-8 shadow-2xl border border-[rgba(78,61,130,0.14)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#4A3D83]">
              <Sparkles size={13} className="text-[#EFA8C1]" aria-hidden="true" />
              {step === 1 ? t.modal.step1Label : t.modal.step2Label}
            </p>
            <h2 id="booking-modal-title" className="font-serif-editorial mt-1.5 text-3xl sm:text-4xl text-[#1D1A27]">
              {step === 1 ? t.modal.title1 : t.modal.title2}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[rgba(78,61,130,0.14)] bg-white text-[#1D1A27] transition hover:border-[#4A3D83] hover:text-[#4A3D83]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-[#F2EFF7]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#4A3D83] to-[#EFA8C1] transition-all duration-300"
            style={{ width: step === 1 ? '50%' : '100%' }}
          />
        </div>

        {step === 1 ? (
          <div className="mt-6 space-y-6">
            {/* Focus selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#666275]">
                {t.modal.focusLabel}
              </label>
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {t.services.items.map((item) => {
                  const active = item.id === serviceId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setServiceId(item.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                        active
                          ? 'border-[#4A3D83] bg-[#4A3D83] text-white shadow-sm'
                          : 'border-[rgba(78,61,130,0.14)] bg-white text-[#1D1A27] hover:border-[#4A3D83]/50'
                      }`}
                    >
                      <span>{item.title}</span>
                      {active && <Check size={15} className="flex-none text-[#EFA8C1]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Day selector (Tuesdays grayed out / disabled) */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#666275]">
                {t.modal.dayLabel}
              </label>
              <div className="mt-2.5 grid grid-cols-4 sm:grid-cols-7 gap-2">
                {upcomingDays.map((day) => {
                  const active = !day.isTuesday && selectedDay === day.fullLabel;
                  return (
                    <button
                      key={day.key}
                      type="button"
                      disabled={day.isTuesday}
                      onClick={() => setSelectedDay(day.fullLabel)}
                      aria-label={day.isTuesday ? `${day.fullLabel} — Closed` : day.fullLabel}
                      className={`flex flex-col items-center justify-center rounded-2xl border px-2 py-2.5 text-center transition ${
                        day.isTuesday
                          ? 'cursor-not-allowed border-dashed border-[rgba(78,61,130,0.12)] bg-[#F2EFF7]/60 text-[#666275]/55'
                          : active
                          ? 'border-[#4A3D83] bg-[#4A3D83] text-white shadow-sm'
                          : 'border-[rgba(78,61,130,0.14)] bg-white text-[#1D1A27] hover:border-[#4A3D83]/60'
                      }`}
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wide opacity-80">
                        {day.shortDay}
                      </span>
                      <span className="mt-0.5 text-xs font-bold">{day.dateNum}</span>
                      {day.isTuesday && (
                        <span className="mt-0.5 text-[10px] font-semibold text-[#C86E8C]">{t.modal.closedShort}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time slot selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#666275]">
                {t.modal.timeLabel}
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {TIME_SLOTS.map((slot) => {
                  const active = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                        active
                          ? 'border-[#4A3D83] bg-[#4A3D83] text-white'
                          : 'border-[rgba(78,61,130,0.16)] bg-white text-[#1D1A27] hover:border-[#4A3D83]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <button type="button" onClick={() => setStep(2)} className="btn-indigo w-full">
                <span>{t.modal.nextBtn}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Selected summary */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgba(78,61,130,0.14)] bg-[#F2EFF7] px-4 py-3 text-sm">
              <div className="space-y-0.5">
                <div className="font-semibold text-[#4A3D83]">{chosenServiceTitle}</div>
                <div className="text-xs text-[#666275]">
                  {selectedDay} · {selectedTime}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#4A3D83] border border-[rgba(78,61,130,0.14)] hover:border-[#4A3D83]"
              >
                <ArrowLeft size={13} />
                {t.modal.backBtn}
              </button>
            </div>

            <div>
              <label htmlFor="booking-name" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#666275]">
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
                className="mt-2 w-full rounded-2xl border border-[rgba(78,61,130,0.2)] bg-white px-4 py-3 text-sm text-[#1D1A27] placeholder:text-[#666275]/60 focus:border-[#4A3D83] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="booking-note" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#666275]">
                {t.modal.noteLabel}
              </label>
              <textarea
                id="booking-note"
                rows={2}
                value={comfortNote}
                onChange={(e) => setComfortNote(e.target.value)}
                placeholder={t.modal.notePlaceholder}
                className="mt-2 w-full rounded-2xl border border-[rgba(78,61,130,0.2)] bg-white px-4 py-3 text-sm text-[#1D1A27] placeholder:text-[#666275]/60 focus:border-[#4A3D83] focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {t.modal.quickNotes.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setComfortNote(chip)}
                    className="rounded-full border border-[rgba(78,61,130,0.14)] bg-white px-3 py-1 text-xs font-medium text-[#666275] transition hover:border-[#EFA8C1] hover:text-[#4A3D83]"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <button type="submit" disabled={!patientName.trim()} className="btn-indigo w-full">
                <span>{t.modal.submitBtn}</span>
                <ArrowUpRight size={17} />
              </button>
              <p className="mt-3 text-center text-xs text-[#666275]">{t.modal.disclaimer}</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openServiceId, setOpenServiceId] = useState<ServiceId | null>('scaling');
  const [careTab, setCareTab] = useState<CareTab>('single');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<ServiceId>('scaling');
  const [dayInfo, setDayInfo] = useState(() => getMalaysiaDayInfo());

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'bm' ? 'ms' : 'en';
  }, [lang]);

  useEffect(() => {
    const interval = window.setInterval(() => setDayInfo(getMalaysiaDayInfo()), 60000);
    return () => window.clearInterval(interval);
  }, []);

  // Scroll Reveal Observer
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#1D1A27]">
      {/* ====================================================================
          1. Minimal Sticky Header
         ==================================================================== */}
      <header className="sticky top-0 z-40 border-b border-[rgba(78,61,130,0.12)] bg-[#FAF9FC]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex items-center py-1 flex-none" aria-label={CLINIC.name}>
            <img
              src="/logo-horizontal.png"
              alt="Lembah Sireh Dental Clinic"
              className="h-9 sm:h-11 w-auto"
              width={182}
              height={44}
            />
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#666275]">
            <a href="#treatments" className="transition hover:text-[#4A3D83]">
              {t.nav.treatments}
            </a>
            <a href="#approach" className="transition hover:text-[#4A3D83]">
              {t.nav.approach}
            </a>
            <a href="#reviews" className="transition hover:text-[#4A3D83]">
              {t.nav.reviews}
            </a>
            <a href="#visit" className="transition hover:text-[#4A3D83]">
              {t.nav.visit}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* EN | BM Pill Switch */}
            <div
              className="inline-flex items-center rounded-full border border-[rgba(78,61,130,0.14)] bg-[#F2EFF7] p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-full px-2.5 py-1.5 text-xs font-bold tracking-wide transition ${
                  lang === 'en' ? 'bg-[#4A3D83] text-white' : 'text-[#666275] hover:text-[#4A3D83]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('bm')}
                aria-pressed={lang === 'bm'}
                className={`rounded-full px-2.5 py-1.5 text-xs font-bold tracking-wide transition ${
                  lang === 'bm' ? 'bg-[#4A3D83] text-white' : 'text-[#666275] hover:text-[#4A3D83]'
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
              <ArrowUpRight size={15} />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[rgba(78,61,130,0.16)] bg-white text-[#4A3D83]"
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[rgba(78,61,130,0.12)] bg-[#FAF9FC] px-6 py-5 shadow-lg">
            <nav className="flex flex-col divide-y divide-[rgba(78,61,130,0.1)]">
              {[
                { href: '#treatments', label: t.nav.treatments },
                { href: '#approach', label: t.nav.approach },
                { href: '#reviews', label: t.nav.reviews },
                { href: '#visit', label: t.nav.visit },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif-editorial py-3 text-2xl text-[#1D1A27] hover:text-[#4A3D83]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <button type="button" onClick={() => openBooking('scaling')} className="btn-indigo mt-4 w-full">
              <span>{t.nav.book}</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        )}
      </header>

      <main id="top">
        {/* ====================================================================
            2. Booking-First Editorial Hero
           ==================================================================== */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="#reviews"
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(78,61,130,0.14)] bg-white px-4 py-1.5 text-xs font-semibold text-[#1D1A27] shadow-xs transition hover:border-[#4A3D83]/40"
              >
                <Sparkles size={13} className="text-[#EFA8C1]" aria-hidden="true" />
                <span>{t.hero.eyebrow}</span>
              </a>

              <span className="inline-flex items-center gap-2 rounded-full bg-[#F2EFF7] px-3.5 py-1.5 text-xs font-semibold text-[#4A3D83]">
                <span
                  className={`h-2 w-2 rounded-full ${dayInfo.isOpen ? 'bg-[#4A3D83]' : 'bg-[#EFA8C1]'}`}
                  aria-hidden="true"
                />
                {liveStatusText}
              </span>
            </div>

            <h1 className="font-serif-editorial mt-7 text-[clamp(2.85rem,6.3vw,5.15rem)] leading-[1.02] text-[#1D1A27] text-balance">
              {t.hero.headlineLine1}{' '}
              <em className="italic text-[#4A3D83]">{t.hero.headlineItalic}</em>{' '}
              {t.hero.headlineLine2}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#666275]">
              {t.hero.subcopy}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <button type="button" onClick={() => openBooking('scaling')} className="btn-indigo">
                <span>{t.hero.primaryCta}</span>
                <ArrowUpRight size={17} />
              </button>
              <a href="#treatments" className="btn-outline">
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Editorial Photography Showcase */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch" data-reveal>
            <div className="photo-zoom md:col-span-8 relative overflow-hidden rounded-3xl border border-[rgba(78,61,130,0.12)] bg-[#F2EFF7] aspect-[16/10] md:aspect-auto md:min-h-[430px]">
              <img
                src="/images/real/GBP_dental_treatment_chair_room.jpg"
                alt="Sunlit modern dental treatment room inside Lembah Sireh Dental Clinic Kota Bharu"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-full bg-[#FAF9FC]/92 px-4 py-2 text-xs font-semibold text-[#1D1A27] backdrop-blur-md border border-[rgba(78,61,130,0.12)]">
                {t.hero.photoCaption}
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-5">
              <div className="photo-zoom relative flex-1 overflow-hidden rounded-3xl border border-[rgba(78,61,130,0.12)] bg-[#F2EFF7] aspect-[4/3] md:aspect-auto">
                <img
                  src="/images/real/GBP_waiting_lounge_logo_wall.jpg"
                  alt="Lembah Sireh Dental Clinic reception lounge with illuminated wall logo"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="rounded-3xl border border-[rgba(78,61,130,0.12)] bg-[#F2EFF7] p-6">
                <div className="flex items-center gap-1.5 text-[#4A3D83]">
                  <span className="text-sm tracking-widest text-[#EFA8C1]" aria-label="5 stars">
                    ★★★★★
                  </span>
                  <span className="text-xs font-semibold text-[#666275]">{t.hero.sideCardMeta}</span>
                </div>
                <p className="font-serif-editorial mt-2.5 text-2xl leading-snug text-[#1D1A27]">
                  {t.hero.sideCardQuote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. Subtle Infinite Marquee Strip
           ==================================================================== */}
        <section className="hairline-t hairline-b bg-white py-4" aria-label="Clinic trust highlights">
          <div className="marquee-viewport">
            <div className="marquee-rail">
              {[0, 1].map((dup) => (
                <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
                  {t.marquee.map((item) => (
                    <div key={`${dup}-${item}`} className="flex items-center gap-9 whitespace-nowrap">
                      <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#4A3D83]">{item}</span>
                      <span className="text-[#EFA8C1] text-sm" aria-hidden="true">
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
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3D83]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EFA8C1]" aria-hidden="true" />
              {t.services.eyebrow}
            </p>
            <h2 className="font-serif-editorial mt-3 text-[clamp(2.25rem,4.5vw,3.6rem)] leading-[1.06] text-[#1D1A27]">
              {t.services.heading}
            </h2>
            <p className="mt-4 text-base text-[#666275]">{t.services.lead}</p>
          </div>

          <div className="mt-12 hairline-t" data-reveal>
            {t.services.items.map((service) => {
              const isOpen = openServiceId === service.id;
              return (
                <article
                  key={service.id}
                  data-open={isOpen}
                  className="service-row hairline-b transition-colors hover:bg-[#F2EFF7]/45"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenServiceId(isOpen ? null : service.id)}
                    className="flex w-full items-center justify-between gap-4 py-6 sm:py-8 text-left cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-7">
                      <span className="text-xs font-bold tracking-[0.16em] text-[#4A3D83]">{service.num}</span>
                      <div>
                        <h3 className="font-serif-editorial text-[clamp(1.75rem,3vw,2.65rem)] leading-tight text-[#1D1A27]">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#666275]">{service.short}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-none">
                      <span className="hidden md:inline-flex items-center rounded-full bg-[#F2EFF7] px-3.5 py-1 text-xs font-semibold text-[#4A3D83]">
                        {service.tag}
                      </span>
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isOpen
                            ? 'border-[#4A3D83] bg-[#4A3D83] text-white'
                            : 'border-[rgba(78,61,130,0.2)] bg-white text-[#4A3D83]'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={18} className="service-plus-icon" />
                      </span>
                    </div>
                  </button>

                  <div className="service-accordion">
                    <div className="service-accordion-inner">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 pb-8 pt-1 sm:pl-12">
                        <div className="md:col-span-7 flex flex-col justify-between gap-5">
                          <div>
                            <p className="text-sm sm:text-base leading-relaxed text-[#1D1A27]/85">
                              {service.description}
                            </p>
                            <div className="mt-5">
                              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4A3D83]">
                                {t.services.expectLabel}
                              </div>
                              <ul className="mt-2.5 space-y-2">
                                {service.expects.map((point) => (
                                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#666275]">
                                    <Check size={16} className="mt-0.5 flex-none text-[#EFA8C1]" />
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
                              <ArrowUpRight size={16} />
                            </button>
                          </div>
                        </div>

                        <div className="md:col-span-5">
                          <div className="photo-zoom overflow-hidden rounded-2xl border border-[rgba(78,61,130,0.12)] bg-[#F2EFF7] aspect-[4/3]">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              className={`h-full w-full object-cover ${
                                service.id === 'braces' ? 'object-[center_22%]' : 'object-center'
                              }`}
                              loading="lazy"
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
            5. Typewriter Testimonials Spotlight (Lavender-Mist Surface)
           ==================================================================== */}
        <section id="reviews" className="hairline-t hairline-b bg-[#F2EFF7] py-20 sm:py-28">
          <div className="mx-auto max-w-5xl px-5 sm:px-8" data-reveal>
            <div className="mb-10 flex flex-col items-center gap-3 text-center">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3D83]">
                <Sparkles size={13} className="text-[#EFA8C1]" aria-hidden="true" />
                {t.testimonials.eyebrow}
              </p>
              <a
                href={CLINIC.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(78,61,130,0.15)] bg-white px-4 py-1.5 text-xs font-semibold text-[#4A3D83] transition hover:border-[#4A3D83]"
              >
                <span className="text-[#EFA8C1]">★</span>
                <span>{t.testimonials.badge}</span>
                <ArrowUpRight size={13} />
              </a>
            </div>

            <TypewriterTestimonial quotes={t.testimonials.quotes} lang={lang} />
          </div>
        </section>

        {/* ====================================================================
            6. Interactive Care & Payment Toggle (Single Visit vs. Ongoing Plans)
           ==================================================================== */}
        <section id="approach" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8" data-reveal>
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3D83]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EFA8C1]" aria-hidden="true" />
                {t.care.eyebrow}
              </p>
              <h2 className="font-serif-editorial mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.06] text-[#1D1A27]">
                {t.care.heading}
              </h2>
              <p className="mt-4 text-base text-[#666275]">{t.care.lead}</p>
            </div>

            {/* Segmented Pill Toggle */}
            <div
              className="inline-flex self-start rounded-full border border-[rgba(78,61,130,0.16)] bg-[#F2EFF7] p-1"
              role="tablist"
              aria-label="Care options toggle"
            >
              <button
                type="button"
                role="tab"
                aria-selected={careTab === 'single'}
                onClick={() => setCareTab('single')}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  careTab === 'single'
                    ? 'bg-[#4A3D83] text-white shadow-sm'
                    : 'text-[#666275] hover:text-[#4A3D83]'
                }`}
              >
                {t.care.tabs.single}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={careTab === 'plans'}
                onClick={() => setCareTab('plans')}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  careTab === 'plans'
                    ? 'bg-[#4A3D83] text-white shadow-sm'
                    : 'text-[#666275] hover:text-[#4A3D83]'
                }`}
              >
                {t.care.tabs.plans}
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5" data-reveal>
            {activeCareCards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-3xl border border-[rgba(78,61,130,0.12)] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#4A3D83]/35 hover:shadow-lg hover:shadow-[#4A3D83]/5"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EFF7] px-3 py-1 text-xs font-semibold text-[#4A3D83]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#EFA8C1]" aria-hidden="true" />
                    {card.note}
                  </span>
                  <h3 className="font-serif-editorial mt-4 text-3xl leading-tight text-[#1D1A27]">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#666275]">{card.desc}</p>
                </div>

                <div className="mt-7 pt-5 hairline-t">
                  <button
                    type="button"
                    onClick={() => openBooking(card.serviceId)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A3D83] transition hover:gap-3"
                  >
                    <span>{t.care.bookThis}</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Transparent Amenities Strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-[rgba(78,61,130,0.12)] bg-[#F2EFF7]/65 px-6 py-4 text-xs sm:text-sm font-medium text-[#1D1A27]">
            <span className="inline-flex items-center gap-2">
              <MapPin size={17} className="text-[#4A3D83]" />
              {t.care.perks[0]}
            </span>
            <span className="inline-flex items-center gap-2">
              <CreditCard size={17} className="text-[#4A3D83]" />
              {t.care.perks[1]}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar size={17} className="text-[#4A3D83]" />
              {t.care.perks[2]}
            </span>
          </div>
        </section>

        {/* ====================================================================
            7. Location, Social & Final CTA Footer
           ==================================================================== */}
        <section id="visit" className="hairline-t bg-white pt-20 pb-14 sm:pt-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12" data-reveal>
              {/* Left: Clinic Brand, Address, Social */}
              <div className="lg:col-span-6 space-y-6">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3D83]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EFA8C1]" aria-hidden="true" />
                  {t.visit.eyebrow}
                </p>
                <h2 className="font-serif-editorial text-[clamp(2.2rem,4.2vw,3.35rem)] leading-[1.06] text-[#1D1A27]">
                  {t.visit.heading}
                </h2>

                <div className="overflow-hidden rounded-3xl border border-[rgba(74,61,131,0.12)] bg-[#FAF9FC] isolate">
                  <div className="relative h-[240px] sm:h-[260px] w-full bg-[#F2EFF7]">
                    <iframe
                      title="Google Map — Lembah Sireh Dental Clinic Kota Bharu (Opposite Lotus's Lembah Sireh)"
                      src="https://maps.google.com/maps?q=Lembah+Sireh+Dental+Clinic+Kota+Bharu&t=&z=17&ie=UTF8&iwloc=&output=embed"
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                    <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#4A3D83]/92 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm">
                      <MapPin size={12} className="text-[#EFA8C1]" aria-hidden="true" />
                      {t.visit.mapBadge}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="mt-1 flex-none text-[#4A3D83]" />
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#666275]">
                          {t.visit.addressLabel}
                        </div>
                        <p className="mt-1 text-sm font-medium leading-relaxed text-[#1D1A27]">{CLINIC.address}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={CLINIC.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline !min-h-[42px] !px-4 !text-xs"
                      >
                        <span>{t.visit.directions}</span>
                        <ArrowUpRight size={14} />
                      </a>
                      <a
                        href={CLINIC.phoneHref}
                        className="inline-flex items-center gap-2 rounded-full bg-[#F2EFF7] px-4 py-2.5 text-xs font-semibold text-[#4A3D83] transition hover:bg-[#4A3D83] hover:text-white"
                      >
                        <Phone size={14} />
                        <span>{CLINIC.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Life Handles */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666275]">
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
                        className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(78,61,130,0.14)] bg-[#FAF9FC] px-4 py-2 text-xs font-semibold text-[#1D1A27] transition hover:border-[#4A3D83] hover:text-[#4A3D83]"
                      >
                        <span>{s.label}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Operating Hours Card */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-[rgba(78,61,130,0.12)] bg-[#FAF9FC] p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Clock size={18} className="text-[#4A3D83]" />
                      <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#1D1A27]">
                        {t.visit.hoursLabel}
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#F2EFF7] px-3 py-1 text-xs font-semibold text-[#4A3D83]">
                      GMT+8
                    </span>
                  </div>

                  <div className="mt-5 divide-y divide-[rgba(78,61,130,0.1)] text-sm">
                    {t.visit.days.map((row) => {
                      const isToday = row.idx === dayInfo.day;
                      return (
                        <div
                          key={row.name}
                          className={`flex items-center justify-between py-3 px-3 rounded-xl ${
                            isToday ? 'bg-[#F2EFF7] font-semibold' : ''
                          }`}
                        >
                          <span className="flex items-center gap-2 text-[#1D1A27]">
                            {isToday && <span className="h-1.5 w-1.5 rounded-full bg-[#4A3D83]" aria-hidden="true" />}
                            {row.name}
                          </span>
                          <span
                            className={
                              row.closed
                                ? 'rounded-full bg-[#EFA8C1]/20 px-2.5 py-0.5 text-xs font-semibold text-[#9E4362]'
                                : 'font-medium text-[#4A3D83]'
                            }
                          >
                            {row.time}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Final Large Serif CTA Block */}
            <div
              className="mt-16 rounded-3xl border border-[rgba(78,61,130,0.14)] bg-[#F2EFF7] px-6 py-12 sm:px-12 sm:py-16 text-center"
              data-reveal
            >
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3D83]">
                <Sparkles size={13} className="text-[#EFA8C1]" aria-hidden="true" />
                {t.visit.ctaEyebrow}
              </p>
              <h2 className="font-serif-editorial mx-auto mt-3 max-w-2xl text-[clamp(2.35rem,5vw,4rem)] leading-[1.04] text-[#1D1A27]">
                {t.visit.ctaTitle}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#666275]">{t.visit.ctaSub}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <button type="button" onClick={() => openBooking('scaling')} className="btn-indigo">
                  <span>{t.visit.ctaBtn}</span>
                  <ArrowUpRight size={17} />
                </button>
                <a href={CLINIC.phoneHref} className="btn-outline bg-white">
                  <span>{t.visit.callBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="hairline-t bg-[#FAF9FC] pt-10 pb-28 md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-5 sm:px-8">
          <div className="flex flex-col gap-3">
            <img
              src="/logo-stacked.png"
              alt="Lembah Sireh Dental Clinic"
              className="h-16 sm:h-20 w-auto self-start"
              width={100}
              height={80}
            />
            <p className="text-xs text-[#666275]">
              {CLINIC.name} ({CLINIC.localName}) · KB Waterfront, Kota Bharu, Kelantan
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-semibold text-[#4A3D83]">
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

      {/* Mobile Floating Bottom Book a Visit Pill Bar (<768px) */}
      <div className="fixed inset-x-4 bottom-4 z-40 md:hidden">
        <div className="mx-auto flex max-w-sm items-center gap-2 rounded-full border border-[rgba(78,61,130,0.16)] bg-[#FAF9FC]/92 p-1.5 shadow-xl shadow-[#4A3D83]/15 backdrop-blur-md">
          <a
            href={CLINIC.maps}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Google Maps Directions"
            className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[rgba(78,61,130,0.16)] bg-white text-[#4A3D83]"
          >
            <MapPin size={18} />
          </a>
          <button type="button" onClick={() => openBooking('scaling')} className="btn-indigo flex-1 !min-h-[44px] !text-sm">
            <span>{t.nav.book}</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      {/* Signature Two-Step WhatsApp Booking Modal */}
      <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} initialService={modalService} lang={lang} />
    </div>
  );
}
