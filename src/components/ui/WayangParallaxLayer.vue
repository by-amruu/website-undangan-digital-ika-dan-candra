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

// Fase scroll slow-motion untuk pergerakan bergantian kiri/kanan dengan kecepatan berbeda
const phase = computed(() => scrollY.value / 680)

const leftWayangStyle = computed(() => {
  if (reducedMotion.value) return { opacity: '0.08' }
  const wave = Math.sin(phase.value)
  const translateY = Math.round(wave * 34)
  const translateX = Math.round(Math.max(0, wave) * 20 - 12)
  const rotate = (wave * 3.2).toFixed(2)
  const opacity = 0.06 + Math.max(0, wave) * 0.16
  return {
    transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotate}deg)`,
    opacity: opacity.toFixed(2),
  }
})

const rightWayangStyle = computed(() => {
  if (reducedMotion.value) return { opacity: '0.08' }
  const wave = Math.sin(phase.value * 0.92 + Math.PI)
  const translateY = Math.round(wave * 38)
  const translateX = Math.round(Math.max(0, wave) * -20 + 12)
  const rotate = (-wave * 3.2).toFixed(2)
  const opacity = 0.06 + Math.max(0, wave) * 0.16
  return {
    transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotate}deg)`,
    opacity: opacity.toFixed(2),
  }
})

const gununganLeftStyle = computed(() => {
  if (reducedMotion.value) return { opacity: '0.06' }
  const wave = Math.cos(phase.value * 0.65)
  const translateY = Math.round(wave * 26)
  const opacity = 0.05 + ((wave + 1) / 2) * 0.11
  return {
    transform: `translate3d(0, ${translateY}px, 0)`,
    opacity: opacity.toFixed(2),
  }
})

const gununganRightStyle = computed(() => {
  if (reducedMotion.value) return { opacity: '0.06' }
  const wave = Math.cos(phase.value * 0.58 + Math.PI)
  const translateY = Math.round(wave * 24)
  const opacity = 0.05 + ((wave + 1) / 2) * 0.1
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
    <!-- Wayang Kiri: timbul bergantian saat scroll dengan goyangan lembut -->
    <div
      class="jawa-parallax-item fixed -left-5 sm:left-1 top-[24%] text-[#8E1B2B] transition-opacity duration-500 will-change-transform drop-shadow-[0_0_12px_rgba(212,176,120,0.28)]"
      :style="leftWayangStyle"
    >
      <WayangSiluetSvg side="left" class-name="w-24 h-36 sm:w-32 sm:h-48 lg:w-40 lg:h-60" />
    </div>

    <!-- Wayang Kanan: fase berlawanan dengan kecepatan parallax berbeda -->
    <div
      class="jawa-parallax-item fixed -right-5 sm:right-1 top-[48%] text-[#4A1020] transition-opacity duration-500 will-change-transform drop-shadow-[0_0_12px_rgba(212,176,120,0.28)]"
      :style="rightWayangStyle"
    >
      <WayangSiluetSvg side="right" class-name="w-24 h-36 sm:w-32 sm:h-48 lg:w-40 lg:h-60" />
    </div>

    <!-- Gunungan Sudut Bawah Kiri -->
    <div
      class="jawa-parallax-item fixed -left-8 bottom-6 text-[#B98F54] transition-opacity duration-500 will-change-transform hidden sm:block"
      :style="gununganLeftStyle"
    >
      <GununganSvg class-name="w-28 h-40 lg:w-36 lg:h-52" />
    </div>

    <!-- Gunungan Sudut Atas Kanan -->
    <div
      class="jawa-parallax-item fixed -right-8 top-16 text-[#B98F54] transition-opacity duration-500 will-change-transform hidden md:block"
      :style="gununganRightStyle"
    >
      <GununganSvg class-name="w-24 h-36 lg:w-32 lg:h-46" />
    </div>
  </div>
</template>
