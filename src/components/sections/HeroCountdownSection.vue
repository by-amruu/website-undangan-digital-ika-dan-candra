<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { CoverData, HeroData } from '@/data/wedding'
import BatikDividerSvg from '@/assets/ornaments/BatikDividerSvg.vue'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'
import WayangSiluetSvg from '@/assets/ornaments/WayangSiluetSvg.vue'
import JawaFloralClusterSvg from '@/assets/ornaments/JawaFloralClusterSvg.vue'
import GoldButterflySvg from '@/assets/ornaments/GoldButterflySvg.vue'

const props = defineProps<{
  cover: CoverData
  hero: HeroData
  days: number
  hours: number
  minutes: number
  seconds: number
  statusLabel: string
  heroReady: boolean
}>()

const heroRef = ref<HTMLElement | null>(null)
const exitProgress = ref(0)
const reducedMotion = ref(false)
let rafId: number | null = null

const updateScroll = () => {
  if (!heroRef.value) {
    rafId = null
    return
  }
  const rect = heroRef.value.getBoundingClientRect()
  const height = Math.max(1, rect.height)
  // 0 saat di puncak Hero, menuju 1 saat Hero discroll keluar ke atas
  const raw = -rect.top / (height * 0.78)
  exitProgress.value = Math.min(1.25, Math.max(0, raw))
  rafId = null
}

const onScroll = () => {
  if (reducedMotion.value || rafId !== null) return
  rafId = window.requestAnimationFrame(updateScroll)
}

onMounted(() => {
  if (typeof window === 'undefined') return
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reducedMotion.value) {
    updateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
  }
})

onUnmounted(() => {
  if (typeof window === 'undefined') return
  window.removeEventListener('scroll', onScroll)
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
  }
})

// Parallax menggeser menghilang ke kiri (negatif) dan kanan (positif) saat scroll turun
const leftExitStyle = computed(() => {
  if (reducedMotion.value || exitProgress.value <= 0) return {}
  const x = -(exitProgress.value * 145)
  const y = -(exitProgress.value * 24)
  const opacity = Math.max(0, 1 - exitProgress.value * 1.15)
  return {
    transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`,
    opacity: opacity.toFixed(2),
  }
})

const leftBackExitStyle = computed(() => {
  if (reducedMotion.value || exitProgress.value <= 0) return {}
  const x = -(exitProgress.value * 95)
  const y = -(exitProgress.value * 16)
  const opacity = Math.max(0, 1 - exitProgress.value * 1.05)
  return {
    transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`,
    opacity: opacity.toFixed(2),
  }
})

const rightExitStyle = computed(() => {
  if (reducedMotion.value || exitProgress.value <= 0) return {}
  const x = exitProgress.value * 145
  const y = -(exitProgress.value * 24)
  const opacity = Math.max(0, 1 - exitProgress.value * 1.15)
  return {
    transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`,
    opacity: opacity.toFixed(2),
  }
})

const rightBackExitStyle = computed(() => {
  if (reducedMotion.value || exitProgress.value <= 0) return {}
  const x = exitProgress.value * 95
  const y = -(exitProgress.value * 16)
  const opacity = Math.max(0, 1 - exitProgress.value * 1.05)
  return {
    transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`,
    opacity: opacity.toFixed(2),
  }
})
</script>

<template>
  <section
    id="hero"
    ref="heroRef"
    class="jawa-batik-dark relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-16 sm:py-20"
  >
    <!-- Glow Champagne-Burgundy di Tengah Panggung -->
    <div
      class="jawa-animate-kelir pointer-events-none absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#EBD1A4]/24 via-[#8E1B2B]/20 to-transparent blur-2xl"
    />

    <!-- Aksen Kupu-kupu Emas Melintas Lembut -->
    <div
      v-if="props.heroReady"
      class="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="jawa-animate-butterfly absolute top-[20%] left-0"
        style="--bf-duration: 18s; --bf-delay: 0.6s"
      >
        <GoldButterflySvg class-name="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_0_8px_rgba(235,209,164,0.8)]" />
      </div>
      <div
        class="jawa-animate-butterfly absolute top-[62%] left-0"
        style="--bf-duration: 22s; --bf-delay: 6.5s"
      >
        <GoldButterflySvg class-name="w-6 h-6 sm:w-7 sm:h-7 opacity-85 drop-shadow-[0_0_8px_rgba(235,209,164,0.7)]" />
      </div>
    </div>

    <!-- =======================================================
         TUMPUKAN KIRI (Wayang + Bunga Pink Salem & Ranting Emas)
         Muncul slow-motion -> Menggeser menghilang ke KIRI saat scroll
         ======================================================= -->
    <div
      class="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 will-change-transform"
      :style="leftBackExitStyle"
      aria-hidden="true"
    >
      <!-- Wayang Jawa Kiri -->
      <div
        class="absolute -left-6 bottom-10 transition-all duration-[1300ms] delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-2 lg:left-10"
        :class="props.heroReady ? 'translate-x-0 opacity-90' : '-translate-x-28 opacity-0'"
      >
        <WayangSiluetSvg
          side="left"
          class-name="jawa-animate-wayang-left w-32 h-52 sm:w-44 sm:h-72 lg:w-56 lg:h-88 text-[#D4B078] drop-shadow-[0_0_16px_rgba(235,209,164,0.3)]"
        />
      </div>

      <!-- Ranting & Bunga Kiri Atas -->
      <div
        class="absolute -top-6 -left-8 rotate-90 transition-all duration-[1250ms] delay-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-0"
        :class="props.heroReady ? 'translate-y-0 opacity-90' : '-translate-y-20 opacity-0'"
      >
        <JawaFloralClusterSvg side="left" class-name="jawa-animate-floral w-36 h-36 sm:w-48 sm:h-48" />
      </div>
    </div>

    <div
      class="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 will-change-transform"
      :style="leftExitStyle"
      aria-hidden="true"
    >
      <!-- Tumpukan Bunga Kiri Bawah -->
      <div
        class="absolute -bottom-8 -left-8 transition-all duration-[1200ms] delay-350 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-0"
        :class="props.heroReady ? 'translate-x-0 translate-y-0 opacity-100' : '-translate-x-24 translate-y-16 opacity-0'"
      >
        <JawaFloralClusterSvg side="left" class-name="jawa-animate-floral w-48 h-48 sm:w-64 sm:h-64 drop-shadow-xl" />
      </div>
    </div>

    <!-- =======================================================
         TUMPUKAN KANAN (Wayang + Bunga Pink Salem & Ranting Emas)
         Muncul slow-motion -> Menggeser menghilang ke KANAN saat scroll
         ======================================================= -->
    <div
      class="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 will-change-transform"
      :style="rightBackExitStyle"
      aria-hidden="true"
    >
      <!-- Wayang Jawa Kanan -->
      <div
        class="absolute -right-6 bottom-10 transition-all duration-[1300ms] delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-2 lg:right-10"
        :class="props.heroReady ? 'translate-x-0 opacity-90' : 'translate-x-28 opacity-0'"
      >
        <WayangSiluetSvg
          side="right"
          class-name="jawa-animate-wayang-right w-32 h-52 sm:w-44 sm:h-72 lg:w-56 lg:h-88 text-[#D4B078] drop-shadow-[0_0_16px_rgba(235,209,164,0.3)]"
        />
      </div>

      <!-- Ranting & Bunga Kanan Atas -->
      <div
        class="absolute -top-6 -right-8 -rotate-90 transition-all duration-[1250ms] delay-600 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-0"
        :class="props.heroReady ? 'translate-y-0 opacity-90' : '-translate-y-20 opacity-0'"
      >
        <JawaFloralClusterSvg side="right" class-name="jawa-animate-floral w-36 h-36 sm:w-48 sm:h-48" />
      </div>
    </div>

    <div
      class="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 will-change-transform"
      :style="rightExitStyle"
      aria-hidden="true"
    >
      <!-- Tumpukan Bunga Kanan Bawah -->
      <div
        class="absolute -bottom-8 -right-8 transition-all duration-[1200ms] delay-450 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-0"
        :class="props.heroReady ? 'translate-x-0 translate-y-0 opacity-100' : 'translate-x-24 translate-y-16 opacity-0'"
      >
        <JawaFloralClusterSvg side="right" class-name="jawa-animate-floral w-48 h-48 sm:w-64 sm:h-64 drop-shadow-xl" />
      </div>
    </div>

    <!-- =======================================================
         MEDALION OVAL BERGARIS EMAS CHAMPAGNE DI TENGAH
         Mekar halus dari tengah setelah portal Gunungan terbuka
         ======================================================= -->
    <div
      class="relative z-30 mx-auto w-full max-w-md transition-all duration-[1200ms] delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:max-w-lg"
      :class="props.heroReady ? 'scale-100 opacity-100' : 'scale-85 opacity-0'"
    >
      <div
        class="relative flex flex-col items-center rounded-[12rem] border-2 border-[#D4B078]/75 bg-gradient-to-b from-[#420C1B]/95 via-[#5C1528]/92 to-[#290710]/96 px-6 py-10 text-center shadow-[0_24px_60px_-14px_rgba(15,2,6,0.8)] backdrop-blur-xs sm:px-10 sm:py-12"
      >
        <!-- Garis Emas Dalam Medallion -->
        <div
          class="pointer-events-none absolute inset-2.5 rounded-[11.2rem] border border-[#EBD1A4]/40"
        />

        <!-- Foto Oval Kecil Mempelai di Puncak Medallion -->
        <div
          class="mb-3 h-24 w-24 overflow-hidden rounded-full border-2 border-[#D4B078]/85 bg-[#290710] p-0.5 shadow-lg sm:h-28 sm:w-28"
        >
          <img
            :src="hero.heroImage"
            :alt="`Foto Utama ${cover.brideNickname} dan ${cover.groomNickname}`"
            class="h-full w-full rounded-full object-cover"
          />
        </div>

        <GununganSvg class-name="mb-1.5 w-8 h-12 text-[#D4B078]" />

        <p class="jawa-font-regal text-[11px] font-semibold tracking-[0.28em] text-[#F3CFC9] uppercase">
          {{ hero.tagline }}
        </p>

        <h2 class="jawa-font-display mt-1.5 text-4xl font-semibold text-[#FCF8F2] sm:text-5xl">
          {{ cover.brideNickname }}
          <span class="jawa-font-script mx-1 text-3xl text-[#E8A69E] sm:text-4xl">&amp;</span>
          {{ cover.groomNickname }}
        </h2>

        <p class="mt-1.5 text-xs font-medium tracking-[0.18em] text-[#F7EFE2] uppercase sm:text-sm">
          {{ cover.eventDateDisplay }}
        </p>

        <BatikDividerSvg class-name="my-3.5 w-40 h-5 text-[#D4B078]" />

        <p class="jawa-font-regal text-[10px] font-semibold tracking-[0.22em] text-[#F3CFC9] uppercase">
          {{ statusLabel }}
        </p>

        <div class="mt-3.5 grid w-full max-w-xs grid-cols-4 gap-2 sm:max-w-sm sm:gap-2.5">
          <div class="rounded-xl border border-[#D4B078]/45 bg-[#290710]/80 px-1.5 py-2.5 text-center">
            <p :key="`d-${days}`" class="jawa-font-display jawa-digit-pop text-xl font-bold text-[#FCF8F2] sm:text-2xl">
              {{ days }}
            </p>
            <p class="mt-0.5 text-[10px] tracking-wider text-[#F3CFC9] uppercase">Hari</p>
          </div>
          <div class="rounded-xl border border-[#D4B078]/45 bg-[#290710]/80 px-1.5 py-2.5 text-center">
            <p :key="`h-${hours}`" class="jawa-font-display jawa-digit-pop text-xl font-bold text-[#FCF8F2] sm:text-2xl">
              {{ String(hours).padStart(2, '0') }}
            </p>
            <p class="mt-0.5 text-[10px] tracking-wider text-[#F3CFC9] uppercase">Jam</p>
          </div>
          <div class="rounded-xl border border-[#D4B078]/45 bg-[#290710]/80 px-1.5 py-2.5 text-center">
            <p :key="`m-${minutes}`" class="jawa-font-display jawa-digit-pop text-xl font-bold text-[#FCF8F2] sm:text-2xl">
              {{ String(minutes).padStart(2, '0') }}
            </p>
            <p class="mt-0.5 text-[10px] tracking-wider text-[#F3CFC9] uppercase">Menit</p>
          </div>
          <div class="rounded-xl border border-[#D4B078]/55 bg-[#290710]/85 px-1.5 py-2.5 text-center">
            <p :key="`s-${seconds}`" class="jawa-font-display jawa-digit-pop text-xl font-bold text-[#EBD1A4] sm:text-2xl">
              {{ String(seconds).padStart(2, '0') }}
            </p>
            <p class="mt-0.5 text-[10px] tracking-wider text-[#F3CFC9] uppercase">Detik</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
