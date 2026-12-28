<script setup lang="ts">
import type { PreweddingQuoteData } from '@/data/wedding'
import JawaCard from '@/components/ui/JawaCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import GebyokArchFrameSvg from '@/assets/ornaments/GebyokArchFrameSvg.vue'

defineProps<{
  quote: PreweddingQuoteData
}>()
</script>

<template>
  <section id="quote" class="jawa-batik-parang-light relative z-20 px-4 py-14 sm:py-20">
    <div class="mx-auto max-w-3xl" data-reveal>
      <JawaCard>
        <SectionHeading eyebrow="Ayat Suci" :title="quote.captionTitle" />

        <div class="mt-7 flex flex-col items-center">
          <GebyokArchFrameSvg class-name="w-56 h-10 text-[#B98F54] -mb-2.5" />
          <div class="w-full overflow-hidden rounded-2xl border-2 border-[#B98F54]/50 bg-[#EDE0CC] p-1.5 shadow-md">
            <img
              :src="quote.image"
              :alt="quote.imageAlt"
              loading="lazy"
              class="aspect-[4/3] w-full rounded-xl object-cover transition duration-700 hover:scale-[1.025]"
            />
          </div>
        </div>

        <figure class="mt-7 text-center">
          <blockquote
            class="jawa-font-display jawa-text-pretty text-[clamp(1.0625rem,3.4vw,1.25rem)] leading-relaxed text-[#2B1016] italic"
          >
            “{{ quote.verseTranslation }}”
          </blockquote>
          <figcaption class="jawa-font-regal mt-4 text-xs font-semibold tracking-[0.22em] text-[#8E1B2B] uppercase">
            — {{ quote.verseRef }} —
          </figcaption>
        </figure>
      </JawaCard>
    </div>
  </section>
</template>
