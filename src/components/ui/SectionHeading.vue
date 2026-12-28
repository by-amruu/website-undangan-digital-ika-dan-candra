<script setup lang="ts">
import BatikDividerSvg from '@/assets/ornaments/BatikDividerSvg.vue'

withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    subtitle?: string
    dark?: boolean
  }>(),
  {
    eyebrow: '',
    subtitle: '',
    dark: false,
  },
)
</script>

<template>
  <header class="mx-auto max-w-xl text-center">
    <p
      v-if="eyebrow"
      class="jawa-font-regal mb-2 text-[11px] font-semibold tracking-[0.28em] uppercase"
      :class="dark ? 'text-[#E8A69E]' : 'text-[#8E1B2B]'"
    >
      {{ eyebrow }}
    </p>
    <h2
      class="jawa-font-display jawa-text-balance text-[clamp(1.75rem,5.5vw,2.5rem)] leading-tight font-semibold tracking-tight"
      :class="dark ? 'text-[#FCF8F2]' : 'text-[#420C1B]'"
    >
      {{ title }}
    </h2>
    <div
      class="mt-3 flex justify-center"
      :class="dark ? 'text-[#D4B078]' : 'text-[#B98F54]'"
    >
      <BatikDividerSvg class-name="w-48 h-6" />
    </div>
    <p
      v-if="subtitle"
      class="jawa-text-pretty mt-3 text-[clamp(0.875rem,2.6vw,1rem)] leading-relaxed"
      :class="dark ? 'text-[#F3CFC9]' : 'text-[#5D303A]'"
    >
      {{ subtitle }}
    </p>
  </header>
</template>
