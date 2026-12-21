import type { Lang } from '../types/site';

export const DR_YINNIE = {
  fullName: 'Dr. Yinnie Goh',
  slug: 'dr-yinnie-goh',
  instagramHandle: '@dryinnie.g',
  instagramUrl: 'https://www.instagram.com/dryinnie.g/',
} as const;

export interface DentistCredentialItem {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface DentistPhilosophyItem {
  num: string;
  title: string;
  description: string;
}

export interface DentistSocialHighlight {
  id: string;
  category: string;
  title: string;
  caption: string;
  href: string;
}

export interface DentistPageCopy {
  breadcrumbHome: string;
  breadcrumbAbout: string;
  breadcrumbCurrent: string;
  homeSection: {
    eyebrow: string;
    headline: string;
    designation: string;
    shortIntro: string;
    primaryCta: string;
    portraitPlaceholderLabel: string;
    portraitPlaceholderSub: string;
  };
  profile: {
    eyebrow: string;
    designation: string;
    demoNotice: string;
    intro: string;
    bioParagraphs: string[];
    primaryCta: string;
    instagramCta: string;
    bookingContextNote: string;
    credentialsEyebrow: string;
    credentialsHeading: string;
    credentialsNote: string;
    credentials: DentistCredentialItem[];
    philosophyEyebrow: string;
    philosophyHeading: string;
    philosophyLead: string;
    philosophyPillars: DentistPhilosophyItem[];
    socialEyebrow: string;
    socialHeading: string;
    socialLead: string;
    socialFollowCta: string;
    socialPlaceholderTag: string;
    socialHighlights: DentistSocialHighlight[];
    ctaEyebrow: string;
    ctaTitle: string;
    ctaSupporting: string;
    ctaPrimary: string;
    ctaCall: string;
    attributionLabel: string;
  };
}

export const DENTIST_COPY: Record<Lang, DentistPageCopy> = {
  en: {
    breadcrumbHome: 'Home',
    breadcrumbAbout: 'About Us',
    breadcrumbCurrent: 'Dr. Yinnie Goh',
    homeSection: {
      eyebrow: 'Meet Your Dentist',
      headline: 'Care Begins With Trust.',
      designation: 'Dental Surgeon · Lembah Sireh Dental Clinic',
      shortIntro:
        'Every visit starts with listening. Dr. Yinnie takes time to explain your options plainly, check your comfort at every step, and make dental care feel calm and unhurried.',
      primaryCta: 'Meet Dr. Yinnie',
      portraitPlaceholderLabel: 'Approved Portrait Pending',
      portraitPlaceholderSub: 'Dr. Yinnie Goh · Studio Portrait',
    },
    profile: {
      eyebrow: 'Our Dentist · Kota Bharu',
      designation: 'Dental Surgeon · Lembah Sireh Dental Clinic',
      demoNotice:
        'Demo preview placeholder: Final portrait photography, verified academic/MDC credentials, biography, and curated Instagram thumbnails await Dr. Yinnie Goh’s review and approval prior to production launch.',
      intro:
        'Focused on gentle communication, unhurried clinical care, and helping patients feel genuinely informed before every treatment decision.',
      bioParagraphs: [
        'At Lembah Sireh Dental Clinic in KB Waterfront, Dr. Yinnie Goh works closely with patients of all ages — from first-time visitors who feel anxious about dental chairs to teens and adults planning routine cleanings or long-term smile care.',
        'Her consultations emphasize clarity over jargon: explaining what is happening, outlining realistic options, and moving at a pace that respects each patient’s comfort.',
      ],
      primaryCta: 'Book an Appointment',
      instagramCta: 'Follow @dryinnie.g',
      bookingContextNote: 'Appointment inquiry via Dr. Yinnie Goh profile page',
      credentialsEyebrow: 'Qualifications & Credentials',
      credentialsHeading: 'Verified clinical background',
      credentialsNote:
        'All formal qualifications, registration numbers, and memberships below are reserved for verified doctor-supplied records only.',
      credentials: [
        {
          label: 'Academic Qualification',
          value: 'Pending verified degree & awarding university (to be confirmed by Dr. Yinnie Goh)',
          isPlaceholder: true,
        },
        {
          label: 'Malaysian Dental Council (MDC)',
          value: 'Pending verified MDC registration number & current Annual Practising Certificate details',
          isPlaceholder: true,
        },
        {
          label: 'Professional Memberships',
          value: 'Pending verified professional dental association memberships',
          isPlaceholder: true,
        },
        {
          label: 'Areas of Clinical Focus',
          value: 'Preventive & routine dental care, patient-paced scaling, restorative fillings, orthodontic consultations & oral health education',
        },
        {
          label: 'Languages Spoken',
          value: 'English · Bahasa Melayu (additional languages pending verification)',
        },
      ],
      philosophyEyebrow: 'Philosophy of Care',
      philosophyHeading: 'Calm communication before every clinical step',
      philosophyLead:
        'Good dentistry is built on trust, clear expectations, and respect for how each patient feels in the chair.',
      philosophyPillars: [
        {
          num: '01',
          title: 'Listen First, Explain Clearly',
          description:
            'Every appointment begins with understanding your concerns and explaining observations in plain language before recommending any next step.',
        },
        {
          num: '02',
          title: 'Comfort at Your Pace',
          description:
            'Sensitivity checks, gentle pacing, and regular check-ins ensure anxious or returning patients never feel rushed.',
        },
        {
          num: '03',
          title: 'Education Over Pressure',
          description:
            'Patients receive practical home-care advice and honest options so they can make confident, unhurried decisions.',
        },
      ],
      socialEyebrow: 'Beyond the Dental Chair',
      socialHeading: 'Dental education & everyday clinic moments',
      socialLead:
        'Selected educational topics and behind-the-scenes glimpses shared on @dryinnie.g — curated static previews linking directly to Instagram.',
      socialFollowCta: 'Follow @dryinnie.g on Instagram',
      socialPlaceholderTag: 'Approved Post Thumbnail Pending',
      socialHighlights: [
        {
          id: 'edu-sensitivity',
          category: 'Dental Education',
          title: 'Gentle tips for sensitive teeth & calm cleanings',
          caption: 'Plain-language guidance on managing sensitivity before your scaling visit.',
          href: DR_YINNIE.instagramUrl,
        },
        {
          id: 'clinic-behind',
          category: 'Behind the Scenes',
          title: 'Inside our KB Waterfront dental clinic',
          caption: 'A look at how our team prepares a calm, sunlit room for every visit.',
          href: DR_YINNIE.instagramUrl,
        },
        {
          id: 'ortho-insights',
          category: 'Clinical Insights',
          title: 'What happens during a braces consultation',
          caption: 'Understanding bite checks, timelines, and realistic monthly follow-ups.',
          href: DR_YINNIE.instagramUrl,
        },
        {
          id: 'community-care',
          category: 'Everyday Oral Health',
          title: 'Simple daily habits for healthier gums',
          caption: 'Practical brushing and check-up reminders for patients in Kota Bharu.',
          href: DR_YINNIE.instagramUrl,
        },
      ],
      ctaEyebrow: 'Ready When You Are',
      ctaTitle: 'Schedule an unhurried visit with our clinic',
      ctaSupporting:
        'Send a WhatsApp inquiry with your preferred day and any comfort notes — our team at KB Waterfront will confirm availability clearly.',
      ctaPrimary: 'Book an Appointment',
      ctaCall: 'Call +60 11-3752 1600',
      attributionLabel: 'Clinician profile · Lembah Sireh Dental Clinic',
    },
  },
  bm: {
    breadcrumbHome: 'Utama',
    breadcrumbAbout: 'Tentang Kami',
    breadcrumbCurrent: 'Dr. Yinnie Goh',
    homeSection: {
      eyebrow: 'Kenali Doktor Anda',
      headline: 'Penjagaan Bermula Dengan Kepercayaan.',
      designation: 'Doktor Pergigian · Klinik Gigi Lembah Sireh',
      shortIntro:
        'Setiap lawatan bermula dengan mendengar. Dr. Yinnie meluangkan masa menerangkan pilihan anda dengan jelas, menyemak keselesaan di setiap langkah, dan menjadikan rawatan terasa tenang.',
      primaryCta: 'Kenali Dr. Yinnie',
      portraitPlaceholderLabel: 'Potret Rasmi Menunggu Kelulusan',
      portraitPlaceholderSub: 'Dr. Yinnie Goh · Potret Studio',
    },
    profile: {
      eyebrow: 'Doktor Kami · Kota Bharu',
      designation: 'Doktor Pergigian · Klinik Gigi Lembah Sireh',
      demoNotice:
        'Pratonton demo: Potret rasmi doktor, kelayakan akademik/MDC yang disahkan, biografi akhir, dan gambar pilihan Instagram menunggu semakan serta kelulusan Dr. Yinnie Goh sebelum pelancaran produksi.',
      intro:
        'Memberi tumpuan kepada komunikasi lembut, rawatan klinikal yang tenang, dan memastikan pesakit benar-benar faham sebelum setiap keputusan rawatan.',
      bioParagraphs: [
        'Di Klinik Gigi Lembah Sireh, KB Waterfront, Dr. Yinnie Goh merawat pesakit pelbagai peringkat usia — daripada pesakit kali pertama yang rasa gementar hinggalah remaja dan dewasa yang merancang cuci gigi berkala atau penjagaan senyuman jangka panjang.',
        'Sesi konsultasi beliau mengutamakan penerangan mudah faham: menjelaskan keadaan gigi dengan telus, membentangkan pilihan yang realistik, dan bergerak mengikut keselesaan setiap pesakit.',
      ],
      primaryCta: 'Tempah Temujanji',
      instagramCta: 'Ikuti @dryinnie.g',
      bookingContextNote: 'Pertanyaan temujanji melalui halaman profil Dr. Yinnie Goh',
      credentialsEyebrow: 'Kelayakan & Kredensial',
      credentialsHeading: 'Latar belakang klinikal yang disahkan',
      credentialsNote:
        'Semua kelayakan formal, nombor pendaftaran, dan keahlian di bawah dikhaskan untuk rekod rasmi yang disahkan oleh doktor sahaja.',
      credentials: [
        {
          label: 'Kelayakan Akademik',
          value: 'Menunggu pengesahan ijazah & universiti (untuk disahkan oleh Dr. Yinnie Goh)',
          isPlaceholder: true,
        },
        {
          label: 'Majlis Pergigian Malaysia (MDC)',
          value: 'Menunggu pengesahan nombor pendaftaran MDC & butiran Sijil Amalan Tahunan semasa',
          isPlaceholder: true,
        },
        {
          label: 'Keahlian Profesional',
          value: 'Menunggu pengesahan keahlian persatuan pergigian profesional',
          isPlaceholder: true,
        },
        {
          label: 'Bidang Tumpuan Klinikal',
          value: 'Penjagaan pergigian pencegahan & berkala, cuci gigi lembut, tampalan sewarna gigi, konsultasi ortodontik & pendidikan kesihatan mulut',
        },
        {
          label: 'Bahasa Pertuturan',
          value: 'Bahasa Melayu · Bahasa Inggeris (bahasa tambahan menunggu pengesahan)',
        },
      ],
      philosophyEyebrow: 'Falsafah Penjagaan',
      philosophyHeading: 'Komunikasi tenang sebelum setiap langkah rawatan',
      philosophyLead:
        'Rawatan pergigian yang baik dibina atas kepercayaan, jangkaan yang jelas, dan penghormatan terhadap keselesaan setiap pesakit.',
      philosophyPillars: [
        {
          num: '01',
          title: 'Dengar Dahulu, Terangkan Dengan Jelas',
          description:
            'Setiap sesi dimulakan dengan memahami aduan anda dan menerangkan hasil pemeriksaan dalam bahasa mudah sebelum mencadangkan langkah seterusnya.',
        },
        {
          num: '02',
          title: 'Keselesaan Mengikut Rentak Anda',
          description:
            'Semakan sensitif, rentak lembut, dan pertanyaan berkala memastikan pesakit yang gementar tidak pernah berasa tergesa-gesa.',
        },
        {
          num: '03',
          title: 'Pendidikan Tanpa Tekanan',
          description:
            'Pesakit menerima panduan penjagaan rumah yang praktikal serta pilihan yang jujur untuk membuat keputusan dengan yakin.',
        },
      ],
      socialEyebrow: 'Di Sebalik Kerusi Rawatan',
      socialHeading: 'Pendidikan pergigian & detik harian klinik',
      socialLead:
        'Topik pendidikan pilihan dan suasana harian yang dikongsikan di @dryinnie.g — pratonton statik ringan yang dipautkan terus ke Instagram.',
      socialFollowCta: 'Ikuti @dryinnie.g di Instagram',
      socialPlaceholderTag: 'Gambar Pilihan Menunggu Kelulusan',
      socialHighlights: [
        {
          id: 'edu-sensitivity',
          category: 'Pendidikan Gigi',
          title: 'Tip lembut untuk gigi sensitif & sesi cuci gigi tenang',
          caption: 'Panduan mudah menguruskan rasa ngilu sebelum lawatan cuci gigi anda.',
          href: DR_YINNIE.instagramUrl,
        },
        {
          id: 'clinic-behind',
          category: 'Di Sebalik Tabir',
          title: 'Suasana di dalam klinik KB Waterfront kami',
          caption: 'Cara pasukan kami menyediakan bilik rawatan yang tenang dan selesa.',
          href: DR_YINNIE.instagramUrl,
        },
        {
          id: 'ortho-insights',
          category: 'Perkongsian Klinikal',
          title: 'Apa yang berlaku semasa konsultasi braces',
          caption: 'Memahami semakan gigitan, tempoh rawatan, dan susulan bulanan yang realistik.',
          href: DR_YINNIE.instagramUrl,
        },
        {
          id: 'community-care',
          category: 'Kesihatan Oral Harian',
          title: 'Tabiat mudah setiap hari untuk gusi lebih sihat',
          caption: 'Peringatan memberus dan pemeriksaan berkala untuk komuniti Kota Bharu.',
          href: DR_YINNIE.instagramUrl,
        },
      ],
      ctaEyebrow: 'Sedia Bila Anda Selesa',
      ctaTitle: 'Rancang lawatan tenang bersama klinik kami',
      ctaSupporting:
        'Hantar pertanyaan WhatsApp dengan hari pilihan dan nota keselesaan anda — staf kami di KB Waterfront akan mengesahkan kekosongan dengan jelas.',
      ctaPrimary: 'Tempah Temujanji',
      ctaCall: 'Hubungi +60 11-3752 1600',
      attributionLabel: 'Profil doktor · Klinik Gigi Lembah Sireh',
    },
  },
};
