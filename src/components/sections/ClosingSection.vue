<script setup lang="ts">
import { MessageCircle, Music2 } from 'lucide-vue-next'
import type { ClosingData } from '@/data/wedding'
import BatikDividerSvg from '@/assets/ornaments/BatikDividerSvg.vue'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'
import GebyokArchFrameSvg from '@/assets/ornaments/GebyokArchFrameSvg.vue'

defineProps<{
  closing: ClosingData
}>()
</script>

<template>
  <footer
    id="closing"
    class="jawa-batik-dark relative z-20 mt-8 px-4 pt-16 pb-24 text-center text-[#FCF8F2] sm:pt-20 sm:pb-24"
  >
    <div class="mx-auto max-w-2xl" data-reveal>
      <div class="mx-auto mb-8 flex max-w-md flex-col items-center">
        <GebyokArchFrameSvg class-name="w-56 h-10 text-[#D4B078] -mb-2.5" />
        <div class="w-full overflow-hidden rounded-2xl border-2 border-[#D4B078]/60 bg-[#290710] p-1.5 shadow-2xl">
          <img
            :src="closing.photo"
            :alt="closing.photoAlt"
            loading="lazy"
            class="aspect-[3/2] w-full rounded-xl object-cover"
          />
        </div>
      </div>

      <GununganSvg class-name="jawa-animate-float mx-auto w-14 h-20 text-[#D4B078]" />

      <p class="jawa-font-regal mt-4 text-[11px] font-semibold tracking-[0.28em] text-[#F3CFC9] uppercase">
        {{ closing.happyFamilyLabel }}
      </p>

      <h2
        v-if="closing.coupleDisplayName?.trim()"
        class="jawa-font-display jawa-text-balance mt-2 text-[clamp(2.125rem,7vw,3.125rem)] leading-[1.1] font-semibold text-[#FCF8F2]"
      >
        {{ closing.coupleDisplayName.trim() }}
      </h2>

      <div class="mt-3 flex justify-center text-[#D4B078]">
        <BatikDividerSvg class-name="w-48 h-6" />
      </div>

      <p class="jawa-text-pretty mt-5 text-[clamp(0.875rem,2.6vw,1rem)] leading-relaxed text-[#F7EFE2]">
        {{ closing.thankYouCaption }}
      </p>

      <div class="mt-8 inline-flex flex-col items-center gap-2 rounded-2xl border border-[#D4B078]/40 bg-[#290710]/65 px-6 py-4">
        <p class="jawa-font-regal text-[11px] tracking-[0.2em] text-[#F3CFC9] uppercase">Kontak yang Dapat Dihubungi</p>
        <p class="text-sm font-semibold text-[#FCF8F2]">{{ closing.contactName }}</p>
        <a
          :href="closing.contactWhatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="jawa-btn-primary mt-1 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
        >
          <MessageCircle class="h-3.5 w-3.5 text-[#EBD1A4]" />
          <span>{{ closing.contactPhone }}</span>
        </a>
      </div>

      <div class="mt-10 flex flex-col items-center gap-1.5 text-xs tracking-wider text-[#F3CFC9]/90">
        <p
          v-if="closing.musicCreditText"
          class="inline-flex items-center gap-1.5 text-[11px] tracking-wide text-[#EBD1A4]/90"
        >
          <Music2 class="h-3.5 w-3.5 shrink-0 text-[#D4B078]" aria-hidden="true" />
          <span>{{ closing.musicCreditText }}</span>
        </p>
        <p>{{ closing.creditText }}</p>
      </div>
    </div>
  </footer>
</template>
