<script setup lang="ts">
import type { LoveStoryItem } from '@/data/wedding'
import JawaCard from '@/components/ui/JawaCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'

defineProps<{
  stories: LoveStoryItem[]
}>()
</script>

<template>
  <section id="love-story" class="relative z-20 px-4 py-14 sm:py-20">
    <div class="mx-auto max-w-4xl">
      <div data-reveal>
        <SectionHeading
          eyebrow="Perjalanan Cinta"
          title="Love Story"
          subtitle="Kisah singkat perjalanan kami hingga melangkah bersama menuju pelaminan."
        />
      </div>

      <div class="mt-10 space-y-6">
        <div
          v-for="(story, index) in stories"
          :key="story.id"
          data-reveal
          :data-reveal-delay="String((index % 3) + 1)"
        >
          <JawaCard>
            <div
              class="grid items-center gap-6 md:grid-cols-2"
              :class="index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''"
            >
              <div class="overflow-hidden rounded-2xl border border-[#B98F54]/45 bg-[#EDE0CC]">
                <img
                  :src="story.photo"
                  :alt="story.photoAlt"
                  loading="lazy"
                  class="aspect-[3/2] w-full object-cover transition duration-700 group-hover/card:scale-[1.04]"
                />
              </div>

              <div class="space-y-2.5 text-left">
                <div class="flex flex-wrap items-center gap-2">
                  <span
                    class="jawa-font-regal rounded-full bg-[#8E1B2B] px-3 py-1 text-[10px] font-semibold tracking-wider text-[#FCF8F2] uppercase"
                  >
                    {{ story.phase }}
                  </span>
                  <span class="text-xs font-semibold text-[#5D303A]">
                    {{ story.dateLabel }}
                  </span>
                </div>

                <h3 class="jawa-font-display jawa-text-balance text-[clamp(1.375rem,4.5vw,1.875rem)] leading-tight font-semibold text-[#420C1B]">
                  {{ story.title }}
                </h3>

                <p class="jawa-text-pretty text-[clamp(0.875rem,2.6vw,1rem)] leading-relaxed text-[#2B1016]">
                  {{ story.story }}
                </p>
              </div>
            </div>
          </JawaCard>
        </div>
      </div>
    </div>
  </section>
</template>
