<script setup lang="ts">
import { CalendarPlus, Clock, Download, MapPin, Navigation } from 'lucide-vue-next'
import type { EventCalendarData, WeddingEventItem } from '@/data/wedding'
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
  <section id="events" class="relative z-20 px-4 py-14 sm:py-20">
    <div class="mx-auto max-w-4xl">
      <SectionHeading
        eyebrow="Rangkaian Acara"
        title="Save the Date"
        subtitle="Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir pada rangkaian acara berikut."
      />

      <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <JawaCard v-for="event in events" :key="event.id" class="flex flex-col justify-between">
          <div>
            <p class="text-xs font-semibold tracking-[0.2em] text-[#8E1B2B] uppercase">
              {{ event.dayAndDate }}
            </p>
            <h3 class="jawa-font-display mt-1.5 text-2xl font-semibold text-[#4A1020]">
              {{ event.title }}
            </h3>

            <div class="mt-4 space-y-2.5 text-sm text-[#2B1016]">
              <p class="flex items-start gap-2">
                <Clock class="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B2B]" />
                <span>{{ event.timeDisplay }}</span>
              </p>
              <p class="flex items-start gap-2">
                <MapPin class="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B2B]" />
                <span>
                  <strong class="block font-semibold text-[#4A1020]">{{ event.venueName }}</strong>
                  <span class="text-xs leading-relaxed text-[#61353F]">{{ event.address }}</span>
                </span>
              </p>
            </div>

            <!-- Embed Google Maps langsung di halaman -->
            <div class="mt-4 overflow-hidden rounded-xl border border-[#B98F54]/40 bg-[#EDE0CC]">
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
  </section>
</template>
