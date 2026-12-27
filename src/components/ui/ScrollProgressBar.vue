<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps<{
  active: boolean
}>()

const progress = ref(0)
let rafId: number | null = null

const updateProgress = () => {
  const doc = document.documentElement
  const scrollTop = window.scrollY || doc.scrollTop || 0
  const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
  progress.value = Math.min(1, Math.max(0, scrollTop / maxScroll))
  rafId = null
}

const onScroll = () => {
  if (rafId !== null) return
  rafId = window.requestAnimationFrame(updateProgress)
}

onMounted(() => {
  if (typeof window === 'undefined') return
  updateProgress()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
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
    class="pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px] bg-[#330A15]/20"
    aria-hidden="true"
  >
    <div
      class="h-full w-full origin-left bg-gradient-to-r from-[#B98F54] via-[#EBD1A4] to-[#E8A69E] shadow-[0_0_10px_rgba(212,176,120,0.85)] will-change-transform"
      :style="{ transform: `scaleX(${progress})` }"
    />
  </div>
</template>
