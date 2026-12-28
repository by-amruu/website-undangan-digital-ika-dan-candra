<script setup lang="ts">
import { computed } from 'vue'
import { MailOpen } from 'lucide-vue-next'
import type { CoverData } from '@/data/wedding'
import BatikDividerSvg from '@/assets/ornaments/BatikDividerSvg.vue'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'
import WayangSiluetSvg from '@/assets/ornaments/WayangSiluetSvg.vue'

const props = defineProps<{
  cover: CoverData
  guestName: string
}>()

defineEmits<{
  open: []
}>()

const brideName = computed(() => props.cover.brideNickname?.trim() || '')
const groomName = computed(() => props.cover.groomNickname?.trim() || '')
const hasCoupleNames = computed(() => Boolean(brideName.value || groomName.value))

const particles = [
  { id: 1, left: '10%', size: 'w-1.5 h-1.5', duration: '15s', delay: '-2s' },
  { id: 2, left: '24%', size: 'w-2 h-2', duration: '19s', delay: '-7s' },
  { id: 3, left: '42%', size: 'w-1 h-1', duration: '14s', delay: '-4s' },
  { id: 4, left: '62%', size: 'w-1.5 h-1.5', duration: '17s', delay: '-10s' },
  { id: 5, left: '78%', size: 'w-2 h-2', duration: '21s', delay: '-5s' },
  { id: 6, left: '90%', size: 'w-1 h-1', duration: '16s', delay: '-8s' },
]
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
      :alt="`Sampul ${brideName || 'Mempelai'}${brideName && groomName ? ' dan ' : ''}${groomName}`"
      class="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
    />

    <!-- Gradasi Burgundy Velvet agar teks terbaca jelas -->
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#290710] via-[#420C1B]/58 to-[#290710]/38"
    />

    <!-- Motion Grafis Intro: Pencahayaan Dinamis (Lens Flare) & Cahaya Bernapas -->
    <div
      class="jawa-flare-sweep pointer-events-none absolute -top-20 left-1/2 h-[26rem] w-[38rem] -translate-x-1/2 rounded-full bg-radial from-[#FFF2D1]/32 via-[#D4B078]/14 to-transparent blur-3xl"
      aria-hidden="true"
    />
    <div
      class="jawa-animate-kelir pointer-events-none absolute top-1/3 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#EBD1A4]/18 via-transparent to-transparent blur-2xl"
      aria-hidden="true"
    />

    <!-- Bingkai Emas Tipis Ber-shimmer di Tepi Layar -->
    <div
      class="pointer-events-none absolute inset-3 rounded-3xl border border-[#EBD1A4]/25 sm:inset-5"
      aria-hidden="true"
    />

    <!-- Siluet Wayang Melayang Lembut di Tepi Kiri & Kanan -->
    <div
      class="jawa-dof-bg pointer-events-none absolute -left-8 bottom-16 opacity-35 sm:left-2"
      aria-hidden="true"
    >
      <WayangSiluetSvg side="left" class-name="jawa-animate-wayang-left w-28 h-44 sm:w-36 sm:h-56" />
    </div>
    <div
      class="jawa-dof-bg pointer-events-none absolute -right-8 bottom-16 opacity-35 sm:right-2"
      aria-hidden="true"
    >
      <WayangSiluetSvg side="right" class-name="jawa-animate-wayang-right w-28 h-44 sm:w-36 sm:h-56" />
    </div>

    <!-- Partikel Debu Emas / Kelopak Melati Melayang Pelan -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span
        v-for="p in particles"
        :key="p.id"
        class="jawa-animate-dust absolute bottom-0 rounded-full bg-[#EBD1A4]/75"
        :class="p.size"
        :style="{
          left: p.left,
          '--dust-duration': p.duration,
          '--dust-delay': p.delay,
        }"
      />
    </div>

    <!-- Konten Sampul -->
    <div class="relative z-10 mx-auto flex w-full max-w-md flex-col items-center px-6 pt-12 pb-10 text-center sm:pb-14">
      <GununganSvg tone="gold" class-name="jawa-animate-float mb-3 w-11 h-16" />

      <p class="jawa-font-regal text-[11px] font-semibold tracking-[0.3em] text-[#F3CFC9] uppercase">
        {{ cover.subtitle }}
      </p>

      <h1
        v-if="hasCoupleNames"
        class="jawa-font-display jawa-text-balance mt-2 text-[clamp(2.5rem,9vw,3.75rem)] leading-[1.1] font-semibold tracking-wide text-[#FCF8F2] drop-shadow-sm"
      >
        <span v-if="brideName">{{ brideName }}</span>
        <span
          v-if="brideName && groomName"
          class="jawa-font-script mx-1.5 text-[clamp(2rem,7vw,3rem)] text-[#E8A69E]"
        >&amp;</span>
        <span v-if="groomName">{{ groomName }}</span>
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
