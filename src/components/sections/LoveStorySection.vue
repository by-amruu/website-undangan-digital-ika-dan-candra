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
      <SectionHeading
        eyebrow="Perjalanan Cinta"
        title="Love Story"
        subtitle="Kisah singkat perjalanan kami hingga melangkah bersama menuju pelaminan."
      />

      <div class="mt-10 space-y-6">
        <JawaCard v-for="(story, index) in stories" :key="story.id">
          <div
            class="grid items-center gap-6 md:grid-cols-2"
            :class="index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''"
          >
            <div class="overflow-hidden rounded-2xl border border-[#B98F54]/40 bg-[#EDE0CC]">
              <img
                :src="story.photo"
                :alt="story.photoAlt"
                loading="lazy"
                class="aspect-[3/2] w-full object-cover"
              />
            </div>

            <div class="space-y-2.5 text-left">
              <div class="flex flex-wrap items-center gap-2">
                <span
                  class="rounded-full bg-[#8E1B2B] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#FCF8F2] uppercase"
                >
                  {{ story.phase }}
                </span>
                <span class="text-xs font-semibold text-[#61353F]">
                  {{ story.dateLabel }}
                </span>
              </div>

              <h3 class="jawa-font-display text-2xl font-semibold text-[#4A1020] sm:text-3xl">
                {{ story.title }}
              </h3>

              <p class="text-sm leading-relaxed text-[#2B1016] sm:text-base">
                {{ story.story }}
              </p>
            </div>
          </div>
        </JawaCard>
      </div>
    </div>
  </section>
</template>
