<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'
import WayangSiluetSvg from '@/assets/ornaments/WayangSiluetSvg.vue'
import JawaFloralClusterSvg from '@/assets/ornaments/JawaFloralClusterSvg.vue'

const emit = defineEmits<{
  heroReveal: []
  complete: []
}>()

// Fase sekuens: 'idle' -> 'stacking' (0-1.7s) -> 'splitting' (1.7-2.5s) -> 'zooming' (2.5-3.6s)
const phase = ref<'idle' | 'stacking' | 'splitting' | 'zooming'>('idle')
const timers: number[] = []

const schedule = (fn: () => void, ms: number) => {
  timers.push(window.setTimeout(fn, ms))
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    phase.value = 'zooming'
    emit('heroReveal')
    schedule(() => emit('complete'), 260)
    return
  }

  // Mulai menumpuk bunga & wayang secara slow-motion
  schedule(() => {
    phase.value = 'stacking'
  }, 60)

  // Belah dua Gunungan di tengah ke kiri & kanan
  schedule(() => {
    phase.value = 'splitting'
  }, 1750)

  // Seluruh bingkai Gunungan berlapis zoom-in melewati layar sambil memudar, membuka Hero
  schedule(() => {
    phase.value = 'zooming'
    emit('heroReveal')
  }, 2550)

  // Selesai & unmount portal (±3.65 detik total)
  schedule(() => {
    emit('complete')
  }, 3650)
})

onUnmounted(() => {
  timers.forEach((id) => window.clearTimeout(id))
})
</script>

<template>
  <div
    class="jawa-batik-kawung-light fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
    :class="phase === 'zooming' ? 'opacity-0 pointer-events-none' : 'opacity-100'"
    aria-hidden="true"
  >
    <!-- Cahaya Hangat Champagne & Vignette -->
    <div
      class="pointer-events-none absolute inset-0 bg-radial from-[#FCF8F2]/75 via-[#F7EFE2]/45 to-[#DEC7A6]/60"
    />

    <!-- Seluruh Panggung Gunungan Portal (Zoom-In melewati layar pada fase 'zooming') -->
    <div
      class="relative flex h-full w-full items-center justify-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
      :class="phase === 'zooming' ? 'scale-[2.45]' : 'scale-100'"
    >
      <!-- LAYER 3D PAPER-CUT GUNUNGAN BERLAPIS (Bingkai Luar -> Tengah -> Dalam) -->
      <div class="relative flex items-center justify-center">
        <!-- Layer Belakang (Champagne Gold Metalik Paper-Cut) -->
        <div
          class="absolute transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          :class="phase === 'idle' ? 'scale-90 opacity-0' : 'scale-100 opacity-100'"
        >
          <GununganSvg
            tone="gold"
            class-name="w-[22rem] h-[31rem] sm:w-[27rem] sm:h-[38rem] drop-shadow-[0_18px_28px_rgba(66,12,27,0.28)]"
          />
        </div>

        <!-- Layer Tengah (Crimson Velvet Paper-Cut) -->
        <div
          class="absolute transition-all duration-[1100ms] delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          :class="phase === 'idle' ? 'scale-85 opacity-0' : 'scale-95 opacity-100'"
        >
          <GununganSvg
            tone="crimson"
            class-name="w-[18.5rem] h-[26rem] sm:w-[23rem] sm:h-[32rem] drop-shadow-[0_14px_22px_rgba(41,7,16,0.35)]"
          />
        </div>

        <!-- ISI GUNUNGAN TENGAH YANG TERBELAH DUA KE KIRI & KANAN -->
        <div class="relative h-[22rem] w-[15.5rem] sm:h-[27rem] sm:w-[19rem]">
          <!-- Cahaya Burgundy-Emas di balik belahan portal -->
          <div
            class="absolute inset-6 rounded-full bg-radial from-[#420C1B]/85 via-[#8E1B2B]/50 to-transparent blur-xl transition-opacity duration-700"
            :class="phase === 'splitting' || phase === 'zooming' ? 'opacity-100' : 'opacity-0'"
          />

          <!-- Belahan Kiri -->
          <div
            class="absolute inset-0 overflow-hidden transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style="clip-path: inset(0 50% 0 0)"
            :class="phase === 'splitting' || phase === 'zooming' ? '-translate-x-[58%]' : 'translate-x-0'"
          >
            <GununganSvg
              tone="velvet"
              class-name="h-full w-full drop-shadow-[0_10px_18px_rgba(41,7,16,0.42)]"
            />
          </div>

          <!-- Belahan Kanan -->
          <div
            class="absolute inset-0 overflow-hidden transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style="clip-path: inset(0 0 0 50%)"
            :class="phase === 'splitting' || phase === 'zooming' ? 'translate-x-[58%]' : 'translate-x-0'"
          >
            <GununganSvg
              tone="velvet"
              class-name="h-full w-full drop-shadow-[0_10px_18px_rgba(41,7,16,0.42)]"
            />
          </div>
        </div>
      </div>

      <!-- TUMPUKAN BUNGA & WAYANG JAWA BERGANTIAN (STAGGERED SLOW-MOTION) -->
      <!-- 1. Bunga & Ranting Kiri Bawah -->
      <div
        class="pointer-events-none absolute -bottom-6 -left-8 transition-all duration-[1100ms] delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:left-4"
        :class="
          phase === 'idle'
            ? '-translate-x-24 translate-y-16 opacity-0'
            : phase === 'splitting' || phase === 'zooming'
              ? '-translate-x-10 translate-y-4 opacity-95'
              : 'translate-x-0 translate-y-0 opacity-100'
        "
      >
        <JawaFloralClusterSvg side="left" class-name="w-48 h-48 sm:w-64 sm:h-64 drop-shadow-md" />
      </div>

      <!-- 2. Bunga & Ranting Kanan Bawah -->
      <div
        class="pointer-events-none absolute -bottom-6 -right-8 transition-all duration-[1100ms] delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:right-4"
        :class="
          phase === 'idle'
            ? 'translate-x-24 translate-y-16 opacity-0'
            : phase === 'splitting' || phase === 'zooming'
              ? 'translate-x-10 translate-y-4 opacity-95'
              : 'translate-x-0 translate-y-0 opacity-100'
        "
      >
        <JawaFloralClusterSvg side="right" class-name="w-48 h-48 sm:w-64 sm:h-64 drop-shadow-md" />
      </div>

      <!-- 3. Wayang Jawa Kiri -->
      <div
        class="pointer-events-none absolute -left-6 bottom-12 transition-all duration-[1200ms] delay-350 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:left-10"
        :class="
          phase === 'idle'
            ? '-translate-x-28 opacity-0'
            : phase === 'splitting' || phase === 'zooming'
              ? '-translate-x-14 opacity-90'
              : 'translate-x-0 opacity-95'
        "
      >
        <WayangSiluetSvg
          side="left"
          class-name="w-32 h-48 sm:w-44 sm:h-68 text-[#8E1B2B] drop-shadow-[0_6px_14px_rgba(66,12,27,0.28)]"
        />
      </div>

      <!-- 4. Wayang Jawa Kanan -->
      <div
        class="pointer-events-none absolute -right-6 bottom-12 transition-all duration-[1200ms] delay-450 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:right-10"
        :class="
          phase === 'idle'
            ? 'translate-x-28 opacity-0'
            : phase === 'splitting' || phase === 'zooming'
              ? 'translate-x-14 opacity-90'
              : 'translate-x-0 opacity-95'
        "
      >
        <WayangSiluetSvg
          side="right"
          class-name="w-32 h-48 sm:w-44 sm:h-68 text-[#420C1B] drop-shadow-[0_6px_14px_rgba(66,12,27,0.28)]"
        />
      </div>

      <!-- 5. Bunga & Ranting Emas Atas Kiri -->
      <div
        class="pointer-events-none absolute -top-8 -left-8 rotate-90 transition-all duration-[1150ms] delay-550 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:left-6"
        :class="phase === 'idle' ? '-translate-y-20 opacity-0' : 'translate-y-0 opacity-95'"
      >
        <JawaFloralClusterSvg side="left" class-name="w-40 h-40 sm:w-52 sm:h-52" />
      </div>

      <!-- 6. Bunga & Ranting Emas Atas Kanan -->
      <div
        class="pointer-events-none absolute -top-8 -right-8 -rotate-90 transition-all duration-[1150ms] delay-650 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:right-6"
        :class="phase === 'idle' ? '-translate-y-20 opacity-0' : 'translate-y-0 opacity-95'"
      >
        <JawaFloralClusterSvg side="right" class-name="w-40 h-40 sm:w-52 sm:h-52" />
      </div>

      <!-- 7. Ranting Emas Bawah Tengah -->
      <div
        class="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 transition-all duration-[1100ms] delay-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        :class="phase === 'idle' ? 'translate-y-16 opacity-0' : 'translate-y-0 opacity-95'"
      >
        <JawaFloralClusterSvg side="left" variant="branch" class-name="w-48 h-44 rotate-45" />
      </div>
    </div>
  </div>
</template>
