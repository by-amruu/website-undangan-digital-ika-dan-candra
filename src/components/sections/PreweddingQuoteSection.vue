<script setup lang="ts">
import type { PreweddingQuoteData } from '@/data/wedding'
import JawaCard from '@/components/ui/JawaCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'

defineProps<{
  quote: PreweddingQuoteData
}>()
</script>

<template>
  <section id="quote" class="relative z-20 px-4 py-14 sm:py-20">
    <div class="mx-auto max-w-3xl">
      <JawaCard>
        <SectionHeading eyebrow="Ayat Suci" :title="quote.captionTitle" />

        <div class="mt-7 overflow-hidden rounded-2xl border border-[#B98F54]/40 bg-[#EDE0CC]">
          <img
            :src="quote.image"
            :alt="quote.imageAlt"
            loading="lazy"
            class="aspect-[4/3] w-full object-cover"
          />
        </div>

        <figure class="mt-7 text-center">
          <blockquote
            class="jawa-font-display text-lg leading-relaxed text-[#2B1016] italic sm:text-xl"
          >
            “{{ quote.verseTranslation }}”
          </blockquote>
          <figcaption class="mt-4 text-xs font-semibold tracking-[0.22em] text-[#8E1B2B] uppercase">
            — {{ quote.verseRef }} —
          </figcaption>
        </figure>
      </JawaCard>
    </div>
  </section>
</template>
