<script setup lang="ts">
import { CalendarPlus, Clock, Download, MapPin, Navigation } from 'lucide-vue-next'
import type { EventCalendarData, WeddingEventItem } from '@/data/wedding'
import { formatIndonesianTypography } from '@/utils/typography'
import JawaCard from '@/components/ui/JawaCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'

defineProps<{
  events: WeddingEventItem[]
  buildGoogleCalendarUrl: (calendar: EventCalendarData) => string
}>()

defineEmits<{
  downloadIcs: [event: WeddingEventItem]
}>()
</script>

<template>
  <section id="events" class="jawa-batik-parang-light relative z-20 px-4 py-14 sm:py-20">
    <div class="mx-auto max-w-5xl">
      <div data-reveal>
        <SectionHeading
          eyebrow="Rangkaian Acara"
          title="Save the Date"
          subtitle="Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir pada rangkaian acara berikut."
        />
      </div>

      <div class="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
        <div
          v-for="(event, index) in events"
          :key="event.id"
          data-reveal
          :data-reveal-delay="String((index % 3) + 1)"
          class="flex"
        >
          <JawaCard class="flex w-full flex-col justify-between">
            <div>
              <p class="jawa-font-regal text-[11px] font-semibold tracking-[0.2em] text-[#8E1B2B] uppercase">
                {{ event.dayAndDate }}
              </p>
              <h3 class="jawa-font-display jawa-text-balance mt-1.5 text-[clamp(1.5rem,4.5vw,1.875rem)] leading-tight font-semibold text-[#420C1B]">
                {{ event.title }}
              </h3>

              <div class="mt-4 space-y-2.5 text-sm text-[#2B1016]">
                <p class="flex items-start gap-2">
                  <Clock class="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B2B]" />
                  <span class="whitespace-nowrap">{{ formatIndonesianTypography(event.timeDisplay) }}</span>
                </p>
                <p class="flex items-start gap-2">
                  <MapPin class="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B2B]" />
                  <span>
                    <strong class="block font-semibold text-[#420C1B]">{{ event.venueName }}</strong>
                    <span class="jawa-text-pretty block text-xs leading-relaxed text-[#5D303A]">{{ formatIndonesianTypography(event.address) }}</span>
                  </span>
                </p>
              </div>

              <!-- Embed Google Maps langsung di halaman -->
              <div class="mt-4 overflow-hidden rounded-xl border border-[#B98F54]/45 bg-[#EDE0CC]">
                <iframe
                  :src="event.mapsEmbedUrl"
                  :title="`Peta lokasi ${event.title}`"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  class="h-44 w-full border-0"
                  allowfullscreen
                />
              </div>
            </div>

            <div class="mt-5 flex flex-col gap-2">
              <a
                :href="event.mapsDirectionUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="jawa-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <Navigation class="h-3.5 w-3.5" />
                <span>Petunjuk Arah Maps</span>
              </a>

              <div class="grid grid-cols-2 gap-2">
                <a
                  :href="buildGoogleCalendarUrl(event.calendar)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="jawa-btn-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
                >
                  <CalendarPlus class="h-3.5 w-3.5 text-[#8E1B2B]" />
                  <span>Google Cal</span>
                </a>
                <button
                  type="button"
                  class="jawa-btn-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold cursor-pointer"
                  @click="$emit('downloadIcs', event)"
                >
                  <Download class="h-3.5 w-3.5 text-[#8E1B2B]" />
                  <span>Simpan .ics</span>
                </button>
              </div>
            </div>
          </JawaCard>
        </div>
      </div>
    </div>
  </section>
</template>
