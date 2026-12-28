<script setup lang="ts">
import type { OpeningGreetingData } from '@/data/wedding'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'

defineProps<{
  greeting: OpeningGreetingData
}>()
</script>

<template>
  <section id="greeting" class="relative z-20 px-4 py-12 sm:py-16">
    <div class="mx-auto max-w-2xl text-center" data-reveal>
      <GununganSvg class-name="mx-auto mb-3 w-10 h-15 text-[#B98F54]/85" />
      <SectionHeading eyebrow="Salam Pembuka" :title="greeting.heading" />

      <p
        dir="rtl"
        lang="ar"
        class="jawa-font-arabic mt-7 text-[clamp(1.625rem,6vw,2.25rem)] leading-loose text-[#420C1B]"
      >
        {{ greeting.bismillahArabic }}
      </p>
      <p class="jawa-font-regal mt-1 text-xs font-semibold tracking-[0.2em] text-[#8E1B2B] uppercase">
        {{ greeting.bismillahLatin }}
      </p>

      <p class="jawa-text-pretty mt-5 text-[clamp(0.875rem,2.6vw,1rem)] leading-relaxed text-[#2B1016]">
        {{ greeting.greetingText }}
      </p>
    </div>
  </section>
</template>
