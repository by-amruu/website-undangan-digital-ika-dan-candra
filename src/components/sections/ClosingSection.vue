<script setup lang="ts">
import { MessageCircle } from 'lucide-vue-next'
import type { ClosingData } from '@/data/wedding'
import BatikDividerSvg from '@/assets/ornaments/BatikDividerSvg.vue'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'

defineProps<{
  closing: ClosingData
}>()
</script>

<template>
  <footer
    id="closing"
    class="jawa-batik-dark relative z-20 mt-8 px-4 pt-16 pb-24 text-center text-[#FCF8F2] sm:pt-20 sm:pb-24"
  >
    <div class="mx-auto max-w-2xl">
      <div class="mx-auto mb-8 max-w-md overflow-hidden rounded-2xl border-2 border-[#CFA970]/50 bg-[#330A15] p-1.5 shadow-xl">
        <img
          :src="closing.photo"
          :alt="closing.photoAlt"
          loading="lazy"
          class="aspect-[3/2] w-full rounded-xl object-cover"
        />
      </div>

      <GununganSvg class-name="mx-auto w-12 h-18 text-[#CFA970]" />

      <p class="mt-4 text-xs font-semibold tracking-[0.26em] text-[#F3CFC9] uppercase">
        {{ closing.happyFamilyLabel }}
      </p>

      <h2 class="jawa-font-display mt-2 text-4xl font-semibold text-[#FCF8F2] sm:text-5xl">
        {{ closing.coupleDisplayName }}
      </h2>

      <div class="mt-3 flex justify-center text-[#CFA970]">
        <BatikDividerSvg class-name="w-44 h-6" />
      </div>

      <p class="mt-5 text-sm leading-relaxed text-[#F7EFE2] sm:text-base">
        {{ closing.thankYouCaption }}
      </p>

      <div class="mt-8 inline-flex flex-col items-center gap-2 rounded-2xl border border-[#CFA970]/35 bg-[#330A15]/60 px-6 py-4">
        <p class="text-xs tracking-[0.18em] text-[#F3CFC9] uppercase">Kontak yang Dapat Dihubungi</p>
        <p class="text-sm font-semibold text-[#FCF8F2]">{{ closing.contactName }}</p>
        <a
          :href="closing.contactWhatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-1 inline-flex items-center gap-2 rounded-full border border-[#CFA970]/60 bg-[#8E1B2B] px-4 py-2 text-xs font-semibold text-[#FCF8F2] transition hover:bg-[#A82436]"
        >
          <MessageCircle class="h-3.5 w-3.5" />
          <span>{{ closing.contactPhone }}</span>
        </a>
      </div>

      <p class="mt-10 text-xs tracking-wider text-[#F3CFC9]/90">
        {{ closing.creditText }}
      </p>
    </div>
  </footer>
</template>
