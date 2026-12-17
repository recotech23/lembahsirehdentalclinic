import { buildPath } from '../../lib/routing';
import type { Lang } from '../../types/site';
import type { TreatmentDetailData } from '../../types/treatment';

export const BRACES_TREATMENT: Record<Lang, TreatmentDetailData> = {
  en: {
    id: 'braces',
    slug: 'braces',
    breadcrumbHomeLabel: 'Home',
    breadcrumbTreatmentsLabel: 'Treatments',
    breadcrumbCurrentLabel: 'Braces & Orthodontics',
    whatsAppPrefill:
      "Hi Lembah Sireh Dental Clinic, I'd like to inquire about a Braces / Orthodontic consultation. Could you please share available consultation slots? Thank you.",
    bookingContextNote: 'Braces / Orthodontic consultation inquiry',
    hero: {
      eyebrow: 'Orthodontic Care · KB Waterfront, Kota Bharu',
      title: 'Braces & Orthodontics,',
      titleItalic: 'guided step by step.',
      subtitle:
        'Considering braces for crowding, spacing, or bite alignment? Start with an unhurried clinical consultation where our doctors assess your teeth, answer your questions clearly, and outline suitable options before you commit.',
      primaryCta: 'Book Braces Consultation',
      secondaryCta: 'See Treatment Process',
      photoKey: 'heroChair',
      photoAlt: 'Bright dental treatment room at Lembah Sireh Dental Clinic used for orthodontic consultations',
      photoCaption: 'On-site consultations & OPG X-ray · KB Waterfront',
      photoObjectPosition: 'object-center',
      secondaryPhotoKey: 'wisdom',
      secondaryPhotoAlt: 'On-site digital OPG dental X-ray room at Lembah Sireh Dental Clinic Kota Bharu',
      reassuranceNote:
        'Consultations include an open discussion of suitability, care commitment, and fee considerations before any treatment begins.',
    },
    overview: {
      eyebrow: 'Treatment Overview',
      heading: 'How orthodontic braces work to align your smile',
      paragraphs: [
        'Dental braces are orthodontic appliances designed to guide teeth gradually into healthier, more balanced positions. Using small brackets and gentle wires adjusted over time, braces apply steady, controlled pressure to encourage teeth and bite alignment to shift safely.',
        'Patients consider braces for both everyday comfort and long-term oral health. Straighter teeth can be easier to brush and clean thoroughly, while a balanced bite helps distribute chewing forces more evenly across the jaw.',
        'Because every mouth and jaw structure is different, orthodontic treatment always begins with a thorough dental check-up and discussion rather than a one-size-fits-all plan.',
      ],
      keyPointsTitle: 'What makes a good starting point',
      keyPoints: [
        'Assessment of gum health, cavities, and overall tooth condition before starting',
        'On-site digital dental X-ray / OPG room to support clinical assessment under one roof',
        'Plain-language explanation of suitable appliance options and day-to-day care',
        'Flexible Monday & Wednesday–Sunday hours (9:30 AM – 6:00 PM) for follow-up visits',
      ],
    },
    suitability: {
      eyebrow: 'Who Is It For?',
      heading: 'Common alignment concerns braces may help address',
      lead: 'Teens, university students, and working adults commonly inquire about braces for the concerns below.',
      items: [
        {
          title: 'Crowded teeth',
          description:
            'When there is limited space in the jaw, teeth may overlap, twist, or sit tightly together, making thorough brushing and flossing harder.',
        },
        {
          title: 'Misaligned teeth',
          description:
            'Teeth that sit unevenly or lean forward or inward can affect smile balance as well as how evenly upper and lower teeth meet.',
        },
        {
          title: 'Gaps between teeth',
          description:
            'Noticeable spacing between teeth may occur naturally or after missing teeth, and can sometimes trap food or affect bite stability.',
        },
        {
          title: 'Bite alignment concerns',
          description:
            'Differences in how the upper and lower arches meet — such as deep bite, open bite, underbite, or crossbite — may benefit from orthodontic evaluation.',
        },
      ],
      clinicalDisclaimer:
        'Individual suitability can only be determined after an in-person clinical examination and appropriate imaging by a qualified dentist. Underlying gum health and restorative needs are always reviewed first.',
    },
    balance: {
      eyebrow: 'Benefits & Considerations',
      heading: 'A balanced view before you decide',
      lead: 'Understanding both the potential benefits and everyday responsibilities of wearing braces helps you plan comfortably.',
      benefitsTitle: 'Potential Benefits',
      benefits: [
        'Gradually improves alignment of crowded, rotated, or spaced teeth',
        'Can support a more balanced bite and smoother chewing function',
        'Aligned teeth are often easier to keep clean with daily brushing and flossing',
        'Structured progress monitored through scheduled clinical reviews',
      ],
      considerationsTitle: 'Practical Considerations',
      considerations: [
        'Requires consistent daily brushing around brackets and interdental cleaning',
        'Temporary mild soreness or tightness is common after fitting and adjustments',
        'Very hard, crunchy, or sticky foods should be avoided to protect brackets',
        'Regular follow-up appointments and long-term retainer wear are essential after removal',
      ],
      expectationNote:
        'Clinical outcomes and treatment progress vary between individuals depending on biological response, case complexity, and adherence to care instructions. No specific clinical result can be guaranteed without an assessment.',
    },
    process: {
      eyebrow: 'Treatment Process',
      heading: 'What the orthodontic journey typically looks like',
      lead: 'Every step is explained clearly in advance so you always know what to expect at your visits.',
      steps: [
        {
          stepNumber: '01',
          visualKey: 'consultation',
          title: 'Initial consultation',
          description:
            'Share your smile goals, ask questions freely, and have an initial look at your teeth and bite with no obligation to proceed on the same day.',
        },
        {
          stepNumber: '02',
          visualKey: 'assessment',
          title: 'Dental assessment',
          description:
            'A detailed clinical examination of teeth, gums, and jaw alignment — supported by on-site digital dental X-rays and records where clinically indicated.',
        },
        {
          stepNumber: '03',
          visualKey: 'planning',
          title: 'Treatment planning',
          description:
            'Your dentist reviews findings with you, outlines suitable orthodontic options, discusses expected care steps, and explains fee considerations upfront.',
        },
        {
          stepNumber: '04',
          visualKey: 'fitting',
          title: 'Braces fitting, where appropriate',
          description:
            'Once gums and teeth are healthy and ready, brackets and wires are fitted carefully, followed by a practical walkthrough on brushing and comfort.',
        },
        {
          stepNumber: '05',
          visualKey: 'followup',
          title: 'Follow-up appointments',
          description:
            'Scheduled review visits allow your dentist to check progress, make gentle adjustments, and support oral hygiene throughout treatment.',
        },
        {
          stepNumber: '06',
          visualKey: 'retention',
          title: 'Retention and aftercare',
          description:
            'After active alignment finishes, custom retainers and aftercare guidance help maintain tooth stability over the long term.',
        },
      ],
    },
    faq: {
      eyebrow: 'Braces FAQ',
      heading: 'Practical questions patients ask about braces',
      lead: 'Honest, general guidance to help you prepare for your orthodontic consultation.',
      items: [
        {
          id: 'duration',
          q: 'How long does braces treatment usually take?',
          a: 'Treatment duration varies widely from person to person depending on bite complexity, tooth movement needed, gum health, and attendance at follow-up visits. Your dentist will discuss a realistic estimate only after examining your teeth and X-rays.',
        },
        {
          id: 'discomfort',
          q: 'Do braces hurt during fitting or adjustments?',
          a: 'Fitting braces is generally comfortable and does not require injections. Mild soreness, tightness, or cheek rubbing is common for a few days after placement or adjustment visits as teeth begin shifting, and your doctor will share simple comfort measures such as orthodontic wax and soft foods.',
        },
        {
          id: 'oral-care',
          q: 'How do I brush and care for my teeth while wearing braces?',
          a: 'Braces create extra areas where plaque can settle, so brushing carefully after meals, using interdental brushes or floss threaders, and keeping up with routine dental scaling help protect both teeth and gums throughout treatment.',
        },
        {
          id: 'eating',
          q: 'What foods should I be careful with when wearing braces?',
          a: 'Softer meals are helpful during the first few days after fitting or adjustments. Throughout treatment, it is best to avoid biting directly into very hard, sticky, or chewy foods (such as ice, hard nuts, or sticky candy) and to cut firm fruits into smaller pieces so brackets stay secure.',
        },
        {
          id: 'follow-ups',
          q: 'How often are follow-up appointments needed?',
          a: 'Follow-up intervals are planned by your dentist according to your treatment stage so progress stays safe and steady. Because our KB Waterfront clinic is open Monday and Wednesday through Sunday (closed Tuesdays), weekend adjustment slots are also available subject to scheduling.',
        },
        {
          id: 'cost-considerations',
          q: 'How are braces fees structured?',
          a: 'Treatment fees depend on your individual clinical findings, any preparatory care needed (such as scaling or fillings), and the orthodontic approach recommended. During your consultation, our doctors explain all fee considerations transparently upfront before you decide — with Debit Card, NFC, and cash accepted.',
        },
      ],
    },
    related: {
      eyebrow: 'Related Treatments',
      heading: 'Other dental care available at our clinic',
      lead: 'Explore our core treatments on the homepage or send a WhatsApp inquiry for the care you need.',
      items: [
        {
          id: 'scaling',
          title: 'Scaling & Polishing',
          tag: 'Gentle & thorough',
          description:
            'Low-sensitivity plaque and tartar removal — often recommended before starting braces and during orthodontic maintenance.',
          ctaLabel: 'View on homepage',
          anchorHref: buildPath('home', 'en', 'treatments'),
          bookingLabel: 'Inquire',
        },
        {
          id: 'wisdom',
          title: 'Wisdom Tooth Surgery',
          tag: 'On-site OPG X-ray',
          description:
            'Carefully numbed minor oral surgery with on-site digital imaging when impacted wisdom teeth require assessment.',
          ctaLabel: 'View on homepage',
          anchorHref: buildPath('home', 'en', 'treatments'),
          bookingLabel: 'Inquire',
        },
        {
          id: 'checkup',
          title: 'Routine Check-Up & Fillings',
          tag: 'Zero-judgment care',
          description:
            'Unhurried dental check-ups and natural tooth-coloured composite fillings to keep teeth healthy before or after braces.',
          ctaLabel: 'View on homepage',
          anchorHref: buildPath('home', 'en', 'treatments'),
          bookingLabel: 'Inquire',
        },
      ],
    },
    cta: {
      eyebrow: 'Orthodontic Consultation · Kota Bharu',
      heading: 'Thinking about braces? Start with a clear conversation.',
      supportingCopy:
        'Request an orthodontic consultation at our KB Waterfront clinic. Pick a preferred day and time or message us directly on WhatsApp — our front desk will reply to confirm availability.',
      primaryCta: 'Request Braces Consultation',
      directWhatsAppLabel: 'Message on WhatsApp',
      callLabel: 'Call +60 11-3752 1600',
      inquiryNotice:
        'Sending a WhatsApp message submits a consultation inquiry and is not an automatic booking confirmation. Clinic staff will confirm your appointment slot directly.',
    },
  },

  bm: {
    id: 'braces',
    slug: 'braces',
    breadcrumbHomeLabel: 'Utama',
    breadcrumbTreatmentsLabel: 'Rawatan',
    breadcrumbCurrentLabel: 'Braces (Pendakap Gigi)',
    whatsAppPrefill:
      'Salam Klinik Gigi Lembah Sireh, saya ingin bertanyakan mengenai konsultasi Braces (Pendakap Gigi). Boleh kongsikan slot konsultasi yang tersedia? Terima kasih.',
    bookingContextNote: 'Pertanyaan konsultasi Braces (Pendakap Gigi)',
    hero: {
      eyebrow: 'Rawatan Ortodontik · KB Waterfront, Kota Bharu',
      title: 'Braces (Pendakap Gigi),',
      titleItalic: 'dibimbing langkah demi langkah.',
      subtitle:
        'Sedang mempertimbangkan braces untuk gigi bertindih, jarak antara gigi, atau masalah gigitan? Mulakan dengan sesi konsultasi yang tenang supaya doktor dapat memeriksa keadaan gigi anda dan menerangkan pilihan sesuai sebelum anda membuat keputusan.',
      primaryCta: 'Tempah Konsultasi Braces',
      secondaryCta: 'Lihat Proses Rawatan',
      photoKey: 'heroChair',
      photoAlt: 'Bilik rawatan pergigian moden di Klinik Gigi Lembah Sireh untuk konsultasi braces',
      photoCaption: 'Konsultasi & bilik X-ray OPG di klinik · KB Waterfront',
      photoObjectPosition: 'object-center',
      secondaryPhotoKey: 'wisdom',
      secondaryPhotoAlt: 'Bilik X-ray pergigian digital OPG di Klinik Gigi Lembah Sireh Kota Bharu',
      reassuranceNote:
        'Sesi konsultasi merangkumi penerangan terbuka mengenai kesesuaian, komitmen penjagaan, dan pertimbangan kos sebelum sebarang rawatan dimulakan.',
    },
    overview: {
      eyebrow: 'Pengenalan Rawatan',
      heading: 'Bagaimana pendakap gigi membantu menyusun senyuman anda',
      paragraphs: [
        'Pendakap gigi (braces) ialah alat ortodontik yang direka untuk menggerakkan gigi secara berperingkat ke kedudukan yang lebih teratur dan seimbang. Melalui braket kecil dan dawai khas yang dilaras secara berkala, daya yang lembut dan terkawal membantu menyelaraskan susunan gigi dan gigitan dengan selamat.',
        'Pesakit mempertimbangkan braces atas faktor keselesaan harian dan kesihatan mulut jangka panjang. Gigi yang lebih tersusun selalunya lebih mudah diberus dengan bersih, manakala gigitan yang seimbang membantu pengagihan tekanan kunyahan secara lebih sekata.',
        'Oleh kerana struktur rahang dan keadaan gigi setiap individu berbeza, rawatan braces sentiasa dimulakan dengan pemeriksaan klinikal menyeluruh dan bukannya pelan yang sama untuk semua orang.',
      ],
      keyPointsTitle: 'Langkah permulaan yang teratur',
      keyPoints: [
        'Semakan kesihatan gusi, gigi berlubang, dan keadaan mulut sebelum rawatan bermula',
        'Kemudahan bilik X-ray pergigian digital / OPG di klinik untuk penilaian di bawah satu bumbung',
        'Penerangan mudah faham mengenai pilihan pendakap gigi serta penjagaan harian',
        'Waktu operasi Isnin & Rabu–Ahad (9:30 PG – 6:00 PTG) yang memudahkan temujanji susulan',
      ],
    },
    suitability: {
      eyebrow: 'Sesuai Untuk Siapa?',
      heading: 'Keadaan susunan gigi yang biasa dinilai untuk rawatan braces',
      lead: 'Remaja, pelajar universiti, dan golongan dewasa biasanya bertanya tentang braces bagi keadaan berikut.',
      items: [
        {
          title: 'Gigi bertindih atau sesak',
          description:
            'Apabila ruang rahang terhad, gigi boleh tumbuh bertindih atau berpusing sehingga menyukarkan pembersihan harian menggunakan berus dan flos.',
        },
        {
          title: 'Susunan gigi tidak sekata',
          description:
            'Gigi yang condong ke hadapan, ke dalam, atau tidak sejajar boleh menjejaskan keseimbangan senyuman serta pertemuan gigi atas dan bawah.',
        },
        {
          title: 'Ruang jarang antara gigi',
          description:
            'Jurang yang ketara antara gigi boleh berlaku secara semula jadi atau akibat kehilangan gigi, dan kadangkala mudah memerangkap sisa makanan.',
        },
        {
          title: 'Masalah keselarasan gigitan',
          description:
            'Ketidakseimbangan pertemuan rahang atas dan bawah — seperti gigitan dalam, gigitan terbuka, atau gigitan silang — boleh dinilai melalui pemeriksaan ortodontik.',
        },
      ],
      clinicalDisclaimer:
        'Kesesuaian rawatan hanya dapat ditentukan selepas pemeriksaan klinikal secara bersemuka dan pengimejan yang bersesuaian oleh doktor pergigian bertauliah. Kesihatan gusi dan keperluan rawatan asas sentiasa disemak terlebih dahulu.',
    },
    balance: {
      eyebrow: 'Manfaat & Pertimbangan',
      heading: 'Gambaran seimbang sebelum anda membuat keputusan',
      lead: 'Memahami potensi manfaat serta komitmen harian memakai braces membantu anda bersedia dengan lebih yakin.',
      benefitsTitle: 'Potensi Manfaat',
      benefits: [
        'Membantu menyusun gigi yang bertindih, jarang, atau tidak sekata secara berperingkat',
        'Dapat menyokong keseimbangan gigitan dan fungsi kunyahan yang lebih selesa',
        'Gigi yang tersusun lazimnya lebih mudah dibersihkan setiap hari',
        'Kemajuan susunan gigi dipantau secara berkala oleh doktor pergigian',
      ],
      considerationsTitle: 'Pertimbangan Praktikal',
      considerations: [
        'Memerlukan disiplin memberus gigi di sekeliling braket serta pembersihan celah gigi setiap hari',
        'Rasa lenguh ringan atau sedikit ketat sementara adalah perkara biasa selepas pemasangan dan pelarasan',
        'Makanan terlalu keras, rangup, atau melekit perlu dielakkan supaya braket tidak mudah tertanggal',
        'Temujanji susulan berkala dan pemakaian retainer selepas buka braces amat penting untuk mengekalkan hasil',
      ],
      expectationNote:
        'Hasil klinikal dan tempoh tindak balas berbeza mengikut keadaan gigi setiap individu, kerumitan kes, serta pematuhan arahan penjagaan. Tiada keputusan klinikal khusus yang boleh dijamin tanpa pemeriksaan.',
    },
    process: {
      eyebrow: 'Proses Rawatan',
      heading: 'Perjalanan rawatan braces langkah demi langkah',
      lead: 'Setiap fasa diterangkan lebih awal supaya anda sentiasa faham apa yang berlaku pada setiap temujanji.',
      steps: [
        {
          stepNumber: '01',
          visualKey: 'consultation',
          title: 'Konsultasi awal',
          description:
            'Kongsikan matlamat senyuman anda, ajukan apa sahaja soalan, dan dapatkan pandangan awal tanpa paksaan untuk terus memulakan rawatan pada hari yang sama.',
        },
        {
          stepNumber: '02',
          visualKey: 'assessment',
          title: 'Penilaian pergigian',
          description:
            'Pemeriksaan teliti terhadap gigi, gusi, dan gigitan — dibantu oleh X-ray pergigian digital di klinik serta rekod klinikal jika diperlukan.',
        },
        {
          stepNumber: '03',
          visualKey: 'planning',
          title: 'Perancangan rawatan',
          description:
            'Doktor menerangkan hasil penilaian, pilihan rawatan ortodontik yang sesuai, langkah penjagaan, serta pertimbangan kos secara telus di awal perancangan.',
        },
        {
          stepNumber: '04',
          visualKey: 'fitting',
          title: 'Pemasangan braces, jika bersesuaian',
          description:
            'Setelah gigi dan gusi berada dalam keadaan sihat serta bersedia, braket dan dawai dipasang dengan cermat diikuti panduan praktikal memberus dan keselesaan.',
        },
        {
          stepNumber: '05',
          visualKey: 'followup',
          title: 'Temujanji susulan',
          description:
            'Lawatan berkala membolehkan doktor memantau pergerakan gigi, melakukan pelarasan lembut, dan memastikan kebersihan mulut kekal terjaga.',
        },
        {
          stepNumber: '06',
          visualKey: 'retention',
          title: 'Retainer dan penjagaan jangka panjang',
          description:
            'Setelah rawatan aktif selesai, pemakaian retainer khas dan panduan penjagaan susulan membantu mengekalkan kestabilan susunan gigi anda.',
        },
      ],
    },
    faq: {
      eyebrow: 'Soalan Lazim Braces',
      heading: 'Soalan praktikal yang sering ditanya tentang braces',
      lead: 'Panduan umum yang jujur bagi membantu anda bersedia sebelum sesi konsultasi ortodontik.',
      items: [
        {
          id: 'duration',
          q: 'Berapa lama tempoh rawatan braces biasanya mengambil masa?',
          a: 'Tempoh rawatan berbeza bagi setiap individu bergantung pada tahap kerumitan gigitan, pergerakan gigi yang diperlukan, kesihatan gusi, serta kehadiran temujanji susulan. Doktor akan berkongsi anggaran yang realistik hanya selepas memeriksa gigi dan X-ray anda.',
        },
        {
          id: 'discomfort',
          q: 'Adakah pemasangan atau pelarasan braces terasa sakit?',
          a: 'Proses pemasangan braces secara amnya selesa dan tidak memerlukan suntikan. Rasa sedikit lenguh, ketat, atau geseran ringan pada bahagian pipi adalah perkara biasa untuk beberapa hari selepas pemasangan atau pelarasan; doktor akan berkongsi tip mudah seperti lilin ortodontik dan pemilihan makanan lembut.',
        },
        {
          id: 'oral-care',
          q: 'Bagaimana cara menjaga kebersihan gigi semasa memakai braces?',
          a: 'Braket menambah ruang di mana plak boleh terkumpul, jadi memberus dengan cermat selepas makan, menggunakan berus interdental atau flos khas, serta menjalani cuci gigi berkala membantu menjaga kesihatan gigi dan gusi sepanjang rawatan.',
        },
        {
          id: 'eating',
          q: 'Apakah makanan yang perlu diberi perhatian apabila memakai braces?',
          a: 'Makanan lembut lebih selesa pada beberapa hari pertama selepas pemasangan atau pelarasan. Sepanjang rawatan, elakkan menggigit terus makanan terlalu keras, melekit, atau liat (seperti ais, kacang keras, atau gula-gula melekit) dan potong buah keras kepada saiz kecil bagi menjaga ketahanan braket.',
        },
        {
          id: 'follow-ups',
          q: 'Berapa kerap temujanji susulan perlu dihadiri?',
          a: 'Kekerapan temujanji susulan ditentukan oleh doktor mengikut fasa rawatan anda agar pergerakan gigi kekal selamat dan teratur. Klinik kami di KB Waterfront dibuka Isnin serta Rabu hingga Ahad (tutup Selasa), jadi slot hujung minggu juga boleh dirancang mengikut kekosongan.',
        },
        {
          id: 'cost-considerations',
          q: 'Bagaimanakah pertimbangan kos rawatan braces ditentukan?',
          a: 'Kos rawatan bergantung pada hasil pemeriksaan klinikal individu, sebarang rawatan persediaan yang diperlukan (seperti cuci gigi atau tampalan), serta pendekatan braces yang disyorkan. Semasa konsultasi, doktor menerangkan anggaran kos secara telus sebelum anda membuat keputusan — dengan bayaran Kad Debit, NFC, dan tunai diterima.',
        },
      ],
    },
    related: {
      eyebrow: 'Rawatan Berkaitan',
      heading: 'Rawatan pergigian lain di klinik kami',
      lead: 'Lihat rawatan teras kami di halaman utama atau hantar pertanyaan WhatsApp untuk rawatan yang anda perlukan.',
      items: [
        {
          id: 'scaling',
          title: 'Cuci Gigi (Scaling) & Polish',
          tag: 'Lembut & teliti',
          description:
            'Pembersihan plak dan karang gigi dengan lembut — sering disarankan sebelum memulakan braces dan semasa penjagaan berkala.',
          ctaLabel: 'Lihat di halaman utama',
          anchorHref: buildPath('home', 'bm', 'treatments'),
          bookingLabel: 'Tanya slot',
        },
        {
          id: 'wisdom',
          title: 'Cabut / Bedah Gigi Bongsu',
          tag: 'X-ray OPG di klinik',
          description:
            'Pembedahan mulut ringan dengan bius teliti dan pengimejan digital di klinik sekiranya gigi bongsu terimpak memerlukan penilaian.',
          ctaLabel: 'Lihat di halaman utama',
          anchorHref: buildPath('home', 'bm', 'treatments'),
          bookingLabel: 'Tanya slot',
        },
        {
          id: 'checkup',
          title: 'Check-Up & Tampal Gigi',
          tag: 'Santai & telus',
          description:
            'Pemeriksaan gigi tidak tergesa-gesa dan tampalan komposit sewarna gigi untuk memastikan kesihatan mulut sebelum atau selepas braces.',
          ctaLabel: 'Lihat di halaman utama',
          anchorHref: buildPath('home', 'bm', 'treatments'),
          bookingLabel: 'Tanya slot',
        },
      ],
    },
    cta: {
      eyebrow: 'Konsultasi Ortodontik · Kota Bharu',
      heading: 'Bercadang membuat braces? Mulakan dengan penerangan yang jelas.',
      supportingCopy:
        'Mohon sesi konsultasi braces di klinik KB Waterfront kami. Pilih hari dan masa pilihan atau terus mesej di WhatsApp — kaunter klinik kami akan membalas untuk mengesahkan kekosongan slot.',
      primaryCta: 'Mohon Konsultasi Braces',
      directWhatsAppLabel: 'Mesej di WhatsApp',
      callLabel: 'Hubungi +60 11-3752 1600',
      inquiryNotice:
        'Penghantaran mesej WhatsApp adalah pertanyaan konsultasi dan bukan pengesahan temujanji automatik. Staf klinik kami akan mengesahkan slot anda secara langsung.',
    },
  },
};
