<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import '@/styles/theme.css'
import { weddingData } from '@/data/wedding'
import { useGuestName } from '@/composables/useGuestName'
import { useCountdown } from '@/composables/useCountdown'
import { useAudio } from '@/composables/useAudio'
import { useWishes } from '@/composables/useWishes'
import { useCalendar } from '@/composables/useCalendar'

import ScrollProgressBar from '@/components/ui/ScrollProgressBar.vue'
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
const coverMounted = ref(true)
let revealObserver: IntersectionObserver | null = null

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

const setupRevealObserver = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
  if (targets.length === 0) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'))
    return
  }

  revealObserver?.disconnect()
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  )

  targets.forEach((el) => revealObserver?.observe(el))
}

watch(isOpened, async (opened) => {
  syncScrollLock(!opened)
  if (opened) {
    await nextTick()
    setupRevealObserver()
  }
})

const handleOpenStart = async () => {
  isOpened.value = true
  await audio.play()
}

const handleOpenComplete = () => {
  coverMounted.value = false
}

onMounted(() => {
  syncScrollLock(!isOpened.value)
  void wishes.fetchApprovedWishes(1)
})

onUnmounted(() => {
  syncScrollLock(false)
  revealObserver?.disconnect()
})
</script>

<template>
  <div class="jawa-invitation jawa-batik-kawung-light min-h-screen relative">
    <!-- Scroll Progress Bar Tipis Champagne-Gold -->
    <ScrollProgressBar :active="isOpened" />

    <!-- 1) Cover Lock dengan Slowmotion-Parallax & Curtain/Gunungan Split -->
    <CoverSection
      v-if="coverMounted"
      :cover="weddingData.cover"
      :guest-name="guestName"
      @open-start="handleOpenStart"
      @open-complete="handleOpenComplete"
    />

    <!-- Layer Animasi Parallax Adat Jawa (Wayang & Gunungan Bergantian) -->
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
