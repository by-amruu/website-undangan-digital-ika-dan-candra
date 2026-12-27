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
    eventDateDisplay: 'Minggu, 12 Desember 2027',
    defaultGuestFallback: 'Bapak/Ibu/Saudara/i',
    subtitle: 'The Wedding of',
    openButtonLabel: 'Buka Undangan',
    coverImage: 'https://placehold.co/1080x1920/f5f0eb/5c4d42?text=Cover+Ika+%26+Candra',
  },

  // 2) Hero & Countdown
  hero: {
    targetIsoDatetime: '2027-12-12T08:00:00+07:00',
    eventDurationHours: 6,
    heroImage: 'https://placehold.co/1200x1600/ede6de/5c4d42?text=Hero+Prewedding+Ika+%26+Candra',
    tagline: 'Save Our Special Day',
  },

  // 3) Foto Pre-Wedding + caption We Found Love + QS Ar-Rum: 21
  preweddingQuote: {
    image: 'https://placehold.co/1200x900/e9e1d8/5c4d42?text=We+Found+Love',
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
    fullName: 'Ika Putri Rahayu',
    title: 'S.Pd.',
    childOrder: 'Putri pertama dari',
    fatherName: 'Bapak H. Ahmad Santoso',
    motherName: 'Ibu Hj. Siti Aminah',
    instagramHandle: '@ika.placeholder',
    instagramUrl: 'https://instagram.com/ika.placeholder',
    photo: 'https://placehold.co/800x1000/f3ece4/5c4d42?text=Mempelai+Wanita+Ika',
    photoAlt: 'Foto Mempelai Wanita Ika Putri Rahayu',
  },

  // 6) Profil Mempelai Pria
  groom: {
    roleLabel: 'Mempelai Pria',
    nickname: 'Candra',
    fullName: 'Candra Wijaya Pratama',
    title: 'S.Kom.',
    childOrder: 'Putra kedua dari',
    fatherName: 'Bapak Hendra Wijaya',
    motherName: 'Ibu Rina Kusuma',
    instagramHandle: '@candra.placeholder',
    instagramUrl: 'https://instagram.com/candra.placeholder',
    photo: 'https://placehold.co/800x1000/ece5dc/5c4d42?text=Mempelai+Pria+Candra',
    photoAlt: 'Foto Mempelai Pria Candra Wijaya Pratama',
  },

  // 7) Save the Date: Akad Nikah, Resepsi, Ngunduh Mantu
  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      dayAndDate: 'Minggu, 12 Desember 2027',
      timeDisplay: '08.00 – 10.00 WIB',
      venueName: 'Masjid Agung Al-Ikhlas (Placeholder)',
      address: 'Jl. Melati Indah No. 12, Kecamatan Sukmajaya, Kota Depok, Jawa Barat',
      mapsEmbedUrl:
        'https://www.google.com/maps?q=-6.4024844,106.7942405&z=15&output=embed',
      mapsDirectionUrl:
        'https://www.google.com/maps/dir/?api=1&destination=-6.4024844,106.7942405',
      calendar: {
        title: 'Akad Nikah Ika & Candra',
        description:
          'Akad Nikah Ika Putri Rahayu & Candra Wijaya Pratama. Mohon doa restu Bapak/Ibu/Saudara/i.',
        location: 'Masjid Agung Al-Ikhlas, Jl. Melati Indah No. 12, Depok',
        startIso: '2027-12-12T08:00:00+07:00',
        endIso: '2027-12-12T10:00:00+07:00',
      },
    },
    {
      id: 'resepsi',
      title: 'Resepsi Pernikahan',
      dayAndDate: 'Minggu, 12 Desember 2027',
      timeDisplay: '11.00 – 14.00 WIB',
      venueName: 'Gedung Serbaguna Harmoni (Placeholder)',
      address: 'Jl. Mawar Raya No. 45, Kecamatan Beji, Kota Depok, Jawa Barat',
      mapsEmbedUrl:
        'https://www.google.com/maps?q=-6.3738282,106.824584&z=15&output=embed',
      mapsDirectionUrl:
        'https://www.google.com/maps/dir/?api=1&destination=-6.3738282,106.824584',
      calendar: {
        title: 'Resepsi Pernikahan Ika & Candra',
        description:
          'Resepsi Pernikahan Ika Putri Rahayu & Candra Wijaya Pratama. Kehadiran Anda merupakan kebahagiaan bagi kami.',
        location: 'Gedung Serbaguna Harmoni, Jl. Mawar Raya No. 45, Depok',
        startIso: '2027-12-12T11:00:00+07:00',
        endIso: '2027-12-12T14:00:00+07:00',
      },
    },
    {
      id: 'ngunduh_mantu',
      title: 'Ngunduh Mantu',
      dayAndDate: 'Sabtu, 18 Desember 2027',
      timeDisplay: '10.00 – 14.00 WIB',
      venueName: 'Kediaman Keluarga Mempelai Pria (Placeholder)',
      address: 'Jl. Kenanga Asri Blok C No. 8, Kecamatan Cibinong, Kabupaten Bogor, Jawa Barat',
      mapsEmbedUrl:
        'https://www.google.com/maps?q=-6.481667,106.854167&z=15&output=embed',
      mapsDirectionUrl:
        'https://www.google.com/maps/dir/?api=1&destination=-6.481667,106.854167',
      calendar: {
        title: 'Ngunduh Mantu Ika & Candra',
        description:
          'Acara Ngunduh Mantu keluarga Candra Wijaya Pratama & Ika Putri Rahayu.',
        location: 'Jl. Kenanga Asri Blok C No. 8, Cibinong, Bogor',
        startIso: '2027-12-18T10:00:00+07:00',
        endIso: '2027-12-18T14:00:00+07:00',
      },
    },
  ],

  // 8) Love Story (awal bertemu, lamaran, menikah + foto bareng)
  loveStory: [
    {
      id: 'awal-bertemu',
      phase: 'Awal Bertemu',
      dateLabel: 'Maret 2023',
      title: 'Pertemuan Pertama yang Tak Terduga',
      story:
        'Pertemuan sederhana di sebuah kegiatan komunitas membawa kami pada percakapan panjang yang hangat. Dari sanalah kami mulai saling mengenal dan menemukan banyak kesamaan.',
      photo: 'https://placehold.co/900x600/f1eae2/5c4d42?text=Story+1+Awal+Bertemu',
      photoAlt: 'Momen awal bertemu Ika dan Candra',
    },
    {
      id: 'lamaran',
      phase: 'Lamaran',
      dateLabel: 'Juni 2027',
      title: 'Mengikat Janji di Hadapan Keluarga',
      story:
        'Dengan niat tulus dan restu kedua orang tua, kami melangkah lebih dekat melalui prosesi lamaran sederhana yang penuh kehangatan dan doa.',
      photo: 'https://placehold.co/900x600/ebe3da/5c4d42?text=Story+2+Lamaran',
      photoAlt: 'Momen lamaran Ika dan Candra',
    },
    {
      id: 'menikah',
      phase: 'Menikah',
      dateLabel: 'Desember 2027',
      title: 'Memulai Babak Baru Bersama',
      story:
        'InsyaAllah kami akan menyatukan langkah dalam ikatan suci pernikahan. Doa restu dari Bapak/Ibu/Saudara/i adalah hadiah terindah bagi perjalanan kami.',
      photo: 'https://placehold.co/900x600/e6ddd2/5c4d42?text=Story+3+Menikah',
      photoAlt: 'Foto bersama Ika dan Candra menuju hari pernikahan',
    },
  ],

  // 9) Gallery (photobooth pre-wedding + captions, siap lazy-load)
  gallery: [
    {
      id: 'gal-1',
      src: 'https://placehold.co/800x1000/f4ede5/5c4d42?text=Photobooth+1',
      alt: 'Photobooth pre-wedding 1 Ika dan Candra',
      caption: 'Senyum hangat di sesi photobooth pertama kami.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-2',
      src: 'https://placehold.co/800x1000/ede5dc/5c4d42?text=Photobooth+2',
      alt: 'Photobooth pre-wedding 2 Ika dan Candra',
      caption: 'Tertawa lepas menikmati momen berdua.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-3',
      src: 'https://placehold.co/1000x800/e8dfd5/5c4d42?text=Photobooth+3',
      alt: 'Photobooth pre-wedding 3 Ika dan Candra',
      caption: 'Langkah kecil menuju hari yang dinanti.',
      aspectRatio: 'landscape',
    },
    {
      id: 'gal-4',
      src: 'https://placehold.co/800x800/f0e8df/5c4d42?text=Photobooth+4',
      alt: 'Photobooth pre-wedding 4 Ika dan Candra',
      caption: 'Sederhana namun penuh makna.',
      aspectRatio: 'square',
    },
    {
      id: 'gal-5',
      src: 'https://placehold.co/800x1000/e5dcd1/5c4d42?text=Photobooth+5',
      alt: 'Photobooth pre-wedding 5 Ika dan Candra',
      caption: 'Saling menggenggam tangan untuk selamanya.',
      aspectRatio: 'portrait',
    },
    {
      id: 'gal-6',
      src: 'https://placehold.co/1000x800/efe7de/5c4d42?text=Photobooth+6',
      alt: 'Photobooth pre-wedding 6 Ika dan Candra',
      caption: 'Terima kasih telah menjadi bagian dari cerita kami.',
      aspectRatio: 'landscape',
    },
  ],

  // 10) Wedding Wishes
  wishesConfig: {
    pageSize: 6,
    maxNameLength: 100,
    maxMessageLength: 500,
    minMessageLength: 3,
    cooldownSeconds: 30,
    moderationNotice:
      'Ucapan Anda akan tampil setelah melalui proses moderasi singkat oleh mempelai.',
  },

  // 11) Wedding Gift
  weddingGift: {
    heading: 'Wedding Gift',
    caption:
      'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih, Anda dapat mengirimkannya melalui rekening atau alamat berikut:',
    bankAccounts: [
      {
        id: 'bank-bride',
        bankName: 'Bank BCA',
        accountNumber: '1234567890',
        accountHolder: 'Ika Putri Rahayu',
      },
      {
        id: 'bank-groom',
        bankName: 'Bank Mandiri',
        accountNumber: '0987654321098',
        accountHolder: 'Candra Wijaya Pratama',
      },
    ],
    shippingAddress: {
      recipientName: 'Ika Putri Rahayu / Candra Wijaya Pratama',
      phone: '0812-0000-0000',
      address: 'Jl. Melati Indah No. 12, Kecamatan Sukmajaya, Kota Depok, Jawa Barat 16412',
      note: 'Mohon konfirmasi melalui WhatsApp apabila mengirimkan kado fisik.',
    },
  },

  // 12) Closing
  closing: {
    happyFamilyLabel: 'Kami yang Berbahagia',
    coupleDisplayName: 'Ika & Candra',
    thankYouCaption:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kami. Atas kehadiran dan doa restunya, kami ucapkan terima kasih.',
    photo: 'https://placehold.co/1200x800/ece4db/5c4d42?text=Closing+Ika+%26+Candra',
    photoAlt: 'Foto penutup Ika dan Candra',
    contactName: 'Keluarga Ika & Candra',
    contactPhone: '+62 812-0000-0000',
    contactWhatsappUrl: 'https://wa.me/6281200000000',
    creditText: 'Designed with love by : @by.amruu',
    backgroundMusicUrl: '/audio/wedding-bgm-placeholder.mp3',
    backgroundMusicTitle: 'Lagu Latar Pernikahan (Placeholder)',
  },
}
