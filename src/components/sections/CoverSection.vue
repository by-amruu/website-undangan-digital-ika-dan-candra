<script setup lang="ts">
import { MailOpen } from 'lucide-vue-next'
import type { CoverData } from '@/data/wedding'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'
import BatikDividerSvg from '@/assets/ornaments/BatikDividerSvg.vue'
import CornerFrameSvg from '@/assets/ornaments/CornerFrameSvg.vue'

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
    class="jawa-batik-dark fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-center overflow-y-auto px-4 py-8 text-[#FCF8F2]"
    aria-label="Sampul Undangan"
  >
    <!-- Latar foto sampul dengan overlay burgundy pekat agar kontras tinggi -->
    <div
      class="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
      :style="{ backgroundImage: `url(${cover.coverImage})` }"
    />
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#330A15]/90 via-[#4A1020]/82 to-[#330A15]/95"
    />

    <div
      class="jawa-card-dark relative z-10 mx-auto flex w-full max-w-md flex-col items-center rounded-3xl px-6 py-10 text-center sm:px-10 sm:py-12"
    >
      <CornerFrameSvg
        position="top-left"
        class-name="pointer-events-none absolute top-3 left-3 w-9 h-9 text-[#CFA970]/75"
      />
      <CornerFrameSvg
        position="top-right"
        class-name="pointer-events-none absolute top-3 right-3 w-9 h-9 text-[#CFA970]/75"
      />
      <CornerFrameSvg
        position="bottom-left"
        class-name="pointer-events-none absolute bottom-3 left-3 w-9 h-9 text-[#CFA970]/75"
      />
      <CornerFrameSvg
        position="bottom-right"
        class-name="pointer-events-none absolute bottom-3 right-3 w-9 h-9 text-[#CFA970]/75"
      />

      <GununganSvg class-name="jawa-animate-float w-16 h-24 text-[#CFA970]" />

      <p class="mt-4 text-xs font-semibold tracking-[0.28em] text-[#F3CFC9] uppercase">
        {{ cover.subtitle }}
      </p>

      <h1 class="jawa-font-display mt-2 text-5xl font-semibold tracking-wide text-[#FCF8F2] sm:text-6xl">
        {{ cover.brideNickname }}
        <span class="mx-1 text-[#E8A69E] italic">&amp;</span>
        {{ cover.groomNickname }}
      </h1>

      <BatikDividerSvg class-name="mt-3 w-44 h-6 text-[#CFA970]" />

      <p class="mt-2 text-sm font-medium tracking-wider text-[#F7EFE2]">
        {{ cover.eventDateDisplay }}
      </p>

      <div
        class="mt-7 w-full rounded-2xl border border-[#CFA970]/35 bg-[#330A15]/60 px-5 py-4"
      >
        <p class="text-xs tracking-[0.18em] text-[#F3CFC9] uppercase">Kepada Yth.</p>
        <p class="mt-1.5 text-lg font-semibold text-[#FCF8F2] break-words">
          {{ guestName }}
        </p>
      </div>

      <button
        type="button"
        class="jawa-btn-primary mt-7 inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide shadow-lg cursor-pointer"
        @click="$emit('open')"
      >
        <MailOpen class="h-4 w-4 text-[#F3CFC9]" />
        <span>{{ cover.openButtonLabel }}</span>
      </button>
    </div>
  </section>
</template>
