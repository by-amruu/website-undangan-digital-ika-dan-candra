<script setup lang="ts">
import { ref } from 'vue'
import { Gift } from 'lucide-vue-next'
import type { WeddingGiftData } from '@/data/wedding'
import JawaCard from '@/components/ui/JawaCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import GiftDetailModal from '@/components/ui/GiftDetailModal.vue'

defineProps<{
  gift: WeddingGiftData
}>()

const isModalOpen = ref(false)
</script>

<template>
  <section id="gift" class="jawa-batik-parang-light relative z-20 px-4 py-14 sm:py-20">
    <div class="mx-auto max-w-2xl" data-reveal>
      <JawaCard class="text-center">
        <SectionHeading eyebrow="Tanda Kasih" :title="gift.heading" />

        <p class="jawa-text-pretty mt-5 text-[clamp(0.875rem,2.6vw,1rem)] leading-relaxed text-[#2B1016]">
          {{ gift.caption }}
        </p>

        <button
          type="button"
          class="jawa-btn-primary mt-6 inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold cursor-pointer"
          @click="isModalOpen = true"
        >
          <Gift class="h-4 w-4 text-[#EBD1A4]" />
          <span>Tampilkan Rekening &amp; Alamat</span>
        </button>
      </JawaCard>
    </div>

    <GiftDetailModal :open="isModalOpen" :gift="gift" @close="isModalOpen = false" />
  </section>
</template>
