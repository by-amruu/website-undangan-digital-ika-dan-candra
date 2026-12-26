<script setup lang="ts">
import type { CoverData, HeroData } from '@/data/wedding'
import BatikDividerSvg from '@/assets/ornaments/BatikDividerSvg.vue'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'

defineProps<{
  cover: CoverData
  hero: HeroData
  days: number
  hours: number
  minutes: number
  seconds: number
  statusLabel: string
}>()
</script>

<template>
  <section
    id="hero"
    class="relative overflow-hidden bg-gradient-to-b from-[#4A1020] via-[#5F182C] to-[#FCF8F2] px-4 pt-14 pb-16 sm:pt-20 sm:pb-24"
  >
    <div class="relative z-20 mx-auto max-w-4xl">
      <div class="jawa-card-dark overflow-hidden rounded-3xl p-6 text-center sm:p-10">
        <div class="grid items-center gap-8 md:grid-cols-2 md:text-left">
          <!-- Bingkai Foto Utama -->
          <div class="mx-auto w-full max-w-xs sm:max-w-sm">
            <div
              class="overflow-hidden rounded-t-[10rem] rounded-b-2xl border-2 border-[#CFA970]/60 bg-[#330A15] p-2 shadow-xl"
            >
              <img
                :src="hero.heroImage"
                :alt="`Foto Utama ${cover.brideNickname} dan ${cover.groomNickname}`"
                class="aspect-[3/4] w-full rounded-t-[9.2rem] rounded-b-xl object-cover"
              />
            </div>
          </div>

          <!-- Teks & Countdown -->
          <div class="flex flex-col items-center md:items-start">
            <GununganSvg class-name="w-11 h-16 text-[#CFA970] mb-2" />
            <p class="text-xs font-semibold tracking-[0.26em] text-[#F3CFC9] uppercase">
              {{ hero.tagline }}
            </p>
            <h2 class="jawa-font-display mt-2 text-4xl font-semibold text-[#FCF8F2] sm:text-5xl">
              {{ cover.brideNickname }}
              <span class="text-[#E8A69E] italic">&amp;</span>
              {{ cover.groomNickname }}
            </h2>
            <p class="mt-2 text-sm font-medium text-[#F7EFE2]">
              {{ cover.eventDateDisplay }}
            </p>

            <BatikDividerSvg class-name="my-4 w-40 h-5 text-[#CFA970]" />

            <p class="text-xs font-semibold tracking-[0.2em] text-[#F3CFC9] uppercase">
              {{ statusLabel }}
            </p>

            <div class="mt-4 grid w-full max-w-sm grid-cols-4 gap-2.5">
              <div
                class="rounded-xl border border-[#CFA970]/40 bg-[#330A15]/75 px-2 py-3 text-center"
              >
                <p class="jawa-font-display text-2xl font-bold text-[#FCF8F2] sm:text-3xl">
                  {{ days }}
                </p>
                <p class="mt-0.5 text-[11px] tracking-wider text-[#F3CFC9] uppercase">Hari</p>
              </div>
              <div
                class="rounded-xl border border-[#CFA970]/40 bg-[#330A15]/75 px-2 py-3 text-center"
              >
                <p class="jawa-font-display text-2xl font-bold text-[#FCF8F2] sm:text-3xl">
                  {{ String(hours).padStart(2, '0') }}
                </p>
                <p class="mt-0.5 text-[11px] tracking-wider text-[#F3CFC9] uppercase">Jam</p>
              </div>
              <div
                class="rounded-xl border border-[#CFA970]/40 bg-[#330A15]/75 px-2 py-3 text-center"
              >
                <p class="jawa-font-display text-2xl font-bold text-[#FCF8F2] sm:text-3xl">
                  {{ String(minutes).padStart(2, '0') }}
                </p>
                <p class="mt-0.5 text-[11px] tracking-wider text-[#F3CFC9] uppercase">Menit</p>
              </div>
              <div
                class="rounded-xl border border-[#CFA970]/40 bg-[#330A15]/75 px-2 py-3 text-center"
              >
                <p class="jawa-font-display text-2xl font-bold text-[#FCF8F2] sm:text-3xl">
                  {{ String(seconds).padStart(2, '0') }}
                </p>
                <p class="mt-0.5 text-[11px] tracking-wider text-[#F3CFC9] uppercase">Detik</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
