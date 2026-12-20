import type { Lang, ServiceId } from '../types/site';

export type DentalRegionId = 'front' | 'back' | 'gums' | 'wisdom';

export interface DentalRegionInfo {
  id: DentalRegionId;
  num: string;
  label: string;
  anatomyTag: string;
  heading: string;
  summary: string;
  careFocus: string[];
  relatedTreatments: Array<{
    label: string;
    serviceId: ServiceId;
    isBracesGuide?: boolean;
  }>;
  primaryServiceId: ServiceId;
  bookingContextNote: string;
  ctaLabel: string;
}

export interface DentalExplorerCopy {
  eyebrow: string;
  heading: string;
  subcopy: string;
  interactiveHint: string;
  careFocusLabel: string;
  relatedLabel: string;
  disclaimer: string;
  regions: DentalRegionInfo[];
}

export const DENTAL_EXPLORER_COPY: Record<Lang, DentalExplorerCopy> = {
  en: {
    eyebrow: 'Interactive Dental Explorer',
    heading: 'Explore Your Smile.',
    subcopy: 'Discover different areas of your smile and learn more about your dental care options.',
    interactiveHint: 'Hover or select any region on the dental arch to explore.',
    careFocusLabel: 'Why this area matters',
    relatedLabel: 'Relevant clinic care',
    disclaimer:
      'Educational overview only — selecting a region does not diagnose a condition or prescribe treatment. Your dentist will advise after an in-person check.',
    regions: [
      {
        id: 'front',
        num: '01',
        label: 'Front Teeth',
        anatomyTag: 'Incisors & Canines',
        heading: 'Alignment, enamel clarity & everyday bite harmony',
        summary:
          'Your front teeth shape your smile and guide how your bite meets. Gentle routine polishing helps lift surface stains, while orthodontic consultations explore crowding or spacing at your pace.',
        careFocus: [
          'Surface stain and plaque management along visible enamel',
          'Bite alignment and spacing reviews for teens and adults',
          'Natural tooth-coloured repairs for minor chips or wear',
        ],
        relatedTreatments: [
          { label: 'Braces & Orthodontics Guide', serviceId: 'braces', isBracesGuide: true },
          { label: 'Scaling & Polishing', serviceId: 'scaling' },
        ],
        primaryServiceId: 'braces',
        bookingContextNote: 'Front teeth inquiry — smile alignment or routine care consultation',
        ctaLabel: 'Book a Smile Consultation',
      },
      {
        id: 'back',
        num: '02',
        label: 'Back Teeth',
        anatomyTag: 'Premolars & Molars',
        heading: 'Chewing strength, deep grooves & preventive checks',
        summary:
          'Premolars and molars absorb most chewing force and have tiny natural grooves where plaque can hide. Regular check-ups help spot early wear or small cavities before they become uncomfortable.',
        careFocus: [
          'Unhurried checks of chewing surfaces and existing fillings',
          'Natural tooth-coloured fillings when repairs are needed',
          'Thorough cleaning around hard-to-reach posterior edges',
        ],
        relatedTreatments: [
          { label: 'Routine Check-Up & Fillings', serviceId: 'checkup' },
          { label: 'Scaling & Polishing', serviceId: 'scaling' },
        ],
        primaryServiceId: 'checkup',
        bookingContextNote: 'Back teeth inquiry — check-up & preventive care consultation',
        ctaLabel: 'Request a Check-Up Slot',
      },
      {
        id: 'gums',
        num: '03',
        label: 'Gum Areas',
        anatomyTag: 'Gingival Margin & Support',
        heading: 'Healthy gums are the calm foundation of every tooth',
        summary:
          'The gumline protects the roots of your teeth and supports long-term oral comfort. Low-sensitivity scaling gently lifts tartar along the gumline and helps keep gums calm and healthy.',
        careFocus: [
          'Gentle tartar removal along the gumline without rushing',
          'Sensitivity checks before cleaning begins',
          'Practical brushing and flossing habits tailored to your gums',
        ],
        relatedTreatments: [
          { label: 'Scaling & Polishing', serviceId: 'scaling' },
          { label: 'Routine Check-Up & Fillings', serviceId: 'checkup' },
        ],
        primaryServiceId: 'scaling',
        bookingContextNote: 'Gum care & gentle scaling consultation inquiry',
        ctaLabel: 'Request Scaling & Gum Care',
      },
      {
        id: 'wisdom',
        num: '04',
        label: 'Wisdom Tooth Area',
        anatomyTag: 'Posterior Third Molars',
        heading: 'Careful assessment & imaging for back-corner teeth',
        summary:
          'Wisdom teeth sit at the very back of the arch and sometimes emerge at an angle or stay partly beneath the gums. An in-clinic check and digital X-ray help clarify whether monitoring or gentle care is best.',
        careFocus: [
          'On-site digital X-ray imaging to see root position clearly',
          'Plain-language explanation before deciding on any procedure',
          'Deep local numbing verified first whenever removal is needed',
        ],
        relatedTreatments: [
          { label: 'Wisdom Tooth Surgery', serviceId: 'wisdom' },
          { label: 'Routine Check-Up & Fillings', serviceId: 'checkup' },
        ],
        primaryServiceId: 'wisdom',
        bookingContextNote: 'Wisdom tooth area assessment & consultation inquiry',
        ctaLabel: 'Request Wisdom Tooth Check',
      },
    ],
  },
  bm: {
    eyebrow: 'Peneroka Pergigian Interaktif',
    heading: 'Kenali Senyuman Anda.',
    subcopy: 'Terokai bahagian-bahagian senyuman anda dan ketahui pilihan penjagaan pergigian yang tersedia.',
    interactiveHint: 'Arahkan kursor atau pilih mana-mana bahagian pada lengkung gigi untuk meneroka.',
    careFocusLabel: 'Mengapa bahagian ini penting',
    relatedLabel: 'Rawatan berkaitan di klinik',
    disclaimer:
      'Untuk panduan pendidikan sahaja — memilih bahagian gigi bukan diagnosis perubatan atau preskripsi rawatan. Doktor akan menasihati selepas pemeriksaan bersemuka.',
    regions: [
      {
        id: 'front',
        num: '01',
        label: 'Gigi Hadapan',
        anatomyTag: 'Gigi Kacip & Taring',
        heading: 'Susunan kemas, enamel bersih & keseimbangan gigitan',
        summary:
          'Gigi hadapan membentuk senyuman dan membantu gigitan yang selesa. Cuci gigi lembut membantu menanggalkan kesan permukaan, manakala konsultasi braces menerangkan pilihan susunan mengikut keselesaan anda.',
        careFocus: [
          'Penjagaan plak dan kesan permukaan pada enamel yang mudah kelihatan',
          'Penilaian susunan gigi dan ruang untuk remaja serta dewasa',
          'Tampalan sewarna gigi untuk serpihan kecil atau kehausan ringan',
        ],
        relatedTreatments: [
          { label: 'Panduan Braces (Pendakap Gigi)', serviceId: 'braces', isBracesGuide: true },
          { label: 'Cuci Gigi (Scaling) & Polish', serviceId: 'scaling' },
        ],
        primaryServiceId: 'braces',
        bookingContextNote: 'Pertanyaan gigi hadapan — konsultasi senyuman atau rawatan biasa',
        ctaLabel: 'Tempah Konsultasi Senyuman',
      },
      {
        id: 'back',
        num: '02',
        label: 'Gigi Belakang',
        anatomyTag: 'Geraham Kecil & Besar',
        heading: 'Kekuatan mengunyah, alur halus & semakan pencegahan',
        summary:
          'Gigi geraham menampung kebanyakan daya mengunyah dan mempunyai alur semula jadi tempat plak mudah berkumpul. Pemeriksaan berkala membantu mengesan kerosakan awal sebelum rasa tidak selesa muncul.',
        careFocus: [
          'Pemeriksaan tenang pada permukaan kunyahan dan tampalan sedia ada',
          'Tampalan sewarna gigi semula jadi jika pembaikan diperlukan',
          'Pembersihan teliti di kawasan belakang yang sukar dicapai berus gigi',
        ],
        relatedTreatments: [
          { label: 'Check-Up & Tampal Gigi', serviceId: 'checkup' },
          { label: 'Cuci Gigi (Scaling) & Polish', serviceId: 'scaling' },
        ],
        primaryServiceId: 'checkup',
        bookingContextNote: 'Pertanyaan gigi belakang — pemeriksaan & penjagaan pencegahan',
        ctaLabel: 'Mohon Slot Pemeriksaan',
      },
      {
        id: 'gums',
        num: '03',
        label: 'Kawasan Gusi',
        anatomyTag: 'Garis Gusi & Sokongan',
        heading: 'Gusi sihat ialah asas tenang bagi setiap batang gigi',
        summary:
          'Garis gusi melindungi akar gigi dan menyokong keselesaan mulut jangka panjang. Cuci gigi (scaling) yang lembut membersihkan karang di sepanjang gusi tanpa rasa tergesa.',
        careFocus: [
          'Pembersihan karang gigi di garis gusi secara lembut dan cermat',
          'Semakan tahap sensitif sebelum sesi pembersihan bermula',
          'Tip memberus dan penjagaan gusi yang praktikal untuk rutin harian',
        ],
        relatedTreatments: [
          { label: 'Cuci Gigi (Scaling) & Polish', serviceId: 'scaling' },
          { label: 'Check-Up & Tampal Gigi', serviceId: 'checkup' },
        ],
        primaryServiceId: 'scaling',
        bookingContextNote: 'Pertanyaan penjagaan gusi & cuci gigi lembut',
        ctaLabel: 'Mohon Cuci Gigi & Penjagaan Gusi',
      },
      {
        id: 'wisdom',
        num: '04',
        label: 'Kawasan Gigi Bongsu',
        anatomyTag: 'Geraham Ketiga Belakang',
        heading: 'Penilaian teliti & X-ray digital untuk gigi paling belakang',
        summary:
          'Gigi bongsu terletak di sudut paling belakang dan kadang-kadang tumbuh senget atau separa di bawah gusi. Pemeriksaan di klinik bersama X-ray digital membantu menjelaskan langkah paling sesuai.',
        careFocus: [
          'Kemudahan X-ray digital di klinik untuk melihat kedudukan akar dengan jelas',
          'Penerangan bahasa mudah sebelum memutuskan sebarang rawatan',
          'Kebas setempat disahkan penuh terlebih dahulu jika cabutan diperlukan',
        ],
        relatedTreatments: [
          { label: 'Cabut / Bedah Gigi Bongsu', serviceId: 'wisdom' },
          { label: 'Check-Up & Tampal Gigi', serviceId: 'checkup' },
        ],
        primaryServiceId: 'wisdom',
        bookingContextNote: 'Pertanyaan semakan & konsultasi gigi bongsu',
        ctaLabel: 'Mohon Semakan Gigi Bongsu',
      },
    ],
  },
};
