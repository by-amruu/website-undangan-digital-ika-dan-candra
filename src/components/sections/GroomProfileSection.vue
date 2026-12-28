<script setup lang="ts">
import { computed } from 'vue'
import { Instagram } from 'lucide-vue-next'
import type { CoupleProfile } from '@/data/wedding'
import { formatIndonesianTypography, splitNameWithTitle } from '@/utils/typography'
import JawaCard from '@/components/ui/JawaCard.vue'
import GebyokArchFrameSvg from '@/assets/ornaments/GebyokArchFrameSvg.vue'

const props = defineProps<{
  groom: CoupleProfile
}>()

const nameParts = computed(() => splitNameWithTitle(props.groom.fullName, props.groom.title))
const fatherDisplay = computed(() => formatIndonesianTypography(props.groom.fatherName))
const motherDisplay = computed(() => formatIndonesianTypography(props.groom.motherName))
const addressDisplay = computed(() => formatIndonesianTypography(props.groom.address))
</script>

<template>
  <section id="groom" class="relative z-20 px-4 py-8 sm:py-10">
    <div class="mx-auto max-w-xl" data-reveal data-reveal-delay="1">
      <JawaCard>
        <div class="flex flex-col items-center text-center">
          <span
            class="jawa-font-regal rounded-full border border-[#E8A69E] bg-[#FBE9E6] px-4 py-1 text-[11px] font-semibold tracking-[0.22em] text-[#8E1B2B] uppercase"
          >
            {{ groom.roleLabel }}
          </span>

          <div class="mt-5 flex flex-col items-center">
            <GebyokArchFrameSvg class-name="w-48 h-9 text-[#B98F54] -mb-2.5" />
            <div
              class="w-52 overflow-hidden rounded-t-[7rem] rounded-b-2xl border-2 border-[#B98F54]/65 bg-[#EDE0CC] p-1.5 shadow-md transition duration-500 group-hover/card:border-[#D4B078] sm:w-60"
            >
              <img
                :src="groom.photo"
                :alt="groom.photoAlt"
                loading="lazy"
                class="aspect-[4/5] w-full rounded-t-[6.4rem] rounded-b-xl object-cover transition duration-700 group-hover/card:scale-[1.03]"
              />
            </div>
          </div>

          <h3
            v-if="groom.fullName?.trim()"
            class="jawa-font-display jawa-text-balance mt-6 text-[clamp(1.625rem,5.8vw,2.35rem)] leading-[1.2] font-semibold text-[#420C1B]"
          >
            <template v-if="nameParts.leading">{{ nameParts.leading }} </template><span class="whitespace-nowrap">{{ nameParts.boundTail }}</span>
          </h3>

          <template v-if="fatherDisplay || motherDisplay">
            <p v-if="groom.childOrder?.trim()" class="mt-3 text-sm text-[#5D303A]">
              {{ groom.childOrder.trim() }}
            </p>
            <p class="jawa-text-pretty mt-1 text-sm font-semibold text-[#2B1016] sm:text-base">
              <span v-if="fatherDisplay" class="inline-block">{{ fatherDisplay }}</span>
              <span v-if="fatherDisplay && motherDisplay"> &amp; </span>
              <span v-if="motherDisplay" class="inline-block">{{ motherDisplay }}</span>
            </p>
          </template>

          <p
            v-if="addressDisplay"
            class="jawa-text-pretty mt-2.5 max-w-md text-xs leading-relaxed text-[#5D303A] sm:text-sm"
          >
            {{ addressDisplay }}
          </p>

          <a
            :href="groom.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="jawa-btn-secondary mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
          >
            <Instagram class="h-3.5 w-3.5 text-[#8E1B2B]" />
            <span>{{ groom.instagramHandle }}</span>
          </a>
        </div>
      </JawaCard>
    </div>
  </section>
</template>
