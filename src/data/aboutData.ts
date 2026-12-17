import type { DentistProfile, Lang } from '../types/site';

export interface ClinicPrinciple {
  num: string;
  title: string;
  description: string;
}

export interface ClinicSpaceItem {
  id: string;
  label: string;
  title: string;
  description: string;
  photoKey: string;
  photoAlt: string;
  photoObjectPosition?: string;
}

export interface AboutPageContent {
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineItalic: string;
    headlineLine2: string;
    intro: string;
    supportingCopy: string;
    primaryCta: string;
    secondaryCta: string;
    photoCaption: string;
    photoAlt: string;
    secondaryPhotoAlt: string;
  };
  philosophy: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    highlightLabel: string;
    highlightPoints: string[];
    principlesEyebrow: string;
    principles: ClinicPrinciple[];
  };
  dentists: {
    eyebrow: string;
    heading: string;
    lead: string;
    verificationNoticeTitle: string;
    verificationNoticeBody: string;
    teamPhotoCaption: string;
    teamPhotoAlt: string;
    profiles: DentistProfile[];
  };
  environment: {
    eyebrow: string;
    heading: string;
    lead: string;
    spaces: ClinicSpaceItem[];
    comfortStripTitle: string;
    comfortHighlights: string[];
  };
  cta: {
    eyebrow: string;
    heading: string;
    supportingCopy: string;
    primaryCta: string;
    callLabel: string;
    inquiryNotice: string;
    bookingContextNote: string;
  };
}

export const ABOUT_COPY: Record<Lang, AboutPageContent> = {
  en: {
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'About Us',
    hero: {
      eyebrow: 'About Lembah Sireh Dental Clinic · Kota Bharu',
      headlineLine1: 'A calm dental clinic built around',
      headlineItalic: 'clear explanations',
      headlineLine2: 'and gentle care.',
      intro:
        'Located on Tingkat 1 at KB Waterfront, directly opposite Lotus’s Kota Bharu, Lembah Sireh Dental Clinic (Klinik Gigi Lembah Sireh) provides thoughtful, unhurried dental care for individuals and families across Kelantan.',
      supportingCopy:
        'Whether you are returning for a routine check-up after several years or planning orthodontic treatment, we take time to listen, explain what we see in plain language, and walk through your options before any treatment starts.',
      primaryCta: 'Book Consultation',
      secondaryCta: 'Meet Our Dentists',
      photoCaption: 'Welcome lounge · Tingkat 1, KB Waterfront, Kota Bharu',
      photoAlt: 'Illuminated Lembah Sireh Dental Clinic logo wall and waiting lounge seating',
      secondaryPhotoAlt: 'Sunlit modern dental treatment room inside Lembah Sireh Dental Clinic Kota Bharu',
    },
    philosophy: {
      eyebrow: 'Clinic Philosophy',
      heading: 'Professional care, communicated without pressure or rush',
      paragraphs: [
        'Many patients delay visiting a dentist not because they neglect their oral health, but because past visits felt rushed, clinical, or unclear. At Lembah Sireh Dental Clinic, every appointment is shaped around clarity, comfort, and respectful communication.',
        'From your first check-up to follow-up care, our team explains findings clearly, answers questions patiently in English or Bahasa Melayu, and discusses suitable options and fees upfront so you can decide at your own pace.',
      ],
      highlightLabel: 'At a glance · KB Waterfront',
      highlightPoints: [
        'Open Mon & Wed–Sun, 9:30 AM – 6:00 PM (including Kelantan weekends; closed Tuesdays)',
        'Bilingual patient communication in English and Bahasa Melayu',
        'On-site digital dental X-ray / OPG imaging for streamlined assessments',
        'Convenient Tingkat 1 clinic opposite Lotus’s Kota Bharu with Debit Card & NFC checkout',
      ],
      principlesEyebrow: 'How We Care for Patients',
      principles: [
        {
          num: '01',
          title: 'Clarity before every procedure',
          description:
            'We walk you through examination findings, suitable options, and expected steps in plain, everyday terms before anything begins.',
        },
        {
          num: '02',
          title: 'Gentle, sensitivity-aware pacing',
          description:
            'From sensitivity checks before scaling to verifying local anaesthesia during procedures, your comfort sets the pace of the visit.',
        },
        {
          num: '03',
          title: 'Transparent, zero-pressure guidance',
          description:
            'Treatment options and fee discussions are shared openly upfront so you can ask questions and choose what fits your needs comfortably.',
        },
        {
          num: '04',
          title: 'Welcoming care for nervous visitors',
          description:
            'If it has been years since your last check-up, you will be met with calm reassurance rather than judgement.',
        },
      ],
    },
    dentists: {
      eyebrow: 'Meet Our Dentists',
      heading: 'Qualified dental care, grounded in patient trust',
      lead: 'Individual dentist qualifications, Malaysian Dental Council (MDC) registration numbers, and professional biographies are structured below for clinic verification prior to production publication.',
      verificationNoticeTitle: 'Proposal Preview — Pending Clinic Credential Verification',
      verificationNoticeBody:
        'To maintain clinical accuracy and comply with Malaysian healthcare advertising standards, academic degrees, MDC/APC registration numbers, and individual dentist biographies below are marked as pending verification by clinic management and have not been fabricated.',
      teamPhotoCaption: 'The Lembah Sireh Dental Clinic team at our KB Waterfront reception lounge.',
      teamPhotoAlt: 'Lembah Sireh Dental Clinic team smiling together in front of the clinic logo wall',
      profiles: [
        {
          id: 'lead-dentist',
          name: 'Dr. Yinnie Goh',
          role: 'Dental Surgeon · Details Pending Clinic Confirmation',
          qualifications: 'To be verified with clinic (Dental degree & awarding university)',
          credentials: 'Malaysian Dental Council (MDC) / APC No. — Pending clinic verification',
          areasOfPractice: [
            'General Dentistry',
            'Preventive Care & Scaling',
            'Orthodontic Consultations (To be confirmed)',
          ],
          languages: ['English', 'Bahasa Melayu'],
          bio: 'Temporary proposal preview biography — full clinical background, special interests, and patient care summary to be reviewed and approved directly by the dentist prior to production launch.',
          verificationNote: 'Credentials & bio pending clinic verification',
          isPlaceholderPortrait: true,
        },
        {
          id: 'associate-dentist',
          name: 'Clinic Dental Surgeon (Profile Slot)',
          role: 'Associate Dental Surgeon · Template Slot for Phase 1 Review',
          qualifications: 'To be supplied by clinic upon verification',
          credentials: 'Malaysian Dental Council (MDC) / APC No. — Pending clinic verification',
          areasOfPractice: [
            'Routine Check-Ups & Fillings',
            'Restorative Care',
            'Minor Oral Surgery (To be confirmed)',
          ],
          languages: ['Bahasa Melayu', 'English'],
          bio: 'Reusable dentist profile template prepared for additional clinic doctors. Genuine portrait photography, verified qualifications, registration credentials, and approved biography will be populated after client sign-off.',
          verificationNote: 'Demo profile slot — awaiting clinic details',
          isPlaceholderPortrait: true,
        },
      ],
    },
    environment: {
      eyebrow: 'Clinic Environment',
      heading: 'A clean, calm space designed for patient comfort',
      lead: 'Every corner of our KB Waterfront clinic is arranged to feel bright, uncluttered, and reassuring — from the warm-lit waiting lounge to our on-site imaging room.',
      spaces: [
        {
          id: 'reception',
          label: 'Reception & Waiting Lounge',
          title: 'Warm-lit seating designed to put you at ease',
          description:
            'Step into a quiet, modern waiting area with comfortable cushioned seating and a welcoming front desk — a calm transition before your consultation.',
          photoKey: 'checkup',
          photoAlt: 'Warm-lit modern waiting room seating inside Lembah Sireh Dental Clinic',
          photoObjectPosition: 'object-center',
        },
        {
          id: 'treatment-room',
          label: 'Treatment Room',
          title: 'Bright, tidy clinical suites with clear visual walkthroughs',
          description:
            'Our sunlit treatment rooms feature ergonomic dental chairs and chairside monitors so doctors can explain your findings clearly and comfortably.',
          photoKey: 'heroChair',
          photoAlt: 'Modern dental treatment room with dental chair and bright natural light at Lembah Sireh Dental Clinic',
          photoObjectPosition: 'object-center',
        },
        {
          id: 'xray-imaging',
          label: 'Facilities & On-Site Imaging',
          title: 'Dedicated digital dental X-ray / OPG room',
          description:
            'Having digital panoramic imaging on-site allows orthodontic and wisdom tooth assessments to be completed conveniently under one roof.',
          photoKey: 'wisdom',
          photoAlt: 'Dedicated on-site digital OPG dental X-ray room at Lembah Sireh Dental Clinic',
          photoObjectPosition: 'object-center',
        },
        {
          id: 'oral-care',
          label: 'Patient Care & Education',
          title: 'Curated home-care guidance & clinical transparency',
          description:
            'Browse dentist-recommended oral hygiene tools and review clear home-care guidance tailored for daily gum care and braces maintenance.',
          photoKey: 'scaling',
          photoAlt: 'Oral care display shelf with gentle toothbrushes and hygiene essentials inside Lembah Sireh Dental Clinic',
          photoObjectPosition: 'object-center',
        },
      ],
      comfortStripTitle: 'Everyday convenience for Kota Bharu patients',
      comfortHighlights: [
        'Ground-level parking right outside KB Waterfront, opposite Lotus’s Kota Bharu',
        'Open Friday, Saturday & Sunday (9:30 AM – 6:00 PM) for flexible weekend visits',
        'Cash, Debit Card & contactless NFC payments accepted',
      ],
    },
    cta: {
      eyebrow: 'Ready When You Are · Kota Bharu',
      heading: 'Have a question or ready to plan your first visit?',
      supportingCopy:
        'Send us a quick WhatsApp consultation inquiry with your preferred day and time — our clinic team will reply to assist and confirm availability.',
      primaryCta: 'Book Consultation via WhatsApp',
      callLabel: 'Call +60 11-3752 1600',
      inquiryNotice:
        'Submitting a WhatsApp request starts a conversation with our front desk; appointments are confirmed directly by clinic staff.',
      bookingContextNote: 'General dental consultation inquiry (from About Us page)',
    },
  },

  bm: {
    breadcrumbHome: 'Utama',
    breadcrumbCurrent: 'Tentang Kami',
    hero: {
      eyebrow: 'Tentang Klinik Gigi Lembah Sireh · Kota Bharu',
      headlineLine1: 'Klinik pergigian yang tenang dengan',
      headlineItalic: 'penerangan yang jelas',
      headlineLine2: 'dan rawatan penuh teliti.',
      intro:
        'Terletak di Tingkat 1, KB Waterfront berhadapan Lotus’s Kota Bharu, Klinik Gigi Lembah Sireh menyediakan penjagaan pergigian yang lembut dan tidak tergesa-gesa untuk individu serta keluarga sekitar Kelantan.',
      supportingCopy:
        'Sama ada anda datang untuk pemeriksaan rutin selepas sekian lama atau sedang merancang rawatan pendakap gigi (braces), kami meluangkan masa untuk mendengar, menerangkan keadaan gigi dengan bahasa mudah, dan membincangkan pilihan rawatan sebelum bermula.',
      primaryCta: 'Tempah Konsultasi',
      secondaryCta: 'Kenali Doktor Kami',
      photoCaption: 'Ruang sambutan · Tingkat 1, KB Waterfront, Kota Bharu',
      photoAlt: 'Dinding logo bercahaya dan ruang menunggu Klinik Gigi Lembah Sireh',
      secondaryPhotoAlt: 'Bilik rawatan pergigian moden yang cerah di Klinik Gigi Lembah Sireh Kota Bharu',
    },
    philosophy: {
      eyebrow: 'Falsafah Klinik',
      heading: 'Penjagaan profesional, diterangkan tanpa tekanan atau tergesa-gesa',
      paragraphs: [
        'Ramai pesakit menangguhkan pemeriksaan gigi bukan kerana mengabaikan kesihatan mulut, tetapi kerana pengalaman terdahulu yang terasa tergesa-gesa atau kurang jelas. Di Klinik Gigi Lembah Sireh, setiap sesi disusun mengutamakan kejelasan, keselesaan, dan komunikasi yang menghormati pesakit.',
        'Bermula dari pemeriksaan pertama hingga rawatan susulan, pasukan kami menerangkan hasil pemeriksaan dengan tenang dalam Bahasa Melayu atau English, serta berkongsi pilihan rawatan dan anggaran kos di awal sesi supaya anda boleh membuat keputusan dengan yakin.',
      ],
      highlightLabel: 'Ringkasan Klinik · KB Waterfront',
      highlightPoints: [
        'Buka Isnin & Rabu–Ahad, 9:30 PG – 6:00 PTG (termasuk hujung minggu Kelantan; tutup Selasa)',
        'Komunikasi dwibahasa yang mesra dalam Bahasa Melayu dan English',
        'Kemudahan bilik X-ray pergigian digital / OPG di dalam klinik',
        'Lokasi mudah di Tingkat 1 berhadapan Lotus’s Kota Bharu dengan bayaran Kad Debit & NFC',
      ],
      principlesEyebrow: 'Pendekatan Penjagaan Pesakit Kami',
      principles: [
        {
          num: '01',
          title: 'Kejelasan sebelum setiap prosedur',
          description:
            'Kami menerangkan hasil pemeriksaan, pilihan yang sesuai, dan langkah rawatan dalam bahasa harian yang mudah difahami sebelum bermula.',
        },
        {
          num: '02',
          title: 'Rawatan lembut mengikut tahap sensitif anda',
          description:
            'Daripada semakan tahap ngilu sebelum cuci gigi hingga memastikan bius bertindak sepenuhnya, keselesaan anda menjadi keutamaan kami.',
        },
        {
          num: '03',
          title: 'Panduan telus tanpa paksaan',
          description:
            'Pilihan rawatan dan pertimbangan kos dibincangkan secara terbuka lebih awal supaya anda boleh bertanya dan memilih mengikut kesesuaian.',
        },
        {
          num: '04',
          title: 'Mesra untuk pesakit yang agak gementar',
          description:
            'Jika sudah bertahun tidak ke klinik gigi, anda akan disambut dengan sikap tenang, profesional, dan tanpa rasa kekok.',
        },
      ],
    },
    dentists: {
      eyebrow: 'Kenali Doktor Kami',
      heading: 'Penjagaan pergigian bertauliah berteraskan kepercayaan pesakit',
      lead: 'Struktur profil doktor di bawah merangkumi kelayakan akademik, nombor pendaftaran Majlis Pergigian Malaysia (MDC), dan biografi ringkas untuk disahkan oleh pihak klinik sebelum pelancaran rasmi.',
      verificationNoticeTitle: 'Pratonton Cadangan — Menunggu Pengesahan Kredensial Klinik',
      verificationNoticeBody:
        'Bagi mengekalkan ketepatan maklumat klinikal serta mematuhi garis panduan pengiklanan kesihatan Malaysia, kelayakan ijazah, nombor pendaftaran MDC/APC, dan biografi individu di bawah ditandakan sebagai menunggu pengesahan pengurusan klinik dan tidak direka.',
      teamPhotoCaption: 'Pasukan Klinik Gigi Lembah Sireh di ruang sambutan KB Waterfront.',
      teamPhotoAlt: 'Pasukan Klinik Gigi Lembah Sireh tersenyum di hadapan dinding logo klinik',
      profiles: [
        {
          id: 'lead-dentist',
          name: 'Dr. Yinnie Goh',
          role: 'Doktor Pergigian · Butiran Menunggu Pengesahan Klinik',
          qualifications: 'Untuk disahkan pihak klinik (Ijazah pergigian & universiti)',
          credentials: 'No. Pendaftaran MDC / APC — Menunggu pengesahan klinik',
          areasOfPractice: [
            'Pergigian Am',
            'Penjagaan Pencegahan & Scaling',
            'Konsultasi Ortodontik (Untuk disahkan)',
          ],
          languages: ['Bahasa Melayu', 'English'],
          bio: 'Biografi pratonton sementara — latar belakang klinikal penuh, bidang tumpuan, dan ringkasan pendekatan rawatan akan disemak serta disahkan sendiri oleh doktor sebelum penerbitan produksi.',
          verificationNote: 'Kredensial & bio menunggu pengesahan klinik',
          isPlaceholderPortrait: true,
        },
        {
          id: 'associate-dentist',
          name: 'Doktor Pergigian Klinik (Slot Profil)',
          role: 'Doktor Pergigian Bersekutu · Slot Templat Fasa 1',
          qualifications: 'Untuk dibekalkan pihak klinik selepas pengesahan',
          credentials: 'No. Pendaftaran MDC / APC — Menunggu pengesahan klinik',
          areasOfPractice: [
            'Pemeriksaan Rutin & Tampalan',
            'Rawatan Restoratif',
            'Pembedahan Mulut Ringan (Untuk disahkan)',
          ],
          languages: ['Bahasa Melayu', 'English'],
          bio: 'Templat profil doktor boleh guna semula yang disediakan untuk doktor tambahan di klinik. Fotografi potret rasmi, kelayakan sah, pendaftaran profesional, dan biografi yang diluluskan akan diisi selepas pengesahan klien.',
          verificationNote: 'Slot profil demo — menunggu butiran klinik',
          isPlaceholderPortrait: true,
        },
      ],
    },
    environment: {
      eyebrow: 'Suasana Klinik',
      heading: 'Ruang yang bersih dan menenangkan untuk keselesaan pesakit',
      lead: 'Setiap sudut klinik kami di KB Waterfront disusun agar terasa cerah, kemas, dan menyelesakan — daripada ruang menunggu bercahaya hangat hingga bilik X-ray di dalam klinik.',
      spaces: [
        {
          id: 'reception',
          label: 'Kaunter & Ruang Menunggu',
          title: 'Ruang duduk bercahaya hangat untuk membantu anda bertenang',
          description:
            'Masuki ruang menunggu moden yang kemas dengan tempat duduk berkusyen selesa dan sambutan mesra sebelum sesi konsultasi anda.',
          photoKey: 'checkup',
          photoAlt: 'Ruang menunggu moden bercahaya hangat di Klinik Gigi Lembah Sireh',
          photoObjectPosition: 'object-center',
        },
        {
          id: 'treatment-room',
          label: 'Bilik Rawatan',
          title: 'Bilik rawatan cerah dan tersusun untuk penerangan yang jelas',
          description:
            'Bilik rawatan kami dilengkapi kerusi pergigian ergonomik dan skrin pemaparan supaya doktor dapat menerangkan keadaan gigi dengan jelas dan selesa.',
          photoKey: 'heroChair',
          photoAlt: 'Bilik rawatan pergigian moden dengan pencahayaan semula jadi di Klinik Gigi Lembah Sireh',
          photoObjectPosition: 'object-center',
        },
        {
          id: 'xray-imaging',
          label: 'Kemudahan & Pengimejan Di Klinik',
          title: 'Bilik X-ray pergigian digital / OPG khusus',
          description:
            'Kemudahan pengimejan panoramik digital di dalam klinik memudahkan penilaian braces dan gigi bongsu diselesaikan di bawah satu bumbung.',
          photoKey: 'wisdom',
          photoAlt: 'Bilik X-ray pergigian digital OPG di dalam Klinik Gigi Lembah Sireh',
          photoObjectPosition: 'object-center',
        },
        {
          id: 'oral-care',
          label: 'Penjagaan & Pendidikan Pesakit',
          title: 'Panduan penjagaan rumah & ketelusan klinikal',
          description:
            'Lihat kelengkapan penjagaan mulut pilihan doktor serta panduan penjagaan harian untuk kesihatan gusi dan penyelenggaraan pendakap gigi.',
          photoKey: 'scaling',
          photoAlt: 'Rak penjagaan oral dengan berus gigi lembut dan produk kebersihan mulut di Klinik Gigi Lembah Sireh',
          photoObjectPosition: 'object-center',
        },
      ],
      comfortStripTitle: 'Kemudahan harian untuk pesakit sekitar Kota Bharu',
      comfortHighlights: [
        'Ruang parkir mudah di hadapan KB Waterfront, berhadapan Lotus’s Kota Bharu',
        'Buka Jumaat, Sabtu & Ahad (9:30 PG – 6:00 PTG) untuk temujanji hujung minggu',
        'Terima pembayaran Tunai, Kad Debit & tanpa sentuh NFC',
      ],
    },
    cta: {
      eyebrow: 'Sedia Bila Anda Sedia · Kota Bharu',
      heading: 'Ada soalan atau ingin merancang kunjungan pertama anda?',
      supportingCopy:
        'Hantar pertanyaan konsultasi melalui WhatsApp dengan hari dan masa pilihan anda — pasukan klinik kami akan membalas untuk membantu dan mengesahkan kekosongan slot.',
      primaryCta: 'Tempah Konsultasi di WhatsApp',
      callLabel: 'Hubungi +60 11-3752 1600',
      inquiryNotice:
        'Penghantaran mesej WhatsApp memulakan perbualan bersama kaunter klinik kami; pengesahan temujanji dibuat terus oleh staf klinik.',
      bookingContextNote: 'Pertanyaan konsultasi pergigian am (dari halaman Tentang Kami)',
    },
  },
};
