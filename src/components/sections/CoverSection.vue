<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { MailOpen } from 'lucide-vue-next'
import type { CoverData } from '@/data/wedding'
import GununganSvg from '@/assets/ornaments/GununganSvg.vue'
import WayangSiluetSvg from '@/assets/ornaments/WayangSiluetSvg.vue'
import BatikDividerSvg from '@/assets/ornaments/BatikDividerSvg.vue'
import CornerFrameSvg from '@/assets/ornaments/CornerFrameSvg.vue'
import GebyokArchFrameSvg from '@/assets/ornaments/GebyokArchFrameSvg.vue'

defineProps<{
  cover: CoverData
  guestName: string
}>()

const emit = defineEmits<{
  openStart: []
  openComplete: []
}>()

const isOpening = ref(false)
const pointerX = ref(0)
const pointerY = ref(0)
const reducedMotion = ref(false)
let openTimer: number | null = null

const particles = [
  { id: 1, left: '8%', size: 'w-1.5 h-1.5', duration: '15s', delay: '-2s' },
  { id: 2, left: '19%', size: 'w-2 h-2', duration: '19s', delay: '-7s' },
  { id: 3, left: '32%', size: 'w-1 h-1', duration: '13s', delay: '-4s' },
  { id: 4, left: '48%', size: 'w-1.5 h-1.5', duration: '17s', delay: '-11s' },
  { id: 5, left: '63%', size: 'w-2 h-2', duration: '21s', delay: '-5s' },
  { id: 6, left: '76%', size: 'w-1.5 h-1.5', duration: '16s', delay: '-9s' },
  { id: 7, left: '89%', size: 'w-1 h-1', duration: '14s', delay: '-3s' },
]

const handlePointerMove = (event: PointerEvent) => {
  if (reducedMotion.value || isOpening.value) return
  const width = window.innerWidth || 1
  const height = window.innerHeight || 1
  pointerX.value = (event.clientX / width - 0.5) * 2
  pointerY.value = (event.clientY / height - 0.5) * 2
}

const backLayerStyle = computed(() => {
  if (reducedMotion.value) return {}
  return {
    transform: `translate3d(${(pointerX.value * -8).toFixed(1)}px, ${(pointerY.value * -6).toFixed(1)}px, 0)`,
  }
})

const midLayerStyle = computed(() => {
  if (reducedMotion.value) return {}
  return {
    transform: `translate3d(${(pointerX.value * -14).toFixed(1)}px, ${(pointerY.value * -10).toFixed(1)}px, 0)`,
  }
})

const leftWayangStyle = computed(() => {
  if (reducedMotion.value) return {}
  return {
    transform: `translate3d(${(pointerX.value * -22).toFixed(1)}px, ${(pointerY.value * -14).toFixed(1)}px, 0)`,
  }
})

const rightWayangStyle = computed(() => {
  if (reducedMotion.value) return {}
  return {
    transform: `translate3d(${(pointerX.value * 22).toFixed(1)}px, ${(pointerY.value * -14).toFixed(1)}px, 0)`,
  }
})

const triggerOpen = () => {
  if (isOpening.value) return
  isOpening.value = true
  emit('openStart')

  const durationMs = reducedMotion.value ? 180 : 1350
  openTimer = window.setTimeout(() => {
    emit('openComplete')
  }, durationMs)
}

onMounted(() => {
  if (typeof window === 'undefined') return
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

onUnmounted(() => {
  if (openTimer !== null) {
    window.clearTimeout(openTimer)
  }
})
</script>

<template>
  <section
    id="cover"
    class="fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-center overflow-hidden text-[#FCF8F2]"
    aria-label="Sampul Undangan"
    @pointermove="handlePointerMove"
  >
    <!-- TIRAI KIRI (Membuka ke kiri secara slow-motion) -->
    <div
      class="jawa-batik-dark pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#D4B078]/25 transition-transform duration-[1350ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
      :class="isOpening ? '-translate-x-full' : 'translate-x-0'"
    >
      <div class="absolute inset-0 bg-gradient-to-r from-[#290710]/90 via-[#420C1B]/75 to-[#290710]/65" />
    </div>

    <!-- TIRAI KANAN (Membuka ke kanan secara slow-motion) -->
    <div
      class="jawa-batik-dark pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#D4B078]/25 transition-transform duration-[1350ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
      :class="isOpening ? 'translate-x-full' : 'translate-x-0'"
    >
      <div class="absolute inset-0 bg-gradient-to-l from-[#290710]/90 via-[#420C1B]/75 to-[#290710]/65" />
    </div>

    <!-- LAYER LATAR: Foto samar + Cahaya Kelir Champagne-Gold + Partikel Debu Emas -->
    <div
      class="pointer-events-none absolute inset-0 transition-opacity duration-[1100ms] ease-out"
      :class="isOpening ? 'opacity-0' : 'opacity-100'"
    >
      <div
        class="absolute -inset-6 bg-cover bg-center opacity-18 transition-transform duration-700 ease-out will-change-transform"
        :style="[backLayerStyle, { backgroundImage: `url(${cover.coverImage})` }]"
      />
      <!-- Cahaya Kelir Wayang -->
      <div
        class="jawa-animate-kelir absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#EBD1A4]/26 via-[#D4B078]/10 to-transparent blur-2xl"
      />
      <!-- Partikel Kelopak Melati / Debu Emas Melayang Pelan -->
      <span
        v-for="p in particles"
        :key="p.id"
        class="jawa-animate-dust absolute bottom-0 rounded-full bg-[#EBD1A4]/75 shadow-[0_0_8px_rgba(235,209,164,0.85)]"
        :class="p.size"
        :style="{
          left: p.left,
          '--dust-duration': p.duration,
          '--dust-delay': p.delay,
        }"
      />
    </div>

    <!-- LAYER DEPAN: Sepasang Wayang Kulit Jawa (Kiri & Kanan) -->
    <div
      class="pointer-events-none absolute -left-8 bottom-0 z-20 transition-all duration-[1350ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:left-2 lg:left-10"
      :class="isOpening ? '-translate-x-[120%] opacity-0' : 'translate-x-0 opacity-90'"
    >
      <div class="transition-transform duration-500 ease-out" :style="leftWayangStyle">
        <WayangSiluetSvg
          side="left"
          class-name="jawa-animate-wayang-left w-36 h-56 sm:w-48 sm:h-72 lg:w-60 lg:h-96 text-[#D4B078] drop-shadow-[0_0_18px_rgba(235,209,164,0.32)]"
        />
      </div>
    </div>

    <div
      class="pointer-events-none absolute -right-8 bottom-0 z-20 transition-all duration-[1350ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:right-2 lg:right-10"
      :class="isOpening ? 'translate-x-[120%] opacity-0' : 'translate-x-0 opacity-90'"
    >
      <div class="transition-transform duration-500 ease-out" :style="rightWayangStyle">
        <WayangSiluetSvg
          side="right"
          class-name="jawa-animate-wayang-right w-36 h-56 sm:w-48 sm:h-72 lg:w-60 lg:h-96 text-[#D4B078] drop-shadow-[0_0_18px_rgba(235,209,164,0.32)]"
        />
      </div>
    </div>

    <!-- LAYER TENGAH: Gunungan Besar + Kartu Gebyok Cover -->
    <div
      class="relative z-30 flex max-h-dvh w-full items-center justify-center overflow-y-auto px-4 py-6 transition-all duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
      :class="isOpening ? 'scale-110 opacity-0' : 'scale-100 opacity-100'"
    >
      <!-- Gunungan Besar di Belakang Kartu -->
      <div
        class="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-out"
        :style="midLayerStyle"
      >
        <GununganSvg
          class-name="jawa-animate-float w-[22rem] h-[32rem] sm:w-[28rem] sm:h-[40rem] text-[#D4B078]/20 drop-shadow-[0_0_24px_rgba(212,176,120,0.18)]"
        />
      </div>

      <div
        class="jawa-card-dark relative mx-auto flex w-full max-w-md flex-col items-center rounded-3xl px-6 py-7 text-center backdrop-blur-xs sm:px-9 sm:py-9"
      >
        <CornerFrameSvg
          position="top-left"
          class-name="pointer-events-none absolute top-3 left-3 w-9 h-9 text-[#D4B078]/80"
        />
        <CornerFrameSvg
          position="top-right"
          class-name="pointer-events-none absolute top-3 right-3 w-9 h-9 text-[#D4B078]/80"
        />
        <CornerFrameSvg
          position="bottom-left"
          class-name="pointer-events-none absolute bottom-3 left-3 w-9 h-9 text-[#D4B078]/80"
        />
        <CornerFrameSvg
          position="bottom-right"
          class-name="pointer-events-none absolute bottom-3 right-3 w-9 h-9 text-[#D4B078]/80"
        />

        <!-- Bingkai Gebyok / Joglo Melengkung untuk Foto Cover -->
        <div class="relative flex flex-col items-center">
          <GebyokArchFrameSvg class-name="w-44 h-9 text-[#D4B078] -mb-2.5" />
          <div
            class="w-32 overflow-hidden rounded-t-[5.5rem] rounded-b-xl border-2 border-[#D4B078]/75 bg-[#290710] p-1 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.75)] sm:w-36"
          >
            <img
              :src="cover.coverImage"
              :alt="`Sampul ${cover.brideNickname} dan ${cover.groomNickname}`"
              class="aspect-[3/4] w-full rounded-t-[5rem] rounded-b-lg object-cover"
            />
          </div>
        </div>

        <p class="jawa-font-regal mt-4 text-[11px] font-semibold tracking-[0.28em] text-[#F3CFC9] uppercase">
          {{ cover.subtitle }}
        </p>

        <h1 class="jawa-font-display mt-1.5 text-4xl font-semibold tracking-wide text-[#FCF8F2] sm:text-5xl">
          {{ cover.brideNickname }}
          <span class="jawa-font-script mx-1 text-3xl text-[#E8A69E] sm:text-4xl">&amp;</span>
          {{ cover.groomNickname }}
        </h1>

        <BatikDividerSvg class-name="mt-2.5 w-44 h-6 text-[#D4B078]" />

        <p class="mt-1.5 text-xs font-medium tracking-[0.16em] text-[#F7EFE2] uppercase sm:text-sm">
          {{ cover.eventDateDisplay }}
        </p>

        <div
          class="mt-5 w-full rounded-2xl border border-[#D4B078]/35 bg-[#290710]/65 px-5 py-3.5"
        >
          <p class="text-[11px] tracking-[0.2em] text-[#F3CFC9] uppercase">Kepada Yth.</p>
          <p class="mt-1 text-base font-semibold text-[#FCF8F2] break-words sm:text-lg">
            {{ guestName }}
          </p>
        </div>

        <button
          type="button"
          :disabled="isOpening"
          class="jawa-btn-primary mt-6 inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide shadow-lg cursor-pointer disabled:pointer-events-none"
          @click="triggerOpen"
        >
          <MailOpen class="h-4 w-4 text-[#EBD1A4]" />
          <span>{{ cover.openButtonLabel }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
