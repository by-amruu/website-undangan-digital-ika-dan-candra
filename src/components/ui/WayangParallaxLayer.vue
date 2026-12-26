<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'
import WayangSiluetSvg from '@/assets/ornaments/WayangSiluetSvg.vue'

const props = defineProps<{
  active: boolean
}>()

const scrollY = ref(0)
const reducedMotion = ref(false)
let rafId: number | null = null

const updateScroll = () => {
  scrollY.value = window.scrollY || 0
  rafId = null
}

const onScroll = () => {
  if (reducedMotion.value || rafId !== null) return
  rafId = window.requestAnimationFrame(updateScroll)
}

onMounted(() => {
  if (typeof window === 'undefined') return
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = mq.matches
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

// Hitung fase bergantian berdasarkan posisi scroll (ringan, hanya transform & opacity)
const progress = computed(() => scrollY.value / 700)

const leftWayangStyle = computed(() => {
  if (reducedMotion.value) return {}
  const wave = Math.sin(progress.value)
  const translateY = Math.round(wave * 24)
  const translateX = Math.round((wave > 0 ? wave : 0) * 14 - 8)
  const opacity = 0.08 + Math.max(0, wave) * 0.14
  return {
    transform: `translate3d(${translateX}px, ${translateY}px, 0)`,
    opacity: opacity.toFixed(2),
  }
})

const rightWayangStyle = computed(() => {
  if (reducedMotion.value) return {}
  const wave = Math.sin(progress.value + Math.PI)
  const translateY = Math.round(wave * 24)
  const translateX = Math.round((wave > 0 ? -wave : 0) * 14 + 8)
  const opacity = 0.08 + Math.max(0, wave) * 0.14
  return {
    transform: `translate3d(${translateX}px, ${translateY}px, 0)`,
    opacity: opacity.toFixed(2),
  }
})

const gununganStyle = computed(() => {
  if (reducedMotion.value) return {}
  const wave = Math.cos(progress.value * 0.7)
  const translateY = Math.round(wave * 18)
  const opacity = 0.06 + ((wave + 1) / 2) * 0.1
  return {
    transform: `translate3d(0, ${translateY}px, 0)`,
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
    <!-- Wayang Kiri: timbul bergantian saat scroll -->
    <div
      class="jawa-parallax-item fixed -left-4 sm:left-2 top-[28%] text-[#8E1B2B] transition-opacity duration-300 will-change-transform"
      :style="leftWayangStyle"
    >
      <WayangSiluetSvg side="left" class-name="w-20 h-32 sm:w-28 sm:h-44 lg:w-36 lg:h-56" />
    </div>

    <!-- Wayang Kanan: timbul bergantian berlawanan fase -->
    <div
      class="jawa-parallax-item fixed -right-4 sm:right-2 top-[52%] text-[#4A1020] transition-opacity duration-300 will-change-transform"
      :style="rightWayangStyle"
    >
      <WayangSiluetSvg side="right" class-name="w-20 h-32 sm:w-28 sm:h-44 lg:w-36 lg:h-56" />
    </div>

    <!-- Gunungan Halus di Sudut Bawah Kiri -->
    <div
      class="jawa-parallax-item fixed -left-6 bottom-8 text-[#B98F54] transition-opacity duration-300 will-change-transform hidden sm:block"
      :style="gununganStyle"
    >
      <GununganSvg class-name="w-28 h-40 lg:w-36 lg:h-52" />
    </div>
  </div>
</template>
