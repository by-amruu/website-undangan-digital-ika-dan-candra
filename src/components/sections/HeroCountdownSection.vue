<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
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
const isHeroInView = ref(true)
let rafId: number | null = null
let observer: IntersectionObserver | null = null
let currentP = 0
let targetP = 0
let reducedMotion = false
let isMobile = false

const smoothstep = (t: number) => t * t * (3 - 2 * t)

const applyVars = (el: HTMLElement, rawP: number) => {
  const clamped = Math.min(1, Math.max(0, rawP))
  const eased = smoothstep(clamped)

  // Background plane (paling lambat, skala jarak lebih ringkas di mobile)
  const bgDist = isMobile ? 48 : 68
  const bgX = eased * bgDist
  const bgY = -eased * 14
  const bgOp = Math.max(0, 1 - eased)

  // Foreground plane (paling cepat menggeser keluar ke kiri-kanan & memudar habis di p = 1)
  const fgDist = isMobile ? 112 : 165
  const fgX = eased * fgDist
  const fgY = -eased * 26
  const fgOp = Math.max(0, Math.pow(1 - eased, 1.15))

  el.style.setProperty('--hero-bg-lx', `${(-bgX).toFixed(2)}px`)
  el.style.setProperty('--hero-bg-rx', `${bgX.toFixed(2)}px`)
  el.style.setProperty('--hero-bg-y', `${bgY.toFixed(2)}px`)
  el.style.setProperty('--hero-bg-op', bgOp.toFixed(3))

  el.style.setProperty('--hero-fg-lx', `${(-fgX).toFixed(2)}px`)
  el.style.setProperty('--hero-fg-rx', `${fgX.toFixed(2)}px`)
  el.style.setProperty('--hero-fg-y', `${fgY.toFixed(2)}px`)
  el.style.setProperty('--hero-fg-op', fgOp.toFixed(3))
}

const tick = () => {
  const el = heroRef.value
  if (!el) {
    rafId = null
    return
  }
  const lerpFactor = isMobile ? 0.22 : 0.14
  currentP += (targetP - currentP) * lerpFactor
  if (Math.abs(targetP - currentP) < 0.001) {
    currentP = targetP
    applyVars(el, currentP)
    rafId = null
    return
  }
  applyVars(el, currentP)
  rafId = window.requestAnimationFrame(tick)
}

const onScroll = () => {
  if (reducedMotion || !heroRef.value) return
  const rect = heroRef.value.getBoundingClientRect()
  const height = Math.max(1, rect.height)
  const nextTarget = Math.min(1, Math.max(0, -rect.top / (height * 0.85)))

  // Jika sudah di luar viewport dan posisi sudah settle di target, tidak perlu menjadwalkan rAF
  if (!isHeroInView.value && nextTarget === targetP && Math.abs(targetP - currentP) < 0.001) {
    return
  }

  targetP = nextTarget
  if (rafId === null) {
    rafId = window.requestAnimationFrame(tick)
  }
}

const onResize = () => {
  if (typeof window === 'undefined') return
  isMobile = window.matchMedia('(max-width: 768px)').matches
  onScroll()
}

onMounted(() => {
  if (typeof window === 'undefined') return
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  isMobile = window.matchMedia('(max-width: 768px)').matches

  if (heroRef.value) {
    applyVars(heroRef.value, 0)
  }

  if (heroRef.value && typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        isHeroInView.value = entry.isIntersecting
      },
      { threshold: 0, rootMargin: '60px 0px' },
    )
    observer.observe(heroRef.value)
  }

  if (!reducedMotion) {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
  }
})

onUnmounted(() => {
  if (typeof window === 'undefined') return
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  if (observer) {
    observer.disconnect()
    observer = null
  }
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
  }
})
</script>

<template>
  <section
    id="hero"
    ref="heroRef"
    class="jawa-batik-dark jawa-hero-contain relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-16 sm:py-20"
    :class="{ 'jawa-hero-paused': !isHeroInView }"
  >
    <!-- Glow Champagne-Burgundy & Dynamic Lens Flare di Tengah Panggung -->
    <div
      class="jawa-animate-kelir pointer-events-none absolute top-1/2 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#EBD1A4]/24 via-[#8E1B2B]/18 to-transparent md:h-[34rem] md:w-[34rem] md:blur-2xl"
    />
    <div
      class="jawa-flare-sweep pointer-events-none absolute -top-24 left-1/2 hidden h-[26rem] w-[40rem] -translate-x-1/2 rounded-full bg-radial from-[#FFF3D4]/28 via-[#EBD1A4]/12 to-transparent blur-3xl md:block"
      aria-hidden="true"
    />

    <!-- Aksen Kupu-kupu Emas Melintas Lembut (1 di mobile, 2 di desktop) -->
    <div
      v-if="props.heroReady"
      class="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="jawa-animate-butterfly absolute top-[20%] left-0 will-change-[transform,opacity]"
        style="--bf-duration: 18s; --bf-delay: 0.6s"
      >
        <GoldButterflySvg class-name="w-7 h-7 sm:w-8 sm:h-8" />
      </div>
      <div
        class="jawa-animate-butterfly absolute top-[62%] left-0 hidden will-change-[transform,opacity] md:block"
        style="--bf-duration: 22s; --bf-delay: 6.5s"
      >
        <GoldButterflySvg class-name="w-6 h-6 sm:w-7 sm:h-7 opacity-85" />
      </div>
    </div>

    <!-- =======================================================
         BACKGROUND PLANE (DoF Jauh: blur 2.5px di desktop, opacity & skala di mobile, parallax lambat)
         ======================================================= -->
    <div
      class="jawa-dof-bg pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 will-change-[transform,opacity]"
      style="transform: translate3d(var(--hero-bg-lx, 0px), var(--hero-bg-y, 0px), 0); opacity: calc(var(--hero-bg-op, 1) * var(--jawa-dof-opacity-mult, 1))"
      aria-hidden="true"
    >
      <div
        class="absolute -left-6 bottom-12 scale-90 transition-all duration-[1300ms] delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-2 lg:left-10"
        :class="props.heroReady ? 'translate-x-0 opacity-75' : '-translate-x-24 opacity-0'"
      >
        <WayangSiluetSvg
          side="left"
          class-name="jawa-animate-wayang-left w-32 h-52 sm:w-44 sm:h-72 lg:w-52 lg:h-84"
        />
      </div>

      <div
        class="absolute -top-6 -left-8 hidden rotate-90 scale-90 transition-all duration-[1250ms] delay-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-0 md:block"
        :class="props.heroReady ? 'translate-y-0 opacity-75' : '-translate-y-20 opacity-0'"
      >
        <JawaFloralClusterSvg side="left" class-name="jawa-animate-floral w-36 h-36 sm:w-44 sm:h-44" />
      </div>
    </div>

    <div
      class="jawa-dof-bg pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 will-change-[transform,opacity]"
      style="transform: translate3d(var(--hero-bg-rx, 0px), var(--hero-bg-y, 0px), 0); opacity: calc(var(--hero-bg-op, 1) * var(--jawa-dof-opacity-mult, 1))"
      aria-hidden="true"
    >
      <div
        class="absolute -right-6 bottom-12 scale-90 transition-all duration-[1300ms] delay-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-2 lg:right-10"
        :class="props.heroReady ? 'translate-x-0 opacity-75' : 'translate-x-24 opacity-0'"
      >
        <WayangSiluetSvg
          side="right"
          class-name="jawa-animate-wayang-right w-32 h-52 sm:w-44 sm:h-72 lg:w-52 lg:h-84"
        />
      </div>

      <div
        class="absolute -top-6 -right-8 hidden -rotate-90 scale-90 transition-all duration-[1250ms] delay-600 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-0 md:block"
        :class="props.heroReady ? 'translate-y-0 opacity-75' : '-translate-y-20 opacity-0'"
      >
        <JawaFloralClusterSvg side="right" class-name="jawa-animate-floral w-36 h-36 sm:w-44 sm:h-44" />
      </div>
    </div>

    <!-- =======================================================
         FOREGROUND PLANE (DoF Bokeh Depan: blur 1.8px di desktop, skala & opacity di mobile, parallax cepat)
         ======================================================= -->
    <div
      class="jawa-dof-fg pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 will-change-[transform,opacity]"
      style="transform: translate3d(var(--hero-fg-lx, 0px), var(--hero-fg-y, 0px), 0); opacity: calc(var(--hero-fg-op, 1) * var(--jawa-dof-opacity-mult, 1))"
      aria-hidden="true"
    >
      <div
        class="absolute -bottom-10 -left-10 scale-100 transition-all duration-[1200ms] delay-350 ease-[cubic-bezier(0.22,1,0.36,1)] sm:left-0 md:scale-105"
        :class="props.heroReady ? 'translate-x-0 translate-y-0 opacity-95' : '-translate-x-24 translate-y-16 opacity-0'"
      >
        <JawaFloralClusterSvg side="left" class-name="jawa-animate-floral w-48 h-48 sm:w-68 sm:h-68" />
      </div>
    </div>

    <div
      class="jawa-dof-fg pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 will-change-[transform,opacity]"
      style="transform: translate3d(var(--hero-fg-rx, 0px), var(--hero-fg-y, 0px), 0); opacity: calc(var(--hero-fg-op, 1) * var(--jawa-dof-opacity-mult, 1))"
      aria-hidden="true"
    >
      <div
        class="absolute -bottom-10 -right-10 scale-100 transition-all duration-[1200ms] delay-450 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-0 md:scale-105"
        :class="props.heroReady ? 'translate-x-0 translate-y-0 opacity-95' : 'translate-x-24 translate-y-16 opacity-0'"
      >
        <JawaFloralClusterSvg side="right" class-name="jawa-animate-floral w-48 h-48 sm:w-68 sm:h-68" />
      </div>
    </div>

    <!-- =======================================================
         MIDGROUND / SUBJECT PLANE (Tajam blur(0), fokus utama)
         ======================================================= -->
    <div
      class="relative z-30 mx-auto w-full max-w-md transition-all duration-[1200ms] delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] sm:max-w-lg"
      :class="props.heroReady ? 'scale-100 opacity-100' : 'scale-85 opacity-0'"
    >
      <div
        class="relative flex flex-col items-center rounded-[12rem] border-2 border-[#D4B078]/75 bg-gradient-to-b from-[#420C1B]/95 via-[#5C1528]/92 to-[#290710]/96 px-6 py-10 text-center shadow-[0_24px_60px_-14px_rgba(15,2,6,0.8)] backdrop-blur-xs sm:px-10 sm:py-12"
      >
        <div
          class="pointer-events-none absolute inset-2.5 rounded-[11.2rem] border border-[#EBD1A4]/40"
        />

        <div
          class="mb-3 h-24 w-24 overflow-hidden rounded-full border-2 border-[#D4B078]/85 bg-[#290710] p-0.5 shadow-lg sm:h-28 sm:w-28"
        >
          <img
            :src="hero.heroImage"
            :alt="`Foto Utama ${cover.brideNickname} dan ${cover.groomNickname}`"
            class="h-full w-full rounded-full object-cover"
          />
        </div>

        <GununganSvg tone="gold" class-name="mb-1.5 w-8 h-12" />

        <p class="jawa-font-regal text-[11px] font-semibold tracking-[0.28em] text-[#F3CFC9] uppercase">
          {{ hero.tagline }}
        </p>

        <h2
          v-if="cover.brideNickname?.trim() || cover.groomNickname?.trim()"
          class="jawa-font-display jawa-text-balance mt-1.5 text-[clamp(2.125rem,8vw,3.125rem)] leading-[1.1] font-semibold text-[#FCF8F2]"
        >
          <span v-if="cover.brideNickname?.trim()">{{ cover.brideNickname.trim() }}</span>
          <span
            v-if="cover.brideNickname?.trim() && cover.groomNickname?.trim()"
            class="jawa-font-script mx-1.5 text-[clamp(1.75rem,6.5vw,2.5rem)] text-[#E8A69E]"
          >&amp;</span>
          <span v-if="cover.groomNickname?.trim()">{{ cover.groomNickname.trim() }}</span>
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
