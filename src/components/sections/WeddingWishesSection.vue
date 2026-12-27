<script setup lang="ts">
import { ref } from 'vue'
import { CheckCircle2, ChevronLeft, ChevronRight, Send, XCircle } from 'lucide-vue-next'
import type { WishesConfig } from '@/data/wedding'
import type { AttendanceStatus, WishRow } from '@/lib/supabase'
import type { SubmitWishPayload, SubmitWishResult } from '@/composables/useWishes'
import JawaCard from '@/components/ui/JawaCard.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'

const props = defineProps<{
  config: WishesConfig
  wishes: WishRow[]
  totalCount: number
  currentPage: number
  totalPages: number
  loading: boolean
  submitting: boolean
  error: string | null
  defaultGuestName?: string
  onSubmitWish: (payload: SubmitWishPayload) => Promise<SubmitWishResult>
}>()

defineEmits<{
  changePage: [page: number]
}>()

const name = ref(props.defaultGuestName || '')
const attendance = ref<AttendanceStatus>('hadir')
const message = ref('')
const feedback = ref<SubmitWishResult | null>(null)

const handleSubmit = async () => {
  feedback.value = null
  const result = await props.onSubmitWish({
    name: name.value,
    attendance: attendance.value,
    message: message.value,
  })
  feedback.value = result
  if (result.ok) {
    message.value = ''
  }
}

const formatDate = (iso: string) => {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}
</script>

<template>
  <section id="wishes" class="relative z-20 px-4 py-14 sm:py-20">
    <div class="mx-auto max-w-3xl">
      <div data-reveal>
        <SectionHeading
          eyebrow="Doa &amp; Ucapan"
          title="Wedding Wishes"
          subtitle="Kirimkan doa restu dan konfirmasi kehadiran Anda untuk hari bahagia kami."
        />
      </div>

      <div data-reveal data-reveal-delay="1" class="mt-10">
        <JawaCard :interactive="false">
          <form class="space-y-4" @submit.prevent="handleSubmit">
            <div>
              <label for="wish-name" class="block text-xs font-semibold tracking-wider text-[#420C1B] uppercase">
                Nama Anda
              </label>
              <input
                id="wish-name"
                v-model="name"
                type="text"
                required
                :maxlength="config.maxNameLength"
                placeholder="Contoh: Budi Santoso &amp; Keluarga"
                class="mt-1.5 w-full rounded-xl border border-[#B98F54]/50 bg-[#FCF8F2] px-4 py-2.5 text-sm text-[#2B1016] placeholder:text-[#5D303A]/60 transition focus:border-[#8E1B2B] focus:ring-2 focus:ring-[#8E1B2B]/15 focus:outline-none"
              />
            </div>

            <div>
              <span class="block text-xs font-semibold tracking-wider text-[#420C1B] uppercase">
                Konfirmasi Kehadiran
              </span>
              <div class="mt-1.5 grid grid-cols-2 gap-3">
                <label
                  class="flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer"
                  :class="
                    attendance === 'hadir'
                      ? 'border-[#8E1B2B] bg-[#8E1B2B] text-[#FCF8F2] shadow-sm'
                      : 'border-[#B98F54]/45 bg-[#FCF8F2] text-[#420C1B] hover:bg-[#FBE9E6]'
                  "
                >
                  <input v-model="attendance" type="radio" value="hadir" class="sr-only" />
                  <CheckCircle2 class="h-4 w-4" />
                  <span>Hadir</span>
                </label>

                <label
                  class="flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer"
                  :class="
                    attendance === 'tidak_hadir'
                      ? 'border-[#420C1B] bg-[#420C1B] text-[#FCF8F2] shadow-sm'
                      : 'border-[#B98F54]/45 bg-[#FCF8F2] text-[#420C1B] hover:bg-[#FBE9E6]'
                  "
                >
                  <input v-model="attendance" type="radio" value="tidak_hadir" class="sr-only" />
                  <XCircle class="h-4 w-4" />
                  <span>Tidak Hadir</span>
                </label>
              </div>
            </div>

            <div>
              <label for="wish-message" class="block text-xs font-semibold tracking-wider text-[#420C1B] uppercase">
                Ucapan &amp; Doa
              </label>
              <textarea
                id="wish-message"
                v-model="message"
                rows="4"
                required
                :minlength="config.minMessageLength"
                :maxlength="config.maxMessageLength"
                placeholder="Tuliskan doa terbaik Anda untuk Ika &amp; Candra..."
                class="mt-1.5 w-full rounded-xl border border-[#B98F54]/50 bg-[#FCF8F2] px-4 py-2.5 text-sm text-[#2B1016] placeholder:text-[#5D303A]/60 transition focus:border-[#8E1B2B] focus:ring-2 focus:ring-[#8E1B2B]/15 focus:outline-none"
              />
              <p class="mt-1 text-xs text-[#5D303A]">
                {{ config.moderationNotice }}
              </p>
            </div>

            <div
              v-if="feedback"
              class="rounded-xl border px-4 py-3 text-xs font-medium"
              :class="
                feedback.ok
                  ? 'border-emerald-700/30 bg-emerald-50 text-emerald-900'
                  : 'border-[#8E1B2B]/40 bg-[#FBE9E6] text-[#8E1B2B]'
              "
              role="status"
            >
              {{ feedback.message }}
            </div>

            <button
              type="submit"
              :disabled="submitting"
              class="jawa-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              <Send class="h-4 w-4" />
              <span>{{ submitting ? 'Mengirim...' : 'Kirim Ucapan' }}</span>
            </button>
          </form>

          <!-- Daftar Ucapan Terverifikasi -->
          <div class="mt-8 border-t border-[#B98F54]/30 pt-6">
            <div class="flex items-center justify-between">
              <h3 class="jawa-font-display text-xl font-semibold text-[#420C1B]">
                Ucapan Tamu ({{ totalCount }})
              </h3>
              <span v-if="loading" class="text-xs text-[#5D303A]">Memuat...</span>
            </div>

            <p v-if="error" class="mt-3 text-xs text-[#8E1B2B]">
              {{ error }}
            </p>

            <!-- Skeleton Shimmer Cards saat loading -->
            <div v-if="loading" class="mt-4 space-y-3" aria-hidden="true">
              <div
                v-for="n in 3"
                :key="`wish-skel-${n}`"
                class="rounded-xl border border-[#B98F54]/25 bg-[#FCF8F2] p-4"
              >
                <div class="flex items-center justify-between gap-3">
                  <div class="jawa-skeleton h-4 w-36 rounded-md" />
                  <div class="jawa-skeleton h-5 w-16 rounded-full" />
                </div>
                <div class="jawa-skeleton mt-3 h-3.5 w-full rounded-md" />
                <div class="jawa-skeleton mt-2 h-3.5 w-4/5 rounded-md" />
                <div class="jawa-skeleton mt-3 h-2.5 w-24 rounded-md" />
              </div>
            </div>

            <ul v-else-if="wishes.length > 0" class="mt-4 space-y-3">
              <li
                v-for="item in wishes"
                :key="item.id"
                class="rounded-xl border border-[#B98F54]/35 bg-[#FCF8F2] p-4 transition hover:border-[#B98F54]/70"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <strong class="text-sm font-semibold text-[#420C1B]">{{ item.name }}</strong>
                  <span
                    class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    :class="
                      item.attendance === 'hadir'
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-[#FBE9E6] text-[#8E1B2B]'
                    "
                  >
                    {{ item.attendance === 'hadir' ? 'Hadir' : 'Tidak Hadir' }}
                  </span>
                </div>
                <p class="mt-2 text-sm leading-relaxed text-[#2B1016] break-words">
                  {{ item.message }}
                </p>
                <p class="mt-2 text-[11px] text-[#5D303A]">
                  {{ formatDate(item.created_at) }}
                </p>
              </li>
            </ul>

            <p v-else-if="!loading" class="mt-4 text-center text-sm text-[#5D303A]">
              Belum ada ucapan yang ditampilkan. Jadilah yang pertama mengirimkan doa!
            </p>

            <!-- Pagination -->
            <div
              v-if="totalPages > 1"
              class="mt-6 flex items-center justify-center gap-3"
            >
              <button
                type="button"
                :disabled="currentPage <= 1 || loading"
                class="jawa-btn-secondary inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer disabled:opacity-45"
                @click="$emit('changePage', currentPage - 1)"
              >
                <ChevronLeft class="h-3.5 w-3.5" />
                <span>Sebelumnya</span>
              </button>
              <span class="text-xs font-medium text-[#5D303A]">
                Halaman {{ currentPage }} / {{ totalPages }}
              </span>
              <button
                type="button"
                :disabled="currentPage >= totalPages || loading"
                class="jawa-btn-secondary inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer disabled:opacity-45"
                @click="$emit('changePage', currentPage + 1)"
              >
                <span>Berikutnya</span>
                <ChevronRight class="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </JawaCard>
      </div>
    </div>
  </section>
</template>
