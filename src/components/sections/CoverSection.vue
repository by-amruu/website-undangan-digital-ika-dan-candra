<script setup lang="ts">
import { MailOpen } from 'lucide-vue-next'
import type { CoverData } from '@/data/wedding'
import BatikDividerSvg from '@/assets/ornaments/BatikDividerSvg.vue'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'

defineProps<{
  cover: CoverData
  guestName: string
}>()

defineEmits<{
  open: []
}>()
</script>

<template>
  <section
    id="cover"
    class="fixed inset-0 z-50 flex min-h-dvh w-full flex-col justify-end overflow-hidden bg-[#290710] text-[#FCF8F2]"
    aria-label="Sampul Undangan"
  >
    <!-- Foto Mempelai Layar Penuh -->
    <img
      :src="cover.coverImage"
      :alt="`Sampul ${cover.brideNickname} dan ${cover.groomNickname}`"
      class="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
    />

    <!-- Gradasi Burgundy Velvet agar teks terbaca jelas -->
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#290710] via-[#420C1B]/58 to-[#290710]/35"
    />

    <!-- Konten Sampul -->
    <div class="relative z-10 mx-auto flex w-full max-w-md flex-col items-center px-6 pt-12 pb-10 text-center sm:pb-14">
      <GununganSvg class-name="jawa-animate-float mb-3 w-11 h-16 text-[#EBD1A4]/90 drop-shadow-md" />

      <p class="jawa-font-regal text-[11px] font-semibold tracking-[0.3em] text-[#F3CFC9] uppercase">
        {{ cover.subtitle }}
      </p>

      <h1 class="jawa-font-display mt-2 text-5xl font-semibold tracking-wide text-[#FCF8F2] drop-shadow-sm sm:text-6xl">
        {{ cover.brideNickname }}
        <span class="jawa-font-script mx-1 text-4xl text-[#E8A69E] sm:text-5xl">&amp;</span>
        {{ cover.groomNickname }}
      </h1>

      <BatikDividerSvg class-name="mt-3 w-44 h-6 text-[#D4B078]" />

      <p class="mt-1.5 text-xs font-medium tracking-[0.18em] text-[#F7EFE2] uppercase sm:text-sm">
        {{ cover.eventDateDisplay }}
      </p>

      <div
        class="mt-6 w-full rounded-2xl border border-[#D4B078]/45 bg-[#290710]/70 px-5 py-3.5 backdrop-blur-xs"
      >
        <p class="text-[11px] tracking-[0.2em] text-[#F3CFC9] uppercase">Kepada Yth.</p>
        <p class="mt-1 text-base font-semibold text-[#FCF8F2] break-words sm:text-lg">
          {{ guestName }}
        </p>
      </div>

      <button
        type="button"
        class="jawa-btn-primary mt-6 inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide shadow-xl cursor-pointer"
        @click="$emit('open')"
      >
        <MailOpen class="h-4 w-4 text-[#EBD1A4]" />
        <span>{{ cover.openButtonLabel }}</span>
      </button>
    </div>
  </section>
</template>
