<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { weddingData } from '@/data/wedding'
import { useGuestName } from '@/composables/useGuestName'
import { useCountdown } from '@/composables/useCountdown'
import { useAudio } from '@/composables/useAudio'
import { useWishes } from '@/composables/useWishes'
import { useCalendar } from '@/composables/useCalendar'

const isOpened = ref(false)

const { guestName } = useGuestName()
const countdown = useCountdown({
  targetIso: weddingData.hero.targetIsoDatetime,
  durationHours: weddingData.hero.eventDurationHours,
})
const audio = useAudio()
const wishes = useWishes()
const calendar = useCalendar()

const handleOpenInvitation = async () => {
  isOpened.value = true
  await audio.play()
}

onMounted(() => {
  void wishes.fetchApprovedWishes(1)
})
</script>

<template>
  <!-- Kerangka minimal 12 bagian undangan — siap diisi desain & komponen UI di Tahap 2 -->
  <main class="min-h-screen p-6 space-y-8 max-w-2xl mx-auto">
    <!-- 1) Cover -->
    <section id="cover" class="border p-4 space-y-2">
      <p class="text-sm uppercase">{{ weddingData.cover.subtitle }}</p>
      <h1 class="text-2xl font-semibold">
        {{ weddingData.cover.brideNickname }} &amp; {{ weddingData.cover.groomNickname }}
      </h1>
      <p>{{ weddingData.cover.eventDateDisplay }}</p>
      <p>Kepada Yth: <strong>{{ guestName }}</strong></p>
      <button
        type="button"
        class="border px-4 py-2 text-sm cursor-pointer"
        @click="handleOpenInvitation"
      >
        {{ weddingData.cover.openButtonLabel }}
      </button>
      <p v-if="isOpened" class="text-xs">
        Undangan dibuka. Audio: {{ audio.isPlaying.value ? 'Memutar' : 'Dijeda/Tidak tersedia' }}
      </p>
    </section>

    <!-- 2) Hero & Countdown -->
    <section id="hero" class="border p-4 space-y-2">
      <h2 class="font-semibold">{{ weddingData.hero.tagline }}</h2>
      <p class="text-sm">{{ countdown.statusLabel.value }}</p>
      <p class="text-sm">
        {{ countdown.days.value }} Hari : {{ countdown.hours.value }} Jam :
        {{ countdown.minutes.value }} Menit : {{ countdown.seconds.value }} Detik
      </p>
    </section>

    <!-- 3) Foto Pre-Wedding & QS Ar-Rum: 21 -->
    <section id="quote" class="border p-4 space-y-2">
      <h2 class="font-semibold">{{ weddingData.preweddingQuote.captionTitle }}</h2>
      <blockquote class="text-sm">{{ weddingData.preweddingQuote.verseTranslation }}</blockquote>
      <p class="text-xs font-medium">{{ weddingData.preweddingQuote.verseRef }}</p>
    </section>

    <!-- 4) We Are Getting Married -->
    <section id="greeting" class="border p-4 space-y-2">
      <h2 class="font-semibold">{{ weddingData.openingGreeting.heading }}</h2>
      <p dir="rtl" class="text-lg">{{ weddingData.openingGreeting.bismillahArabic }}</p>
      <p class="text-sm">{{ weddingData.openingGreeting.greetingText }}</p>
    </section>

    <!-- 5) Profil Mempelai Wanita -->
    <section id="bride" class="border p-4 space-y-1">
      <p class="text-xs uppercase">{{ weddingData.bride.roleLabel }}</p>
      <h2 class="font-semibold">
        {{ weddingData.bride.fullName }}<span v-if="weddingData.bride.title">, {{ weddingData.bride.title }}</span>
      </h2>
      <p class="text-sm">
        {{ weddingData.bride.childOrder }} {{ weddingData.bride.fatherName }} &amp;
        {{ weddingData.bride.motherName }}
      </p>
      <p class="text-xs">{{ weddingData.bride.instagramHandle }}</p>
    </section>

    <!-- 6) Profil Mempelai Pria -->
    <section id="groom" class="border p-4 space-y-1">
      <p class="text-xs uppercase">{{ weddingData.groom.roleLabel }}</p>
      <h2 class="font-semibold">
        {{ weddingData.groom.fullName }}<span v-if="weddingData.groom.title">, {{ weddingData.groom.title }}</span>
      </h2>
      <p class="text-sm">
        {{ weddingData.groom.childOrder }} {{ weddingData.groom.fatherName }} &amp;
        {{ weddingData.groom.motherName }}
      </p>
      <p class="text-xs">{{ weddingData.groom.instagramHandle }}</p>
    </section>

    <!-- 7) Save the Date -->
    <section id="events" class="border p-4 space-y-3">
      <h2 class="font-semibold">Save the Date</h2>
      <div v-for="event in weddingData.events" :key="event.id" class="border p-3 space-y-1">
        <h3 class="font-medium">{{ event.title }}</h3>
        <p class="text-sm">{{ event.dayAndDate }} · {{ event.timeDisplay }}</p>
        <p class="text-sm">{{ event.venueName }} — {{ event.address }}</p>
        <div class="flex flex-wrap gap-3 text-xs pt-1">
          <a :href="event.mapsDirectionUrl" target="_blank" rel="noopener noreferrer" class="underline">
            Petunjuk Arah Maps
          </a>
          <a
            :href="calendar.buildGoogleCalendarUrl(event.calendar)"
            target="_blank"
            rel="noopener noreferrer"
            class="underline"
          >
            Simpan ke Google Calendar
          </a>
          <button
            type="button"
            class="underline cursor-pointer"
            @click="calendar.downloadEventIcs(event)"
          >
            Unduh .ics
          </button>
        </div>
      </div>
    </section>

    <!-- 8) Love Story -->
    <section id="love-story" class="border p-4 space-y-2">
      <h2 class="font-semibold">Love Story</h2>
      <article v-for="story in weddingData.loveStory" :key="story.id" class="border p-3 space-y-1">
        <p class="text-xs">{{ story.phase }} · {{ story.dateLabel }}</p>
        <h3 class="font-medium">{{ story.title }}</h3>
        <p class="text-sm">{{ story.story }}</p>
      </article>
    </section>

    <!-- 9) Gallery -->
    <section id="gallery" class="border p-4 space-y-2">
      <h2 class="font-semibold">Gallery ({{ weddingData.gallery.length }} foto)</h2>
      <p class="text-xs">Daftar foto pre-wedding siap ditampilkan dengan lazy-load.</p>
    </section>

    <!-- 10) Wedding Wishes -->
    <section id="wishes" class="border p-4 space-y-2">
      <h2 class="font-semibold">Wedding Wishes ({{ wishes.totalCount.value }})</h2>
      <p class="text-xs">{{ weddingData.wishesConfig.moderationNotice }}</p>
      <ul class="space-y-2">
        <li v-for="item in wishes.wishes.value" :key="item.id" class="border p-2 text-sm">
          <strong>{{ item.name }}</strong> ({{ item.attendance === 'hadir' ? 'Hadir' : 'Tidak Hadir' }})
          <p>{{ item.message }}</p>
        </li>
      </ul>
    </section>

    <!-- 11) Wedding Gift -->
    <section id="gift" class="border p-4 space-y-2">
      <h2 class="font-semibold">{{ weddingData.weddingGift.heading }}</h2>
      <p class="text-sm">{{ weddingData.weddingGift.caption }}</p>
      <ul class="text-sm space-y-1">
        <li v-for="bank in weddingData.weddingGift.bankAccounts" :key="bank.id">
          {{ bank.bankName }} — {{ bank.accountNumber }} (a.n. {{ bank.accountHolder }})
        </li>
      </ul>
      <p class="text-xs">Alamat Kado: {{ weddingData.weddingGift.shippingAddress.address }}</p>
    </section>

    <!-- 12) Closing -->
    <section id="closing" class="border p-4 space-y-2">
      <p class="text-xs uppercase">{{ weddingData.closing.happyFamilyLabel }}</p>
      <h2 class="font-semibold">{{ weddingData.closing.coupleDisplayName }}</h2>
      <p class="text-sm">{{ weddingData.closing.thankYouCaption }}</p>
      <p class="text-xs">{{ weddingData.closing.creditText }}</p>
    </section>
  </main>
</template>
