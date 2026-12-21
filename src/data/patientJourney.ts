import type { Lang, ServiceId } from '../types/site';

export type JourneyStepId = 'book' | 'meet' | 'understand' | 'care' | 'followup';

export interface PatientJourneyStep {
  id: JourneyStepId;
  num: string;
  shortLabel: string;
  title: string;
  description: string;
  comfortNote: string;
  photoKey: 'heroLounge' | 'braces' | 'wisdom' | 'heroChair' | 'scaling';
  photoAlt: string;
  photoCaption: string;
  photoObjectPosition?: string;
  ctaLabel?: string;
  ctaServiceId?: ServiceId;
  ctaContextNote?: string;
}

export interface PatientJourneyCopy {
  eyebrow: string;
  heading: string;
  subcopy: string;
  prevLabel: string;
  nextLabel: string;
  steps: PatientJourneyStep[];
}

export const PATIENT_JOURNEY_COPY: Record<Lang, PatientJourneyCopy> = {
  en: {
    eyebrow: 'Your Visit, Step by Step',
    heading: 'Feel Comfortable at Every Step.',
    subcopy:
      'From your first appointment to ongoing dental care, we’re here to make every step clearer and more comfortable.',
    prevLabel: 'Previous step',
    nextLabel: 'Next step',
    steps: [
      {
        id: 'book',
        num: '01',
        shortLabel: 'Book Your Visit',
        title: 'Book Your Visit',
        description:
          'Send a quick WhatsApp slot inquiry with your preferred day, time, and any comfort notes. Our reception team confirms availability clearly before you travel to KB Waterfront.',
        comfortNote: 'Open Monday & Wednesday–Sunday, 9:30 AM – 6:00 PM (Closed Tuesdays).',
        photoKey: 'heroLounge',
        photoAlt: 'Welcoming reception lounge at Lembah Sireh Dental Clinic Kota Bharu',
        photoCaption: 'Reception Lounge · Tingkat 1, KB Waterfront',
        photoObjectPosition: 'object-[center_35%]',
        ctaLabel: 'Request an Appointment Slot',
        ctaServiceId: 'checkup',
        ctaContextNote: 'Patient Journey inquiry — first visit appointment request',
      },
      {
        id: 'meet',
        num: '02',
        shortLabel: 'Meet Your Dentist',
        title: 'Meet Your Dentist',
        description:
          'Settle in at our sunlit first-floor clinic opposite Lotus’s Kota Bharu. Your dentist greets you warmly, listens to your concerns first, and checks your comfort level before examining anything.',
        comfortNote: 'Feeling nervous or returning after years away? Let us know — we take things at your pace.',
        photoKey: 'braces',
        photoAlt: 'Lembah Sireh Dental Clinic team inside the reception area',
        photoCaption: 'Friendly, approachable doctors & clinic team',
        photoObjectPosition: 'object-[center_22%]',
      },
      {
        id: 'understand',
        num: '03',
        shortLabel: 'Understand Your Options',
        title: 'Understand Your Options',
        description:
          'We explain what we observe in plain English or Bahasa Melayu — using on-site digital X-ray imaging when a closer view helps — and walk through options and fees before you decide.',
        comfortNote: 'Zero pressure and zero rushing — ask as many questions as you need.',
        photoKey: 'wisdom',
        photoAlt: 'On-site digital dental X-ray room at Lembah Sireh Dental Clinic',
        photoCaption: 'On-site digital X-ray & clear visual explanations',
        photoObjectPosition: 'object-center',
      },
      {
        id: 'care',
        num: '04',
        shortLabel: 'Receive Your Care',
        title: 'Receive Your Care',
        description:
          'Whether it is low-sensitivity scaling, a filling, braces adjustment, or minor oral surgery, our doctors narrate gently and check in regularly so you always feel informed and in control.',
        comfortNote: 'You can raise a hand to pause at any moment during your treatment.',
        photoKey: 'heroChair',
        photoAlt: 'Modern dental treatment chair room at Lembah Sireh Dental Clinic Kota Bharu',
        photoCaption: 'Calm, bright clinical treatment room',
        photoObjectPosition: 'object-center',
        ctaLabel: 'Book Your Visit',
        ctaServiceId: 'scaling',
        ctaContextNote: 'Patient Journey inquiry — gentle dental care session',
      },
      {
        id: 'followup',
        num: '05',
        shortLabel: 'Follow-Up & Support',
        title: 'Follow-Up & Support',
        description:
          'Leave with practical home-care advice tailored to your visit, transparent counter checkout via cash, debit card, or NFC, and simple WhatsApp support whenever a follow-up question arises.',
        comfortNote: 'Routine check-ups and monthly orthodontic visits stay easy to plan around your schedule.',
        photoKey: 'scaling',
        photoAlt: 'Oral care display shelf and clinical credentials inside Lembah Sireh Dental Clinic',
        photoCaption: 'Simple home-care guidance & ongoing support',
        photoObjectPosition: 'object-center',
      },
    ],
  },
  bm: {
    eyebrow: 'Lawatan Anda, Langkah Demi Langkah',
    heading: 'Rasa Selesa di Setiap Langkah.',
    subcopy:
      'Dari temujanji pertama hingga penjagaan gigi berterusan, kami sedia menjadikan setiap langkah lebih jelas dan menenangkan.',
    prevLabel: 'Langkah sebelumnya',
    nextLabel: 'Langkah seterusnya',
    steps: [
      {
        id: 'book',
        num: '01',
        shortLabel: 'Tempah Lawatan',
        title: 'Tempah Lawatan Anda',
        description:
          'Hantar pertanyaan slot melalui WhatsApp dengan hari, masa pilihan, dan sebarang nota keselesaan. Staf kaunter kami akan mengesahkan kekosongan sebelum anda ke KB Waterfront.',
        comfortNote: 'Buka Isnin & Rabu–Ahad, 9:30 PG – 6:00 PTG (Tutup setiap Selasa).',
        photoKey: 'heroLounge',
        photoAlt: 'Ruang menunggu yang mesra di Klinik Gigi Lembah Sireh Kota Bharu',
        photoCaption: 'Ruang Menunggu · Tingkat 1, KB Waterfront',
        photoObjectPosition: 'object-[center_35%]',
        ctaLabel: 'Mohon Slot Temujanji',
        ctaServiceId: 'checkup',
        ctaContextNote: 'Pertanyaan Perjalanan Pesakit — tempahan lawatan pertama',
      },
      {
        id: 'meet',
        num: '02',
        shortLabel: 'Kenali Doktor',
        title: 'Berjumpa Doktor Anda',
        description:
          'Tenangkan diri di klinik tingkat satu kami bertentangan Lotus’s Kota Bharu. Doktor mendengar aduan anda terlebih dahulu dan memastikan anda selesa sebelum sebarang pemeriksaan.',
        comfortNote: 'Rasa gementar atau sudah lama tidak ke klinik gigi? Maklumkan sahaja — kami ikut rentak anda.',
        photoKey: 'braces',
        photoAlt: 'Pasukan Klinik Gigi Lembah Sireh di ruang sambutan',
        photoCaption: 'Doktor dan pasukan klinik yang mesra',
        photoObjectPosition: 'object-[center_22%]',
      },
      {
        id: 'understand',
        num: '03',
        shortLabel: 'Fahami Pilihan',
        title: 'Fahami Pilihan Anda',
        description:
          'Kami menerangkan keadaan gigi dalam Bahasa Melayu atau Inggeris yang mudah difahami — dibantu X-ray digital di klinik jika perlu — termasuk pilihan dan anggaran kos sebelum anda bersetuju.',
        comfortNote: 'Tiada tekanan dan tidak tergesa-gesa — tanyalah seberapa banyak soalan yang anda perlukan.',
        photoKey: 'wisdom',
        photoAlt: 'Bilik X-ray digital di dalam Klinik Gigi Lembah Sireh',
        photoCaption: 'X-ray digital di klinik & penerangan visual jelas',
        photoObjectPosition: 'object-center',
      },
      {
        id: 'care',
        num: '04',
        shortLabel: 'Terima Rawatan',
        title: 'Terima Rawatan Anda',
        description:
          'Sama ada cuci gigi lembut, tampalan, pelarasan braces, atau pembedahan kecil gigi bongsu, doktor sentiasa memaklumkan langkah dan menyemak keselesaan anda sepanjang sesi.',
        comfortNote: 'Anda boleh angkat tangan bila-bila masa jika mahu berehat seketika.',
        photoKey: 'heroChair',
        photoAlt: 'Bilik kerusi rawatan moden di Klinik Gigi Lembah Sireh Kota Bharu',
        photoCaption: 'Bilik rawatan klinikal yang cerah dan tenang',
        photoObjectPosition: 'object-center',
        ctaLabel: 'Tempah Lawatan Anda',
        ctaServiceId: 'scaling',
        ctaContextNote: 'Pertanyaan Perjalanan Pesakit — sesi rawatan gigi lembut',
      },
      {
        id: 'followup',
        num: '05',
        shortLabel: 'Susulan & Sokongan',
        title: 'Susulan & Sokongan',
        description:
          'Pulang dengan panduan penjagaan harian yang praktikal, bayaran kaunter mudah (tunai, kad debit, atau NFC), serta sokongan WhatsApp jika ada soalan selepas rawatan.',
        comfortNote: 'Pemeriksaan berkala dan susulan braces bulanan mudah dirancang mengikut jadual anda.',
        photoKey: 'scaling',
        photoAlt: 'Rak penjagaan oral dan sijil klinikal di dalam Klinik Gigi Lembah Sireh',
        photoCaption: 'Panduan penjagaan rumah & sokongan berterusan',
        photoObjectPosition: 'object-center',
      },
    ],
  },
};
