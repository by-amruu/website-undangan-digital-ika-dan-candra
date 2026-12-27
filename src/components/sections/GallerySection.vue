<script setup lang="ts">
import { ref } from 'vue'
import { X } from 'lucide-vue-next'
import type { GalleryPhotoItem } from '@/data/wedding'
import SectionHeading from '@/components/ui/SectionHeading.vue'

defineProps<{
  photos: GalleryPhotoItem[]
}>()

const activePhoto = ref<GalleryPhotoItem | null>(null)
</script>

<template>
  <section id="gallery" class="relative z-20 px-4 py-14 sm:py-20">
    <div class="mx-auto max-w-5xl">
      <SectionHeading
        eyebrow="Momen Bahagia"
        title="Gallery"
        subtitle="Potret kebersamaan kami dalam sesi photobooth pre-wedding."
      />

      <div class="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
        <figure
          v-for="photo in photos"
          :key="photo.id"
          class="jawa-card group overflow-hidden rounded-2xl p-2 transition hover:-translate-y-0.5"
        >
          <button
            type="button"
            class="block w-full overflow-hidden rounded-xl bg-[#EDE0CC] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E1B2B]"
            @click="activePhoto = photo"
          >
            <img
              :src="photo.src"
              :alt="photo.alt"
              loading="lazy"
              decoding="async"
              class="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
          </button>
          <figcaption class="px-1.5 pt-2.5 pb-1 text-xs leading-relaxed text-[#61353F]">
            {{ photo.caption }}
          </figcaption>
        </figure>
      </div>
    </div>

    <!-- Lightbox ringan saat foto diklik -->
    <Teleport to="body">
      <div
        v-if="activePhoto"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#330A15]/85 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        :aria-label="activePhoto.alt"
        @click.self="activePhoto = null"
      >
        <div class="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#CFA970]/50 bg-[#4A1020] p-3 text-[#FCF8F2] shadow-2xl">
          <button
            type="button"
            class="absolute top-5 right-5 z-10 rounded-full bg-[#330A15]/80 p-2 text-[#FCF8F2] transition hover:bg-[#8E1B2B] cursor-pointer"
            aria-label="Tutup pratinjau foto"
            @click="activePhoto = null"
          >
            <X class="h-5 w-5" />
          </button>
          <img
            :src="activePhoto.src"
            :alt="activePhoto.alt"
            class="max-h-[75vh] w-full rounded-xl object-contain bg-[#330A15]"
          />
          <p class="px-2 pt-3 pb-1 text-center text-sm text-[#F3CFC9]">
            {{ activePhoto.caption }}
          </p>
        </div>
      </div>
    </Teleport>
  </section>
</template>
