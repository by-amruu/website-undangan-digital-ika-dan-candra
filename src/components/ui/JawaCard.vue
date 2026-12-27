<script setup lang="ts">
import CornerFrameSvg from '@/assets/ornaments/CornerFrameSvg.vue'

withDefaults(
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
</script>

<template>
  <div
    class="group/card relative rounded-2xl p-6 sm:p-8"
    :class="[
      dark ? 'jawa-card-dark text-[#FCF8F2]' : 'jawa-card text-[#2B1016]',
      interactive ? 'jawa-card-interactive' : '',
    ]"
  >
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
    <slot />
  </div>
</template>
