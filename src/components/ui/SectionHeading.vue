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
      class="mb-2 text-xs font-semibold tracking-[0.24em] uppercase"
      :class="dark ? 'text-[#F3CFC9]' : 'text-[#8E1B2B]'"
    >
      {{ eyebrow }}
    </p>
    <h2
      class="jawa-font-display text-3xl font-semibold tracking-tight sm:text-4xl"
      :class="dark ? 'text-[#FCF8F2]' : 'text-[#4A1020]'"
    >
      {{ title }}
    </h2>
    <div
      class="mt-3 flex justify-center"
      :class="dark ? 'text-[#CFA970]' : 'text-[#B98F54]'"
    >
      <BatikDividerSvg class-name="w-44 h-6" />
    </div>
    <p
      v-if="subtitle"
      class="mt-3 text-sm leading-relaxed sm:text-base"
      :class="dark ? 'text-[#F3CFC9]' : 'text-[#61353F]'"
    >
      {{ subtitle }}
    </p>
  </header>
</template>
