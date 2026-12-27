<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next'
import type { GalleryPhotoItem } from '@/data/wedding'
import SectionHeading from '@/components/ui/SectionHeading.vue'

const props = defineProps<{
  photos: GalleryPhotoItem[]
}>()

const activeIndex = ref<number | null>(null)
const loadedMap = ref<Record<string, boolean>>({})

const markLoaded = (id: string) => {
  loadedMap.value[id] = true
}

const activePhoto = computed<GalleryPhotoItem | null>(() => {
  if (activeIndex.value === null) return null
  return props.photos[activeIndex.value] ?? null
})

const openLightbox = (index: number) => {
  activeIndex.value = index
}

const closeLightbox = () => {
  activeIndex.value = null
}

const showPrev = () => {
  if (activeIndex.value === null || props.photos.length === 0) return
  activeIndex.value = (activeIndex.value - 1 + props.photos.length) % props.photos.length
}

const showNext = () => {
  if (activeIndex.value === null || props.photos.length === 0) return
  activeIndex.value = (activeIndex.value + 1) % props.photos.length
}

const onKeydown = (event: KeyboardEvent) => {
  if (activeIndex.value === null) return
  if (event.key === 'Escape') {
    closeLightbox()
  } else if (event.key === 'ArrowLeft') {
    showPrev()
  } else if (event.key === 'ArrowRight') {
    showNext()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <section id="gallery" class="jawa-batik-parang-light relative z-20 px-4 py-14 sm:py-20">
    <div class="mx-auto max-w-5xl">
      <div data-reveal>
        <SectionHeading
          eyebrow="Momen Bahagia"
          title="Gallery"
          subtitle="Potret kebersamaan kami dalam sesi photobooth pre-wedding."
        />
      </div>

      <div class="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
        <figure
          v-for="(photo, index) in photos"
          :key="photo.id"
          data-reveal
          :data-reveal-delay="String((index % 3) + 1)"
          class="jawa-card jawa-card-interactive group overflow-hidden rounded-2xl p-2"
        >
          <button
            type="button"
            class="relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#EDE0CC] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E1B2B]"
            @click="openLightbox(index)"
          >
            <!-- Skeleton Shimmer Loading -->
            <div
              v-if="!loadedMap[photo.id]"
              class="jawa-skeleton absolute inset-0 rounded-xl"
              aria-hidden="true"
            />
            <img
              :src="photo.src"
              :alt="photo.alt"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
              :class="loadedMap[photo.id] ? 'opacity-100' : 'opacity-0'"
              @load="markLoaded(photo.id)"
              @error="markLoaded(photo.id)"
            />
            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#290710]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          </button>
        </figure>
      </div>
    </div>

    <!-- Lightbox Interaktif dengan Navigasi Prev/Next & Keyboard -->
    <Teleport to="body">
      <Transition name="jawa-modal">
        <div
          v-if="activePhoto && activeIndex !== null"
          class="fixed inset-0 z-50 flex items-center justify-center bg-[#290710]/90 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          :aria-label="activePhoto.alt"
          @click.self="closeLightbox"
        >
          <div class="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#D4B078]/55 bg-[#420C1B] p-3 text-[#FCF8F2] shadow-2xl">
            <div class="mb-2 flex items-center justify-between px-1">
              <span class="jawa-font-regal text-xs tracking-[0.2em] text-[#EBD1A4]">
                {{ activeIndex + 1 }} / {{ photos.length }}
              </span>
              <button
                type="button"
                class="rounded-full bg-[#290710]/80 p-2 text-[#FCF8F2] transition hover:bg-[#8E1B2B] cursor-pointer"
                aria-label="Tutup pratinjau foto"
                @click="closeLightbox"
              >
                <X class="h-5 w-5" />
              </button>
            </div>

            <div class="relative flex items-center justify-center overflow-hidden rounded-xl bg-[#290710]">
              <button
                v-if="photos.length > 1"
                type="button"
                class="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4B078]/50 bg-[#290710]/75 text-[#FCF8F2] backdrop-blur-xs transition hover:bg-[#8E1B2B] cursor-pointer sm:left-3"
                aria-label="Foto sebelumnya"
                @click="showPrev"
              >
                <ChevronLeft class="h-5 w-5" />
              </button>

              <img
                :key="activePhoto.id"
                :src="activePhoto.src"
                :alt="activePhoto.alt"
                class="max-h-[76vh] w-full object-contain"
              />

              <button
                v-if="photos.length > 1"
                type="button"
                class="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4B078]/50 bg-[#290710]/75 text-[#FCF8F2] backdrop-blur-xs transition hover:bg-[#8E1B2B] cursor-pointer sm:right-3"
                aria-label="Foto berikutnya"
                @click="showNext"
              >
                <ChevronRight class="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
