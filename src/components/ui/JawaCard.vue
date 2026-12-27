<script setup lang="ts">
import { onMounted, ref } from 'vue'
import CornerFrameSvg from '@/assets/ornaments/CornerFrameSvg.vue'

const props = withDefaults(
  defineProps<{
    dark?: boolean
    showCorners?: boolean
    interactive?: boolean
  }>(),
  {
    dark: false,
    showCorners: true,
    interactive: true,
  },
)

const cardRef = ref<HTMLElement | null>(null)
let reducedMotion = false

onMounted(() => {
  if (typeof window === 'undefined') return
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

const handlePointerMove = (event: PointerEvent) => {
  if (!props.interactive || reducedMotion || event.pointerType !== 'mouse') return
  const el = cardRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) return

  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  const nx = x / rect.width - 0.5
  const ny = y / rect.height - 0.5

  // Update CSS custom properties langsung tanpa memicu re-render Vue
  el.style.setProperty('--mx', `${x.toFixed(1)}px`)
  el.style.setProperty('--my', `${y.toFixed(1)}px`)
  el.style.setProperty('--spot-op', '1')
  el.style.setProperty('--tilt-x', `${(-ny * 5.5).toFixed(2)}deg`)
  el.style.setProperty('--tilt-y', `${(nx * 5.5).toFixed(2)}deg`)
}

const handlePointerLeave = () => {
  const el = cardRef.value
  if (!el) return
  el.style.setProperty('--spot-op', '0')
  el.style.setProperty('--tilt-x', '0deg')
  el.style.setProperty('--tilt-y', '0deg')
}
</script>

<template>
  <div
    ref="cardRef"
    class="group/card relative overflow-hidden rounded-2xl p-6 sm:p-8"
    :class="[
      dark ? 'jawa-card-dark text-[#FCF8F2]' : 'jawa-card text-[#2B1016]',
      interactive ? 'jawa-card-interactive will-change-transform' : '',
    ]"
    :style="
      interactive
        ? 'transform: perspective(900px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))'
        : undefined
    "
    @pointermove="handlePointerMove"
    @pointerleave="handlePointerLeave"
  >
    <!-- Spotlight Glow Champagne-Gold mengikuti posisi kursor -->
    <div
      v-if="interactive"
      class="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
      style="
        opacity: var(--spot-op, 0);
        background: radial-gradient(
          360px circle at var(--mx, 50%) var(--my, 50%),
          rgba(235, 209, 164, 0.24),
          transparent 65%
        );
      "
      aria-hidden="true"
    />

    <template v-if="showCorners">
      <CornerFrameSvg
        position="top-left"
        class-name="pointer-events-none absolute top-2.5 left-2.5 w-8 h-8 opacity-65 transition-opacity duration-300 group-hover/card:opacity-100"
        :class="dark ? 'text-[#D4B078]' : 'text-[#B98F54]'"
      />
      <CornerFrameSvg
        position="top-right"
        class-name="pointer-events-none absolute top-2.5 right-2.5 w-8 h-8 opacity-65 transition-opacity duration-300 group-hover/card:opacity-100"
        :class="dark ? 'text-[#D4B078]' : 'text-[#B98F54]'"
      />
      <CornerFrameSvg
        position="bottom-left"
        class-name="pointer-events-none absolute bottom-2.5 left-2.5 w-8 h-8 opacity-65 transition-opacity duration-300 group-hover/card:opacity-100"
        :class="dark ? 'text-[#D4B078]' : 'text-[#B98F54]'"
      />
      <CornerFrameSvg
        position="bottom-right"
        class-name="pointer-events-none absolute bottom-2.5 right-2.5 w-8 h-8 opacity-65 transition-opacity duration-300 group-hover/card:opacity-100"
        :class="dark ? 'text-[#D4B078]' : 'text-[#B98F54]'"
      />
    </template>
    <div class="relative z-10">
      <slot />
    </div>
  </div>
</template>
