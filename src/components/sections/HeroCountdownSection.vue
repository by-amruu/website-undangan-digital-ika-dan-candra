<script setup lang="ts">
import type { CoverData, HeroData } from '@/data/wedding'
import BatikDividerSvg from '@/assets/ornaments/BatikDividerSvg.vue'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'
import GebyokArchFrameSvg from '@/assets/ornaments/GebyokArchFrameSvg.vue'
import CornerFrameSvg from '@/assets/ornaments/CornerFrameSvg.vue'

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
    class="relative overflow-hidden bg-gradient-to-b from-[#420C1B] via-[#5C1528] to-[#FCF8F2] px-4 pt-14 pb-16 sm:pt-20 sm:pb-24"
  >
    <div class="relative z-20 mx-auto max-w-4xl" data-reveal>
      <div class="jawa-card-dark jawa-card-interactive relative overflow-hidden rounded-3xl p-6 text-center sm:p-10">
        <CornerFrameSvg
          position="top-left"
          class-name="pointer-events-none absolute top-3 left-3 w-9 h-9 text-[#D4B078]/75"
        />
        <CornerFrameSvg
          position="top-right"
          class-name="pointer-events-none absolute top-3 right-3 w-9 h-9 text-[#D4B078]/75"
        />
        <CornerFrameSvg
          position="bottom-left"
          class-name="pointer-events-none absolute bottom-3 left-3 w-9 h-9 text-[#D4B078]/75"
        />
        <CornerFrameSvg
          position="bottom-right"
          class-name="pointer-events-none absolute bottom-3 right-3 w-9 h-9 text-[#D4B078]/75"
        />

        <div class="grid items-center gap-8 md:grid-cols-2 md:text-left">
          <!-- Bingkai Foto Utama dengan Mahkota Gebyok -->
          <div class="mx-auto flex w-full max-w-xs flex-col items-center sm:max-w-sm">
            <GebyokArchFrameSvg class-name="w-56 h-11 text-[#D4B078] -mb-3" />
            <div
              class="w-full overflow-hidden rounded-t-[10rem] rounded-b-2xl border-2 border-[#D4B078]/70 bg-[#290710] p-2 shadow-2xl"
            >
              <img
                :src="hero.heroImage"
                :alt="`Foto Utama ${cover.brideNickname} dan ${cover.groomNickname}`"
                class="aspect-[3/4] w-full rounded-t-[9.2rem] rounded-b-xl object-cover transition duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

          <!-- Teks & Countdown Hidup -->
          <div class="flex flex-col items-center md:items-start">
            <GununganSvg class-name="jawa-animate-float w-12 h-18 text-[#D4B078] mb-2" />
            <p class="jawa-font-regal text-[11px] font-semibold tracking-[0.28em] text-[#F3CFC9] uppercase">
              {{ hero.tagline }}
            </p>
            <h2 class="jawa-font-display mt-2 text-4xl font-semibold text-[#FCF8F2] sm:text-5xl">
              {{ cover.brideNickname }}
              <span class="jawa-font-script mx-1 text-3xl text-[#E8A69E] sm:text-4xl">&amp;</span>
              {{ cover.groomNickname }}
            </h2>
            <p class="mt-2 text-sm font-medium tracking-wider text-[#F7EFE2]">
              {{ cover.eventDateDisplay }}
            </p>

            <BatikDividerSvg class-name="my-4 w-44 h-6 text-[#D4B078]" />

            <p class="jawa-font-regal text-[11px] font-semibold tracking-[0.22em] text-[#F3CFC9] uppercase">
              {{ statusLabel }}
            </p>

            <div class="mt-4 grid w-full max-w-sm grid-cols-4 gap-2.5">
              <div
                class="rounded-xl border border-[#D4B078]/45 bg-[#290710]/80 px-2 py-3 text-center shadow-inner"
              >
                <p :key="`d-${days}`" class="jawa-font-display jawa-digit-pop text-2xl font-bold text-[#FCF8F2] sm:text-3xl">
                  {{ days }}
                </p>
                <p class="mt-0.5 text-[11px] tracking-wider text-[#F3CFC9] uppercase">Hari</p>
              </div>
              <div
                class="rounded-xl border border-[#D4B078]/45 bg-[#290710]/80 px-2 py-3 text-center shadow-inner"
              >
                <p :key="`h-${hours}`" class="jawa-font-display jawa-digit-pop text-2xl font-bold text-[#FCF8F2] sm:text-3xl">
                  {{ String(hours).padStart(2, '0') }}
                </p>
                <p class="mt-0.5 text-[11px] tracking-wider text-[#F3CFC9] uppercase">Jam</p>
              </div>
              <div
                class="rounded-xl border border-[#D4B078]/45 bg-[#290710]/80 px-2 py-3 text-center shadow-inner"
              >
                <p :key="`m-${minutes}`" class="jawa-font-display jawa-digit-pop text-2xl font-bold text-[#FCF8F2] sm:text-3xl">
                  {{ String(minutes).padStart(2, '0') }}
                </p>
                <p class="mt-0.5 text-[11px] tracking-wider text-[#F3CFC9] uppercase">Menit</p>
              </div>
              <div
                class="rounded-xl border border-[#D4B078]/55 bg-[#290710]/85 px-2 py-3 text-center shadow-inner"
              >
                <p :key="`s-${seconds}`" class="jawa-font-display jawa-digit-pop text-2xl font-bold text-[#EBD1A4] sm:text-3xl">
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
