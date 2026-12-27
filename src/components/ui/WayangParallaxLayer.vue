<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import WayangSiluetSvg from '@/assets/ornaments/WayangSiluetSvg.vue'
import JawaFloralClusterSvg from '@/assets/ornaments/JawaFloralClusterSvg.vue'

const props = defineProps<{
  active: boolean
}>()

const layerRef = ref<HTMLElement | null>(null)
let rafId: number | null = null
let currentY = 0
let targetY = 0
let viewportH = 800
let reducedMotion = false

const applyVars = (el: HTMLElement, y: number) => {
  const start = viewportH * 0.55
  const range = Math.max(1, viewportH * 0.35)
  const afterHero = Math.min(1, Math.max(0, (y - start) / range))
  const cycle = (y / 760) * Math.PI

  // Background Plane (Wayang jauh: parallax lebih lambat)
  const lwWave = Math.sin(cycle)
  const lwX = lwWave >= 0 ? -12 + lwWave * 14 : -12 + lwWave * 82
  const lwY = Math.cos(cycle) * 18
  const lwOp = afterHero * Math.max(0, 0.03 + Math.max(0, lwWave) * 0.14)

  const rwWave = Math.sin(cycle + Math.PI)
  const rwX = rwWave >= 0 ? 12 - rwWave * 14 : 12 - rwWave * 82
  const rwY = Math.cos(cycle + Math.PI) * 18
  const rwOp = afterHero * Math.max(0, 0.03 + Math.max(0, rwWave) * 0.14)

  // Foreground Plane (Bunga dekat: bokeh depan, parallax lebih cepat keluar kiri-kanan)
  const lfWave = Math.sin(cycle * 0.9 + 0.8)
  const lfX = lfWave >= 0 ? -18 + lfWave * 24 : -18 + lfWave * 135
  const lfOp = afterHero * Math.max(0, 0.03 + Math.max(0, lfWave) * 0.24)

  const rfWave = Math.sin(cycle * 0.9 + 0.8 + Math.PI)
  const rfX = rfWave >= 0 ? 18 - rfWave * 24 : 18 - rfWave * 135
  const rfOp = afterHero * Math.max(0, 0.03 + Math.max(0, rfWave) * 0.24)

  el.style.setProperty('--lw-x', `${lwX.toFixed(2)}px`)
  el.style.setProperty('--lw-y', `${lwY.toFixed(2)}px`)
  el.style.setProperty('--lw-op', lwOp.toFixed(3))

  el.style.setProperty('--rw-x', `${rwX.toFixed(2)}px`)
  el.style.setProperty('--rw-y', `${rwY.toFixed(2)}px`)
  el.style.setProperty('--rw-op', rwOp.toFixed(3))

  el.style.setProperty('--lf-x', `${lfX.toFixed(2)}px`)
  el.style.setProperty('--lf-op', lfOp.toFixed(3))

  el.style.setProperty('--rf-x', `${rfX.toFixed(2)}px`)
  el.style.setProperty('--rf-op', rfOp.toFixed(3))
}

const tick = () => {
  const el = layerRef.value
  if (!el) {
    rafId = null
    return
  }
  currentY += (targetY - currentY) * 0.08
  if (Math.abs(targetY - currentY) < 0.0005) {
    currentY = targetY
    applyVars(el, currentY)
    rafId = null
    return
  }
  applyVars(el, currentY)
  rafId = window.requestAnimationFrame(tick)
}

const onScroll = () => {
  if (reducedMotion) return
  targetY = window.scrollY || 0
  viewportH = window.innerHeight || 800
  if (rafId === null) {
    rafId = window.requestAnimationFrame(tick)
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  viewportH = window.innerHeight || 800
  currentY = window.scrollY || 0
  targetY = currentY
  if (layerRef.value) {
    applyVars(layerRef.value, currentY)
  }
  if (!reducedMotion) {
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
</script>

<template>
  <div
    v-if="props.active"
    ref="layerRef"
    class="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    aria-hidden="true"
  >
    <!-- Background Plane (DoF Jauh: blur 2.5px, skala kecil, parallax lambat) -->
    <div
      class="jawa-parallax-item jawa-dof-bg fixed -left-5 sm:left-1 top-[26%] will-change-[transform,opacity]"
      style="transform: translate3d(var(--lw-x, -12px), var(--lw-y, 0px), 0) scale(0.92); opacity: var(--lw-op, 0)"
    >
      <WayangSiluetSvg side="left" class-name="w-24 h-36 sm:w-32 sm:h-48 lg:w-40 lg:h-60" />
    </div>

    <div
      class="jawa-parallax-item jawa-dof-bg fixed -right-5 sm:right-1 top-[48%] will-change-[transform,opacity]"
      style="transform: translate3d(var(--rw-x, 12px), var(--rw-y, 0px), 0) scale(0.92); opacity: var(--rw-op, 0)"
    >
      <WayangSiluetSvg side="right" class-name="w-24 h-36 sm:w-32 sm:h-48 lg:w-40 lg:h-60" />
    </div>

    <!-- Foreground Plane (DoF Bokeh Depan: blur 1.8px, skala besar, parallax cepat keluar kiri-kanan) -->
    <div
      class="jawa-parallax-item jawa-dof-fg fixed -left-10 bottom-4 will-change-[transform,opacity] hidden sm:block"
      style="transform: translate3d(var(--lf-x, -18px), 0, 0) scale(1.06); opacity: var(--lf-op, 0)"
    >
      <JawaFloralClusterSvg side="left" class-name="w-40 h-40 lg:w-48 lg:h-48" />
    </div>

    <div
      class="jawa-parallax-item jawa-dof-fg fixed -right-10 bottom-4 will-change-[transform,opacity] hidden sm:block"
      style="transform: translate3d(var(--rf-x, 18px), 0, 0) scale(1.06); opacity: var(--rf-op, 0)"
    >
      <JawaFloralClusterSvg side="right" class-name="w-40 h-40 lg:w-48 lg:h-48" />
    </div>
  </div>
</template>
