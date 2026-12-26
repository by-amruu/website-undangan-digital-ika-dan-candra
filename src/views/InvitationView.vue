<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import '@/styles/theme.css'
import { weddingData } from '@/data/wedding'
import { useGuestName } from '@/composables/useGuestName'
import { useCountdown } from '@/composables/useCountdown'
import { useAudio } from '@/composables/useAudio'
import { useWishes } from '@/composables/useWishes'
import { useCalendar } from '@/composables/useCalendar'

import WayangParallaxLayer from '@/components/ui/WayangParallaxLayer.vue'
import FloatingAudioControl from '@/components/ui/FloatingAudioControl.vue'

import CoverSection from '@/components/sections/CoverSection.vue'
import HeroCountdownSection from '@/components/sections/HeroCountdownSection.vue'
import PreweddingQuoteSection from '@/components/sections/PreweddingQuoteSection.vue'
import OpeningGreetingSection from '@/components/sections/OpeningGreetingSection.vue'
import BrideProfileSection from '@/components/sections/BrideProfileSection.vue'
import GroomProfileSection from '@/components/sections/GroomProfileSection.vue'
import SaveTheDateSection from '@/components/sections/SaveTheDateSection.vue'
import LoveStorySection from '@/components/sections/LoveStorySection.vue'
import GallerySection from '@/components/sections/GallerySection.vue'
import WeddingWishesSection from '@/components/sections/WeddingWishesSection.vue'
import WeddingGiftSection from '@/components/sections/WeddingGiftSection.vue'
import ClosingSection from '@/components/sections/ClosingSection.vue'

const isOpened = ref(false)

const { guestName, hasCustomGuest } = useGuestName()
const countdown = useCountdown({
  targetIso: weddingData.hero.targetIsoDatetime,
  durationHours: weddingData.hero.eventDurationHours,
})
const audio = useAudio()
const wishes = useWishes()
const calendar = useCalendar()

const syncScrollLock = (locked: boolean) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = locked ? 'hidden' : ''
}

watch(isOpened, (opened) => {
  syncScrollLock(!opened)
})

const handleOpenInvitation = async () => {
  isOpened.value = true
  await audio.play()
}

onMounted(() => {
  syncScrollLock(!isOpened.value)
  void wishes.fetchApprovedWishes(1)
})

onUnmounted(() => {
  syncScrollLock(false)
})
</script>

<template>
  <div class="jawa-invitation jawa-batik-bg min-h-screen relative">
    <!-- 1) Cover Lock (Layar penuh sampai tombol Buka Undangan diklik) -->
    <Transition name="cover-slide">
      <CoverSection
        v-if="!isOpened"
        :cover="weddingData.cover"
        :guest-name="guestName"
        @open="handleOpenInvitation"
      />
    </Transition>

    <!-- Layer Animasi Parallax Adat Jawa (Wayang & Gunungan) -->
    <WayangParallaxLayer :active="isOpened" />

    <!-- Konten Utama 11 Bagian Setelah Cover -->
    <main :aria-hidden="!isOpened">
      <!-- 2) Hero & Countdown -->
      <HeroCountdownSection
        :cover="weddingData.cover"
        :hero="weddingData.hero"
        :days="countdown.days.value"
        :hours="countdown.hours.value"
        :minutes="countdown.minutes.value"
        :seconds="countdown.seconds.value"
        :status-label="countdown.statusLabel.value"
      />

      <!-- 3) Foto Pre-Wedding + We Found Love + QS Ar-Rum: 21 -->
      <PreweddingQuoteSection :quote="weddingData.preweddingQuote" />

      <!-- 4) We Are Getting Married + Bismillahirrahmanirrahim -->
      <OpeningGreetingSection :greeting="weddingData.openingGreeting" />

      <!-- 5) Profil Mempelai Wanita -->
      <BrideProfileSection :bride="weddingData.bride" />

      <!-- 6) Profil Mempelai Pria -->
      <GroomProfileSection :groom="weddingData.groom" />

      <!-- 7) Save the Date (Akad, Resepsi, Ngunduh Mantu + Maps Embed + Kalender) -->
      <SaveTheDateSection
        :events="weddingData.events"
        :build-google-calendar-url="calendar.buildGoogleCalendarUrl"
        @download-ics="calendar.downloadEventIcs"
      />

      <!-- 8) Love Story -->
      <LoveStorySection :stories="weddingData.loveStory" />

      <!-- 9) Gallery Photobooth Pre-Wedding -->
      <GallerySection :photos="weddingData.gallery" />

      <!-- 10) Wedding Wishes -->
      <WeddingWishesSection
        :config="weddingData.wishesConfig"
        :wishes="wishes.wishes.value"
        :total-count="wishes.totalCount.value"
        :current-page="wishes.currentPage.value"
        :total-pages="wishes.totalPages.value"
        :loading="wishes.loading.value"
        :submitting="wishes.submitting.value"
        :error="wishes.error.value"
        :default-guest-name="hasCustomGuest ? guestName : ''"
        :on-submit-wish="wishes.submitWish"
        @change-page="wishes.fetchApprovedWishes"
      />

      <!-- 11) Wedding Gift -->
      <WeddingGiftSection :gift="weddingData.weddingGift" />

      <!-- 12) Closing -->
      <ClosingSection :closing="weddingData.closing" />
    </main>

    <!-- Kontrol Audio Melayang -->
    <FloatingAudioControl
      v-if="isOpened"
      :is-playing="audio.isPlaying.value"
      :is-muted="audio.isMuted.value"
      :has-error="audio.hasError.value"
      :music-title="weddingData.closing.backgroundMusicTitle"
      @toggle-play="audio.togglePlay"
      @toggle-mute="audio.toggleMute"
    />
  </div>
</template>
