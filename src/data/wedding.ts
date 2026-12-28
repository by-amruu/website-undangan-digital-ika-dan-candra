export interface CoverData {
  brideNickname: string
  groomNickname: string
  eventDateDisplay: string
  defaultGuestFallback: string
  subtitle: string
  openButtonLabel: string
  coverImage: string
}

export interface HeroData {
  targetIsoDatetime: string
  eventDurationHours: number
  heroImage: string
  tagline: string
}

export interface PreweddingQuoteData {
  image: string
  imageAlt: string
  captionTitle: string
  verseRef: string
  verseTranslation: string
}

export interface OpeningGreetingData {
  heading: string
  bismillahArabic: string
  bismillahLatin: string
  greetingText: string
}

export interface CoupleProfile {
  roleLabel: string
  nickname: string
  fullName: string
  title?: string
  childOrder: string
  fatherName: string
  motherName: string
  instagramHandle: string
  instagramUrl: string
  address?: string
  photo: string
  photoAlt: string
}

export interface EventCalendarData {
  title: string
  description: string
  location: string
  startIso: string
  endIso: string
}

export interface WeddingEventItem {
  id: 'akad' | 'resepsi' | 'ngunduh_mantu'
  title: string
  dayAndDate: string
  timeDisplay: string
  venueName: string
  address: string
  mapsEmbedUrl: string
  mapsDirectionUrl: string
  calendar: EventCalendarData
}

export interface LoveStoryItem {
  id: string
  phase: string
  dateLabel: string
  title: string
  story: string
  photo: string
  photoAlt: string
}

export interface GalleryPhotoItem {
  id: string
  src: string
  alt: string
  caption: string
  aspectRatio?: 'portrait' | 'landscape' | 'square'
}

export interface WishesConfig {
  pageSize: number
  maxNameLength: number
  maxMessageLength: number
  minMessageLength: number
  cooldownSeconds: number
  moderationNotice: string
}

export interface BankAccountItem {
  id: string
  bankName: string
  accountNumber: string
  accountHolder: string
  ownerLabel?: 'Mempelai Wanita' | 'Mempelai Pria'
}

export interface WeddingGiftData {
  heading: string
  caption: string
  bankAccounts: BankAccountItem[]
  shippingAddress: {
    recipientName: string
    phone: string
    address: string
    note?: string
  }
}

export interface ClosingData {
  happyFamilyLabel: string
  coupleDisplayName: string
  thankYouCaption: string
  photo: string
  photoAlt: string
  contactName: string
  contactPhone: string
  contactWhatsappUrl: string
  creditText: string
  musicCreditText: string
  backgroundMusicUrl: string
  backgroundMusicTitle: string
}

export interface WeddingData {
  cover: CoverData
  hero: HeroData
  preweddingQuote: PreweddingQuoteData
  openingGreeting: OpeningGreetingData
  bride: CoupleProfile
  groom: CoupleProfile
  events: WeddingEventItem[]
  loveStory: LoveStoryItem[]
  gallery: GalleryPhotoItem[]
  wishesConfig: WishesConfig
  weddingGift: WeddingGiftData
  closing: ClosingData
}

export const weddingData: WeddingData = {
  // 1) Cover
  cover: {
    brideNickname: 'Ika',
    groomNickname: 'Candra',
    eventDateDisplay: 'Sabtu, 27 Maret 2027',
    defaultGuestFallback: 'Bapak/Ibu/Saudara/i',
    subtitle: 'The Wedding of',
    openButtonLabel: 'Buka Undangan',
    coverImage: '/images/wedding/cover-buka-undangan.jpg',
  },

  // 2) Hero & Countdown
  hero: {
    targetIsoDatetime: '2027-03-27T08:00:00+07:00',
    eventDurationHours: 6,
    heroImage: '/images/wedding/cover-buletan-save-our-special-day.jpg',
    tagline: 'Save Our Special Day',
  },

  // 3) Foto Pre-Wedding + caption We Found Love + QS Ar-Rum: 21
  preweddingQuote: {
    image: '/images/wedding/we-found-love.jpg',
    imageAlt: 'Foto Pre-Wedding Ika dan Candra',
    captionTitle: 'We Found Love',
    verseRef: 'QS. Ar-Rum: 21',
    verseTranslation:
      'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.',
  },

  // 4) We Are Getting Married + Bismillahirrahmanirrahim
  openingGreeting: {
    heading: 'We Are Getting Married',
    bismillahArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    bismillahLatin: 'Bismillahirrahmanirrahim',
    greetingText:
      'Assalamu’alaikum Warahmatullahi Wabarakatuh. Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan acara pernikahan putra-putri kami:',
  },

  // 5) Profil Mempelai Wanita
  bride: {
    roleLabel: 'Mempelai Wanita',
    nickname: 'Ika',
    fullName: 'Ika Berliana Fauziah',
    title: 'S. Pd',
    childOrder: 'Putri dari',
    fatherName: 'Bapak Supriyadi',
    motherName: 'Ibu Iswantini',
    instagramHandle: '@ika_berliana',
    instagramUrl: 'https://instagram.com/ika_berliana',
    address: 'Dk. Klapagada RT 002 RW 001, Sruweng, Kecamatan Sruweng, Kabupaten Kebumen',
    photo: '/images/wedding/mempelai-wanita.jpg',
    photoAlt: 'Foto Mempelai Wanita Ika Berliana Fauziah',
  },

  // 6) Profil Mempelai Pria
  groom: {
    roleLabel: 'Mempelai Pria',
    nickname: 'Candra',
    fullName: 'Riskha Candra Herjunawa',
    title: 'S. Sn',
    childOrder: 'Putra dari',
    fatherName: 'Bapak Sudarmanto',
    motherName: 'Ibu Sri Lestari Nurhayati',
    instagramHandle: '@herjunawa',
    instagramUrl: 'https://instagram.com/herjunawa',
    address: 'Dk. Batan RT 004 RW 007, Dlimas, Ceper, Kabupaten Klaten',
    photo: '/images/wedding/mempelai-pria.jpg',
    photoAlt: 'Foto Mempelai Pria Riskha Candra Herjunawa',
  },

  // 7) Save the Date: Akad Nikah & Resepsi
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      dayAndDate: 'Sabtu, 27 Maret 2027',
      timeDisplay: '08.00 – 09.00 WIB',
      venueName: 'Gedung Candisari',
      address: 'Kecamatan Karanganyar, Kabupaten Kebumen',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=Gedung+Candisari+Karanganyar+Kebumen&t=&z=16&ie=UTF8&iwloc=&output=embed',
      mapsDirectionUrl:
        'https://www.google.com/maps/search/?api=1&query=Gedung+Candisari+Karanganyar+Kebumen',
      calendar: {
        title: 'Akad Nikah Ika & Candra',
        description:
          'Akad Nikah Ika Berliana Fauziah, S. Pd & Riskha Candra Herjunawa, S. Sn. Mohon doa restu Bapak/Ibu/Saudara/i.',
        location: 'Gedung Candisari, Kecamatan Karanganyar, Kabupaten Kebumen',
        startIso: '2027-03-27T08:00:00+07:00',
        endIso: '2027-03-27T09:00:00+07:00',
      },
    },
    {
      id: 'resepsi',
      title: 'Resepsi',
      dayAndDate: 'Sabtu, 27 Maret 2027',
      timeDisplay: '10.00 – 14.00 WIB',
      venueName: 'Gedung Candisari',
      address: 'Kecamatan Karanganyar, Kabupaten Kebumen',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=Gedung+Candisari+Karanganyar+Kebumen&t=&z=16&ie=UTF8&iwloc=&output=embed',
      mapsDirectionUrl:
        'https://www.google.com/maps/search/?api=1&query=Gedung+Candisari+Karanganyar+Kebumen',
      calendar: {
        title: 'Resepsi Pernikahan Ika & Candra',
        description:
          'Resepsi Pernikahan Ika Berliana Fauziah, S. Pd & Riskha Candra Herjunawa, S. Sn. Kehadiran Anda merupakan kebahagiaan bagi kami.',
        location: 'Gedung Candisari, Kecamatan Karanganyar, Kabupaten Kebumen',
        startIso: '2027-03-27T10:00:00+07:00',
        endIso: '2027-03-27T14:00:00+07:00',
      },
    },
  ],

  // 8) Love Story (awal bertemu, lamaran, menikah + foto bareng)
  loveStory: [
    {
      id: 'awal-bertemu',
      phase: 'Awal Bertemu',
      dateLabel: '6 Oktober 2018',
      title: 'Pertemuan Pertama yang Tak Terduga',
      story:
        'Pertemuan sederhana di sebuah kegiatan komunitas membawa kami pada percakapan panjang yang hangat. Dari sanalah kami mulai saling mengenal dan menemukan banyak kesamaan.',
      photo: '/images/wedding/pertemuan-pertama.jpg',
      photoAlt: 'Momen awal bertemu Ika dan Candra',
    },
    {
      id: 'lamaran',
      phase: 'Lamaran',
      dateLabel: '13 Desember 2026',
      title: 'Mengikat Janji di Hadapan Keluarga',
      story:
        'Dengan niat tulus dan restu kedua orang tua, kami melangkah lebih dekat melalui prosesi lamaran sederhana yang penuh kehangatan dan doa.',
      photo: '/images/wedding/lamaran.jpg',
      photoAlt: 'Momen lamaran Ika dan Candra',
    },
    {
      id: 'menikah',
      phase: 'Menikah',
      dateLabel: '27 Maret 2027',
      title: 'Memulai Babak Baru Bersama',
      story:
        'InsyaAllah kami akan menyatukan langkah dalam ikatan suci pernikahan. Doa restu dari Bapak/Ibu/Saudara/i adalah hadiah terindah bagi perjalanan kami.',
      photo: '/images/wedding/cover-memulai-babak-baru.jpg',
      photoAlt: 'Foto bersama Ika dan Candra menuju hari pernikahan',
    },
  ],

  // 9) Gallery (photobooth pre-wedding + captions, siap lazy-load)
  gallery: [
    {
      id: 'gal-1',
      src: '/images/wedding/gallery-1.jpg',
      alt: 'Pre-wedding Ika dan Candra 1',
      caption: 'Senyum hangat di setiap langkah bersama.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-2',
      src: '/images/wedding/gallery-2.jpg',
      alt: 'Pre-wedding Ika dan Candra 2',
      caption: 'Tertawa lepas menikmati momen berdua.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-3',
      src: '/images/wedding/gallery-3.jpg',
      alt: 'Pre-wedding Ika dan Candra 3',
      caption: 'Langkah kecil menuju hari yang dinanti.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-4',
      src: '/images/wedding/gallery-4.jpg',
      alt: 'Pre-wedding Ika dan Candra 4',
      caption: 'Anggun dan tenang menyambut hari bahagia.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-5',
      src: '/images/wedding/gallery-5.jpg',
      alt: 'Pre-wedding Ika dan Candra 5',
      caption: 'Keyakinan hati untuk melangkah bersama.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-6',
      src: '/images/wedding/gallery-6.jpg',
      alt: 'Pre-wedding Ika dan Candra 6',
      caption: 'Menanti momen indah yang telah lama didoakan.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-7',
      src: '/images/wedding/gallery-7.jpg',
      alt: 'Pre-wedding Ika dan Candra 7',
      caption: 'Sederhana namun penuh makna.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-8',
      src: '/images/wedding/gallery-8.jpg',
      alt: 'Pre-wedding Ika dan Candra 8',
      caption: 'Terima kasih telah menjadi bagian dari cerita kami.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-9',
      src: '/images/wedding/gallery-9.jpg',
      alt: 'Pre-wedding Ika dan Candra 9',
      caption: 'Momen tenang penuh syukur menjelang hari bahagia.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-10',
      src: '/images/wedding/gallery-10.jpg',
      alt: 'Pre-wedding Ika dan Candra 10',
      caption: 'Bersama merajut doa dan harapan baru.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-11',
      src: '/images/wedding/gallery-11.jpg',
      alt: 'Pre-wedding Ika dan Candra 11',
      caption: 'Tawa kecil yang selalu menghangatkan hati.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-12',
      src: '/images/wedding/gallery-12.jpg',
      alt: 'Pre-wedding Ika dan Candra 12',
      caption: 'Siap melangkah bersama menuju masa depan.',
      aspectRatio: 'portrait',
    },
  ],

  // 10) Wedding Wishes
  wishesConfig: {
    pageSize: 6,
    maxNameLength: 100,
    maxMessageLength: 500,
    minMessageLength: 3,
    cooldownSeconds: 30,
    moderationNotice: 'Ucapan Anda akan langsung tampil di daftar ucapan.',
  },

  // 11) Wedding Gift
  weddingGift: {
    heading: 'Wedding Gift',
    caption:
      'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih, Anda dapat mengirimkannya melalui rekening atau alamat berikut:',
    bankAccounts: [
      // Mempelai Wanita
      {
        id: 'bank-bride-bpd',
        bankName: 'BPD',
        accountNumber: '3160083858',
        accountHolder: 'Ika Berliana F',
        ownerLabel: 'Mempelai Wanita',
      },
      {
        id: 'bank-bride-bsi',
        bankName: 'BSI',
        accountNumber: '7354330134',
        accountHolder: 'Ika Berliana',
        ownerLabel: 'Mempelai Wanita',
      },
      {
        id: 'bank-bride-seabank',
        bankName: 'Seabank',
        accountNumber: '901588457749',
        accountHolder: 'Ika Berliana F',
        ownerLabel: 'Mempelai Wanita',
      },
      {
        id: 'bank-bride-jago',
        bankName: 'Jago',
        accountNumber: '102432325506',
        accountHolder: 'Ika Berliana F',
        ownerLabel: 'Mempelai Wanita',
      },
      {
        id: 'bank-bride-krom',
        bankName: 'Krom',
        accountNumber: '770083036864',
        accountHolder: 'Ika Berliana F',
        ownerLabel: 'Mempelai Wanita',
      },
      // Mempelai Pria
      {
        id: 'bank-groom-mandiri',
        bankName: 'Bank Mandiri',
        accountNumber: '1380019019467',
        accountHolder: 'RISKHA CANDRA HERJUN',
        ownerLabel: 'Mempelai Pria',
      },
    ],
    shippingAddress: {
      recipientName: 'Ika Berliana Fauziah, S. Pd',
      phone: '0812-0000-0000',
      address: 'Dk. Klapagada RT 002 RW 001, Sruweng, Kecamatan Sruweng, Kabupaten Kebumen',
      note: 'Mohon konfirmasi melalui WhatsApp apabila mengirimkan kado fisik.',
    },
  },

  // 12) Closing
  closing: {
    happyFamilyLabel: 'Kami yang Berbahagia',
    coupleDisplayName: 'Ika & Candra',
    thankYouCaption:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kami. Atas kehadiran dan doa restunya, kami ucapkan terima kasih.',
    photo: '/images/wedding/cover-penutup.jpg',
    photoAlt: 'Foto penutup Ika dan Candra',
    contactName: 'Keluarga Ika & Candra',
    contactPhone: '+62 812-0000-0000',
    contactWhatsappUrl: 'https://wa.me/6281200000000',
    creditText: 'Designed with love by : @by.amruu',
    musicCreditText: 'Music: Dinda by Riskha Candra Herjunawa',
    backgroundMusicUrl: '/audio/cover-song-dinda-by-herjunawa.mp3',
    backgroundMusicTitle: 'Dinda by Riskha Candra Herjunawa',
  },
}
