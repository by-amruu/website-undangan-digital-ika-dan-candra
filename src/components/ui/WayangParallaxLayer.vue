<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import WayangSiluetSvg from '@/assets/ornaments/WayangSiluetSvg.vue'
import JawaFloralClusterSvg from '@/assets/ornaments/JawaFloralClusterSvg.vue'

const props = defineProps<{
  active: boolean
}>()

const scrollY = ref(0)
const viewportH = ref(800)
const reducedMotion = ref(false)
let rafId: number | null = null

const updateScroll = () => {
  scrollY.value = window.scrollY || 0
  viewportH.value = window.innerHeight || 800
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
    window.addEventListener('resize', onScroll, { passive: true })
  }
})

onUnmounted(() => {
  if (typeof window === 'undefined') return
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId)
  }
})

// Hanya aktif setelah melewati area Hero agar tidak bertumpuk dengan Hero
const afterHeroFactor = computed(() => {
  const start = viewportH.value * 0.55
  const range = viewportH.value * 0.35
  return Math.min(1, Math.max(0, (scrollY.value - start) / range))
})

// Siklus masuk dari tepi -> berhenti sejenak -> menggeser keluar ke kiri/kanan saat discroll lewat
const cycle = computed(() => (scrollY.value / 760) * Math.PI)

const leftWayangStyle = computed(() => {
  if (reducedMotion.value) return { opacity: '0.07' }
  const wave = Math.sin(cycle.value) // -1..1
  // Saat wave > 0: masuk ke tepi kiri; saat wave < 0: menggeser menghilang keluar ke kiri (negatif)
  const translateX = wave >= 0 ? -12 + wave * 16 : -12 + wave * 96
  const translateY = Math.cos(cycle.value) * 22
  const opacity = afterHeroFactor.value * Math.max(0, 0.04 + Math.max(0, wave) * 0.16)
  return {
    transform: `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0)`,
    opacity: opacity.toFixed(2),
  }
})

const rightWayangStyle = computed(() => {
  if (reducedMotion.value) return { opacity: '0.07' }
  const wave = Math.sin(cycle.value + Math.PI)
  // Saat wave > 0: masuk ke tepi kanan; saat wave < 0: menggeser menghilang keluar ke kanan (positif)
  const translateX = wave >= 0 ? 12 - wave * 16 : 12 - wave * 96
  const translateY = Math.cos(cycle.value + Math.PI) * 22
  const opacity = afterHeroFactor.value * Math.max(0, 0.04 + Math.max(0, wave) * 0.16)
  return {
    transform: `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0)`,
    opacity: opacity.toFixed(2),
  }
})

const leftFloralStyle = computed(() => {
  if (reducedMotion.value) return { opacity: '0.06' }
  const wave = Math.sin(cycle.value * 0.85 + 0.8)
  const translateX = wave >= 0 ? -18 + wave * 20 : -18 + wave * 110
  const opacity = afterHeroFactor.value * Math.max(0, 0.03 + Math.max(0, wave) * 0.22)
  return {
    transform: `translate3d(${translateX.toFixed(1)}px, 0, 0)`,
    opacity: opacity.toFixed(2),
  }
})

const rightFloralStyle = computed(() => {
  if (reducedMotion.value) return { opacity: '0.06' }
  const wave = Math.sin(cycle.value * 0.85 + 0.8 + Math.PI)
  const translateX = wave >= 0 ? 18 - wave * 20 : 18 - wave * 110
  const opacity = afterHeroFactor.value * Math.max(0, 0.03 + Math.max(0, wave) * 0.22)
  return {
    transform: `translate3d(${translateX.toFixed(1)}px, 0, 0)`,
    opacity: opacity.toFixed(2),
  }
})
</script>

<template>
  <div
    v-if="props.active"
    class="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    aria-hidden="true"
  >
    <!-- Wayang Kiri: masuk perlahan & menggeser menghilang ke KIRI saat discroll lewat -->
    <div
      class="jawa-parallax-item fixed -left-5 sm:left-1 top-[26%] text-[#8E1B2B] will-change-transform"
      :style="leftWayangStyle"
    >
      <WayangSiluetSvg side="left" class-name="w-24 h-36 sm:w-32 sm:h-48 lg:w-40 lg:h-60" />
    </div>

    <!-- Wayang Kanan: masuk perlahan & menggeser menghilang ke KANAN saat discroll lewat -->
    <div
      class="jawa-parallax-item fixed -right-5 sm:right-1 top-[48%] text-[#420C1B] will-change-transform"
      :style="rightWayangStyle"
    >
      <WayangSiluetSvg side="right" class-name="w-24 h-36 sm:w-32 sm:h-48 lg:w-40 lg:h-60" />
    </div>

    <!-- Bunga Jawa Kiri Bawah -->
    <div
      class="jawa-parallax-item fixed -left-10 bottom-4 will-change-transform hidden sm:block"
      :style="leftFloralStyle"
    >
      <JawaFloralClusterSvg side="left" class-name="w-36 h-36 lg:w-44 lg:h-44" />
    </div>

    <!-- Bunga Jawa Kanan Bawah -->
    <div
      class="jawa-parallax-item fixed -right-10 bottom-4 will-change-transform hidden sm:block"
      :style="rightFloralStyle"
    >
      <JawaFloralClusterSvg side="right" class-name="w-36 h-36 lg:w-44 lg:h-44" />
    </div>
  </div>
</template>
