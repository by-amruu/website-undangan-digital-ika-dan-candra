<script setup lang="ts">
import { computed } from 'vue'
import { Disc3, Pause, Play, Volume2, VolumeX } from 'lucide-vue-next'

const props = defineProps<{
  isPlaying: boolean
  isMuted: boolean
  hasError: boolean
  musicTitle: string
  musicCredit?: string
}>()

defineEmits<{
  togglePlay: []
  toggleMute: []
}>()

const musicCreditLabel = computed(
  () => props.musicCredit?.trim() || `Music: ${props.musicTitle}`,
)
</script>

<template>
  <div class="fixed bottom-4 right-4 z-40 flex items-center gap-2">
    <button
      type="button"
      class="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B078]/65 bg-[#420C1B]/95 text-[#FCF8F2] shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-[#8E1B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B078] cursor-pointer"
      :aria-label="isMuted ? 'Bunyikan musik' : 'Bisukan musik'"
      :title="isMuted ? 'Bunyikan musik' : 'Bisukan musik'"
      @click="$emit('toggleMute')"
    >
      <VolumeX v-if="isMuted" class="h-4 w-4 text-[#F3CFC9]" />
      <Volume2 v-else class="h-4 w-4 text-[#FCF8F2]" />
    </button>

    <button
      type="button"
      class="flex items-center gap-2 rounded-full border border-[#D4B078]/75 bg-[#420C1B]/95 px-3.5 py-2.5 text-xs font-medium text-[#FCF8F2] shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-[#8E1B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4B078] cursor-pointer"
      :aria-label="`${isPlaying ? 'Jeda musik latar' : 'Putar musik latar'} — ${musicCreditLabel}`"
      :title="hasError ? 'File audio belum tersedia' : musicCreditLabel"
      @click="$emit('togglePlay')"
    >
      <Disc3
        class="h-4 w-4 text-[#EBD1A4]"
        :class="{ 'jawa-animate-spin': isPlaying && !isMuted }"
      />
      <Pause v-if="isPlaying" class="h-3.5 w-3.5" />
      <Play v-else class="h-3.5 w-3.5" />
      <span class="hidden sm:inline">{{ isPlaying ? 'Jeda' : 'Musik' }}</span>
    </button>
  </div>
</template>
