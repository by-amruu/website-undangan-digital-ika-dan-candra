<script setup lang="ts">
import { computed, ref } from 'vue'
import { Check, Copy, ExternalLink, MessageCircle, Sparkles } from 'lucide-vue-next'
import { weddingData } from '@/data/wedding'
import { sanitizeGuestName } from '@/composables/useGuestName'

const defaultBaseUrl =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ||
  (typeof window !== 'undefined' ? window.location.origin : 'https://undangan.example.com')

const baseUrl = ref(defaultBaseUrl.replace(/\/+$/, ''))
const guestInput = ref('')
const copiedTarget = ref<'link' | 'wa' | null>(null)

const cleanGuestName = computed(() => sanitizeGuestName(guestInput.value))

const generatedLink = computed(() => {
  const root = baseUrl.value.trim().replace(/\/+$/, '') || defaultBaseUrl
  if (!cleanGuestName.value) return `${root}/`
  const params = new URLSearchParams({ to: cleanGuestName.value })
  return `${root}/?${params.toString()}`
})

const whatsappMessage = computed(() => {
  const recipient = cleanGuestName.value || weddingData.cover.defaultGuestFallback
  const couple = `${weddingData.cover.brideNickname} & ${weddingData.cover.groomNickname}`

  return [
    `Kepada Yth.`,
    `Bapak/Ibu/Saudara/i *${recipient}*`,
    ``,
    `Assalamu’alaikum Warahmatullahi Wabarakatuh.`,
    `Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:`,
    ``,
    `*${couple}*`,
    `Tanggal: ${weddingData.cover.eventDateDisplay}`,
    ``,
    `Berikut tautan undangan digital kami:`,
    `${generatedLink.value}`,
    ``,
    `Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.`,
    `Terima kasih.`,
    ``,
    `Kami yang berbahagia,`,
    `*${couple}*`,
  ].join('\n')
})

const whatsappShareUrl = computed(() => {
  return `https://wa.me/?text=${encodeURIComponent(whatsappMessage.value)}`
})

const copyToClipboard = async (text: string, target: 'link' | 'wa') => {
  try {
    await navigator.clipboard.writeText(text)
    copiedTarget.value = target
    window.setTimeout(() => {
      if (copiedTarget.value === target) copiedTarget.value = null
    }, 2000)
  } catch {
    // Fallback jika Clipboard API tidak tersedia
    const textarea = document.createElement('textarea')
    textarea.value = text
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    copiedTarget.value = target
    window.setTimeout(() => {
      if (copiedTarget.value === target) copiedTarget.value = null
    }, 2000)
  }
}
</script>

<template>
  <main class="min-h-screen bg-stone-50 text-stone-900 py-10 px-4">
    <div class="max-w-2xl mx-auto space-y-6">
      <header class="space-y-1">
        <div class="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-stone-500">
          <Sparkles class="w-4 h-4" />
          Alat Pengantin
        </div>
        <h1 class="text-2xl font-semibold tracking-tight">Generator Link Tamu Undangan</h1>
        <p class="text-sm text-stone-600">
          Buat tautan personal (<code class="bg-stone-200/70 px-1 py-0.5 rounded">?to=...</code>) dan
          template pesan WhatsApp untuk setiap tamu.
        </p>
      </header>

      <section class="bg-white border border-stone-200 rounded-xl p-5 shadow-xs space-y-4">
        <div class="space-y-1.5">
          <label for="base-url" class="block text-sm font-medium text-stone-700">
            URL Dasar Website
          </label>
          <input
            id="base-url"
            v-model="baseUrl"
            type="url"
            placeholder="https://undangan.example.com"
            class="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
          />
        </div>

        <div class="space-y-1.5">
          <label for="guest-name" class="block text-sm font-medium text-stone-700">
            Nama Tamu Undangan
          </label>
          <input
            id="guest-name"
            v-model="guestInput"
            type="text"
            maxlength="80"
            placeholder="Contoh: Budi Santoso & Keluarga"
            class="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
          />
          <p class="text-xs text-stone-500">
            Jika dikosongkan, undangan akan menampilkan fallback:
            <strong>{{ weddingData.cover.defaultGuestFallback }}</strong>.
          </p>
        </div>

        <div class="space-y-2 pt-2">
          <label class="block text-sm font-medium text-stone-700">Tautan Undangan</label>
          <div class="flex flex-col sm:flex-row gap-2">
            <input
              :value="generatedLink"
              type="text"
              readonly
              class="flex-1 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm font-mono text-stone-700"
            />
            <button
              type="button"
              class="inline-flex items-center justify-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-800 cursor-pointer"
              @click="copyToClipboard(generatedLink, 'link')"
            >
              <Check v-if="copiedTarget === 'link'" class="w-4 h-4" />
              <Copy v-else class="w-4 h-4" />
              {{ copiedTarget === 'link' ? 'Tersalin' : 'Salin Link' }}
            </button>
            <a
              :href="generatedLink"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              <ExternalLink class="w-4 h-4" />
              Preview
            </a>
          </div>
        </div>
      </section>

      <section class="bg-white border border-stone-200 rounded-xl p-5 shadow-xs space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-base font-semibold">Template Pesan WhatsApp</h2>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
              @click="copyToClipboard(whatsappMessage, 'wa')"
            >
              <Check v-if="copiedTarget === 'wa'" class="w-3.5 h-3.5" />
              <Copy v-else class="w-3.5 h-3.5" />
              {{ copiedTarget === 'wa' ? 'Pesan Tersalin' : 'Salin Pesan' }}
            </button>
            <a
              :href="whatsappShareUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
            >
              <MessageCircle class="w-3.5 h-3.5" />
              Kirim via WA
            </a>
          </div>
        </div>

        <pre
          class="whitespace-pre-wrap rounded-lg border border-stone-200 bg-stone-50 p-4 text-xs leading-relaxed text-stone-700 font-sans"
        >{{ whatsappMessage }}</pre>
      </section>
    </div>
  </main>
</template>
