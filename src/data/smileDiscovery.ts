import type { Lang, ServiceId } from '../types/site';

export type ConcernId = 'discomfort' | 'cleaner' | 'smile' | 'nervous' | 'unsure';

export interface ConcernOption {
  id: ConcernId;
  num: string;
  label: string;
  shortTag: string;
  visualBadge: string;
  heading: string;
  explanation: string;
  firstSteps: string[];
  serviceId: ServiceId;
  bookingContextNote: string;
  ctaLabel: string;
  secondaryLinkType?: 'treatment' | 'bracesGuide';
  secondaryLinkLabel?: string;
}

export interface SmileDiscoveryCopy {
  eyebrow: string;
  heading: string;
  subcopy: string;
  groupAriaLabel: string;
  firstStepsLabel: string;
  disclaimer: string;
  options: ConcernOption[];
}

export const SMILE_DISCOVERY_COPY: Record<Lang, SmileDiscoveryCopy> = {
  en: {
    eyebrow: 'Find Your Dental Care',
    heading: 'Let’s Start With Your Smile.',
    subcopy: 'Tell us what brings you in, and we’ll help you explore your dental care options.',
    groupAriaLabel: 'Select what brings you to the dental clinic',
    firstStepsLabel: 'What happens first',
    disclaimer:
      'For guidance and patient navigation only — not a medical diagnosis. Your dentist will examine and explain suitable options in person.',
    options: [
      {
        id: 'discomfort',
        num: '01',
        label: 'I have tooth discomfort.',
        shortTag: 'Calm assessment',
        visualBadge: 'Gentle Assessment · Focused Care',
        heading: 'Unhurried evaluation for aches, sensitivity, or wisdom teeth',
        explanation:
          'Whether it is a sensitive tooth, a lingering ache, or a wisdom tooth acting up, we start with a gentle check and explain what we see before suggesting any next step.',
        firstSteps: [
          'Calm check-in on where and when you feel discomfort',
          'On-site digital X-ray available if a closer look is needed',
          'Clear explanation of options and comfort measures first',
        ],
        serviceId: 'checkup',
        bookingContextNote: 'Tooth discomfort — gentle assessment inquiry',
        ctaLabel: 'Request Assessment Slot',
        secondaryLinkType: 'treatment',
        secondaryLinkLabel: 'Explore Wisdom Tooth & Check-Up Care',
      },
      {
        id: 'cleaner',
        num: '02',
        label: 'I want cleaner teeth.',
        shortTag: 'Scaling & polishing',
        visualBadge: 'Low-Sensitivity Cleaning · Gum Care',
        heading: 'Gentle scaling and polishing at your comfort pace',
        explanation:
          'Remove plaque and tartar buildup without feeling rushed. Our doctors check your sensitivity first and share straightforward tips for healthy gums at home.',
        firstSteps: [
          'Sensitivity check before starting so cleaning stays comfortable',
          'Thorough yet gentle plaque and tartar removal',
          'Practical, plain-language gum and enamel care guidance',
        ],
        serviceId: 'scaling',
        bookingContextNote: 'Scaling & Polishing — cleaner teeth inquiry',
        ctaLabel: 'Request Scaling & Polishing',
        secondaryLinkType: 'treatment',
        secondaryLinkLabel: 'See Scaling & Polishing Details',
      },
      {
        id: 'smile',
        num: '03',
        label: 'I want to improve my smile.',
        shortTag: 'Braces & alignment',
        visualBadge: 'Smile Alignment · Clear Timelines',
        heading: 'Thoughtful smile planning with honest timelines',
        explanation:
          'Curious about aligning crowded or spaced teeth? We review your bite carefully, walk through suitable orthodontic options, and explain monthly visit rhythms upfront.',
        firstSteps: [
          'Full bite and alignment review with plain-language explanations',
          'Honest discussion of expected timelines and monthly visits',
          'Zero-pressure consultation so you can decide at your own pace',
        ],
        serviceId: 'braces',
        bookingContextNote: 'Smile improvement & braces consultation inquiry',
        ctaLabel: 'Request Braces Consultation',
        secondaryLinkType: 'bracesGuide',
        secondaryLinkLabel: 'Read Full Braces Guide',
      },
      {
        id: 'nervous',
        num: '04',
        label: 'I’m nervous about visiting a dentist.',
        shortTag: 'Zero-judgment pace',
        visualBadge: 'Unhurried Visit · Step-by-Step',
        heading: 'A calm, patient-paced visit with zero judgment',
        explanation:
          'Haven’t seen a dentist in years, or had a stressful visit before? Let us know — our doctors explain every step before beginning and pause whenever you need.',
        firstSteps: [
          'Start with a simple conversation before any instruments are used',
          'Everything is explained calmly in English or Bahasa Melayu',
          'You stay in control — raise a hand to pause anytime',
        ],
        serviceId: 'checkup',
        bookingContextNote: 'Nervous / first-time patient — prefer a gentle, unhurried pace',
        ctaLabel: 'Request a Gentle First Visit',
        secondaryLinkType: 'treatment',
        secondaryLinkLabel: 'See Routine Check-Up Care',
      },
      {
        id: 'unsure',
        num: '05',
        label: 'I’m not sure what I need.',
        shortTag: 'General consultation',
        visualBadge: 'Open Consultation · Clear Guidance',
        heading: 'Start with a simple check-up and honest conversation',
        explanation:
          'You don’t need to know the exact treatment before booking. A general consultation gives you unhurried time to ask questions and understand your dental health clearly.',
        firstSteps: [
          'Comprehensive visual check of teeth and gums',
          'Plain-language summary of what looks healthy and what may need care',
          'Clear options and fees explained before you decide anything',
        ],
        serviceId: 'checkup',
        bookingContextNote: 'General dental consultation — not sure which treatment I need',
        ctaLabel: 'Request General Consultation',
        secondaryLinkType: 'treatment',
        secondaryLinkLabel: 'Browse All Signature Treatments',
      },
    ],
  },
  bm: {
    eyebrow: 'Cari Penjagaan Gigi Anda',
    heading: 'Mari Mulakan Dengan Senyuman Anda.',
    subcopy: 'Beritahu kami apa yang membawa anda ke sini, dan kami bantu terangkan pilihan penjagaan gigi anda.',
    groupAriaLabel: 'Pilih apa yang membawa anda ke klinik pergigian',
    firstStepsLabel: 'Apa yang berlaku dahulu',
    disclaimer:
      'Untuk panduan dan navigasi pesakit sahaja — bukan diagnosis perubatan. Doktor gigi akan memeriksa dan menerangkan pilihan sesuai secara bersemuka.',
    options: [
      {
        id: 'discomfort',
        num: '01',
        label: 'Saya ada rasa sakit atau tidak selesa pada gigi.',
        shortTag: 'Semakan tenang',
        visualBadge: 'Pemeriksaan Lembut · Fokus Keselesaan',
        heading: 'Pemeriksaan tenang untuk gigi ngilu, sakit, atau gigi bongsu',
        explanation:
          'Sama ada gigi rasa ngilu, sakit berlarutan, atau masalah gigi bongsu, kami mulakan dengan semakan lembut dan terangkan punca dengan jelas sebelum cadangkan langkah seterusnya.',
        firstSteps: [
          'Semakan tenang tentang bahagian dan masa anda rasa tidak selesa',
          'Kemudahan X-ray digital di klinik jika gambaran lebih jelas diperlukan',
          'Penerangan pilihan rawatan dan langkah keselesaan terlebih dahulu',
        ],
        serviceId: 'checkup',
        bookingContextNote: 'Rasa sakit / tidak selesa pada gigi — pertanyaan pemeriksaan',
        ctaLabel: 'Mohon Slot Pemeriksaan',
        secondaryLinkType: 'treatment',
        secondaryLinkLabel: 'Lihat Rawatan Gigi Bongsu & Check-Up',
      },
      {
        id: 'cleaner',
        num: '02',
        label: 'Saya nak gigi lebih bersih.',
        shortTag: 'Cuci gigi & polish',
        visualBadge: 'Cuci Gigi Lembut · Penjagaan Gusi',
        heading: 'Cuci gigi (scaling) & polish ikut tahap keselesaan anda',
        explanation:
          'Bersihkan plak dan karang gigi tanpa rasa tergesa-gesa. Doktor menyemak tahap sensitif dahulu serta berkongsi cara mudah menjaga kesihatan gusi di rumah.',
        firstSteps: [
          'Semakan bahagian sensitif sebelum mula supaya sesi kekal selesa',
          'Pembersihan karang gigi secara cermat dan lembut',
          'Panduan mudah untuk penjagaan gusi dan enamel harian',
        ],
        serviceId: 'scaling',
        bookingContextNote: 'Cuci Gigi (Scaling) & Polish — pertanyaan pembersihan gigi',
        ctaLabel: 'Mohon Cuci Gigi & Polish',
        secondaryLinkType: 'treatment',
        secondaryLinkLabel: 'Lihat Butiran Cuci Gigi & Polish',
      },
      {
        id: 'smile',
        num: '03',
        label: 'Saya nak perbaiki senyuman saya.',
        shortTag: 'Braces & susunan',
        visualBadge: 'Susunan Gigi · Tempoh Jelas',
        heading: 'Perancangan senyuman yang teliti dengan tempoh yang jujur',
        explanation:
          'Berminat menyusun gigi berlapis atau jarang? Kami periksa gigitan dengan teliti, terangkan pilihan pendakap gigi yang sesuai, dan kongsikan jadual lawatan bulanan secara telus.',
        firstSteps: [
          'Penilaian susunan gigi dan gigitan dengan penerangan mudah faham',
          'Perbincangan jujur mengenai anggaran tempoh dan susulan bulanan',
          'Konsultasi tanpa tekanan supaya anda boleh buat keputusan dengan tenang',
        ],
        serviceId: 'braces',
        bookingContextNote: 'Konsultasi perbaiki senyuman & braces',
        ctaLabel: 'Mohon Konsultasi Braces',
        secondaryLinkType: 'bracesGuide',
        secondaryLinkLabel: 'Baca Panduan Lengkap Braces',
      },
      {
        id: 'nervous',
        num: '04',
        label: 'Saya rasa gementar nak jumpa doktor gigi.',
        shortTag: 'Tanpa rasa tergesa',
        visualBadge: 'Lawatan Tenang · Langkah Demi Langkah',
        heading: 'Lawatan lembut mengikut rentak anda, tanpa rasa dihakimi',
        explanation:
          'Sudah lama tidak buat pemeriksaan atau pernah ada pengalaman kurang selesa? Beritahu kami — doktor akan terangkan setiap langkah sebelum bermula dan berhenti bila anda perlukan.',
        firstSteps: [
          'Dimulakan dengan perbualan santai sebelum sebarang pemeriksaan',
          'Setiap langkah diterangkan dengan tenang dalam Bahasa Melayu atau Inggeris',
          'Anda sentiasa selesa — angkat tangan bila-bila masa jika mahu rehat',
        ],
        serviceId: 'checkup',
        bookingContextNote: 'Pesakit gementar / kali pertama — mohon sesi lembut dan tenang',
        ctaLabel: 'Mohon Lawatan Pertama Yang Lembut',
        secondaryLinkType: 'treatment',
        secondaryLinkLabel: 'Lihat Rawatan Pemeriksaan Biasa',
      },
      {
        id: 'unsure',
        num: '05',
        label: 'Saya tidak pasti apa yang saya perlukan.',
        shortTag: 'Konsultasi umum',
        visualBadge: 'Konsultasi Terbuka · Panduan Jelas',
        heading: 'Mulakan dengan pemeriksaan biasa dan penerangan jujur',
        explanation:
          'Tidak perlu tahu rawatan spesifik sebelum menempah. Konsultasi umum memberi masa yang tenang untuk bertanya soalan dan memahami keadaan gigi anda dengan jelas.',
        firstSteps: [
          'Pemeriksaan menyeluruh pada gigi dan gusi tanpa tergesa',
          'Ringkasan mudah faham tentang bahagian sihat dan yang perlu perhatian',
          'Pilihan serta anggaran kos diterangkan jelas sebelum anda bersetuju',
        ],
        serviceId: 'checkup',
        bookingContextNote: 'Konsultasi pergigian umum — tidak pasti rawatan yang sesuai',
        ctaLabel: 'Mohon Konsultasi Umum',
        secondaryLinkType: 'treatment',
        secondaryLinkLabel: 'Lihat Semua Rawatan Pilihan',
      },
    ],
  },
};
