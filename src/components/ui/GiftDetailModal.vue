<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Check, CheckCircle2, Copy, CreditCard, MapPin, X } from 'lucide-vue-next'
import type { BankAccountItem, WeddingGiftData } from '@/data/wedding'
import { formatIndonesianTypography, splitRecipientNameWithTitle } from '@/utils/typography'
import CornerFrameSvg from '@/assets/ornaments/CornerFrameSvg.vue'

const props = defineProps<{
  open: boolean
  gift: WeddingGiftData
}>()

const emit = defineEmits<{
  close: []
}>()

interface BankGroup {
  label: string
  accounts: BankAccountItem[]
}

const bankGroups = computed<BankGroup[]>(() => {
  const brideAccounts = props.gift.bankAccounts.filter((b) => b.ownerLabel === 'Mempelai Wanita')
  const groomAccounts = props.gift.bankAccounts.filter((b) => b.ownerLabel === 'Mempelai Pria')
  const otherAccounts = props.gift.bankAccounts.filter(
    (b) => b.ownerLabel !== 'Mempelai Wanita' && b.ownerLabel !== 'Mempelai Pria',
  )

  const groups: BankGroup[] = []
  if (brideAccounts.length > 0) {
    groups.push({ label: 'Mempelai Wanita', accounts: brideAccounts })
  }
  if (groomAccounts.length > 0) {
    groups.push({ label: 'Mempelai Pria', accounts: groomAccounts })
  }
  if (otherAccounts.length > 0) {
    groups.push({ label: 'Rekening Lainnya', accounts: otherAccounts })
  }
  return groups
})

const recipientParts = computed(() =>
  splitRecipientNameWithTitle(props.gift.shippingAddress.recipientName),
)
const formattedAddress = computed(() =>
  formatIndonesianTypography(props.gift.shippingAddress.address),
)

const copiedKey = ref<string | null>(null)
const toastMessage = ref<string | null>(null)
let toastTimer: number | null = null

const copyText = async (key: string, value: string, label: string) => {
  try {
    await navigator.clipboard.writeText(value)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = value
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
  }
  copiedKey.value = key
  toastMessage.value = `${label} berhasil disalin!`

  if (toastTimer !== null) {
    window.clearTimeout(toastTimer)
  }
  toastTimer = window.setTimeout(() => {
    copiedKey.value = null
    toastMessage.value = null
    toastTimer = null
  }, 2400)
}

const onKeydown = (event: KeyboardEvent) => {
  if (props.open && event.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (toastTimer !== null) {
    window.clearTimeout(toastTimer)
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="jawa-sheet">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-end justify-center bg-[#290710]/75 backdrop-blur-xs sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gift-modal-title"
        @click.self="$emit('close')"
      >
        <div
          class="jawa-sheet-panel jawa-card relative flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl"
        >
          <CornerFrameSvg
            position="top-left"
            class-name="pointer-events-none absolute top-3 left-3 z-10 w-7 h-7 text-[#B98F54]/55"
          />
          <CornerFrameSvg
            position="top-right"
            class-name="pointer-events-none absolute top-3 right-3 z-10 w-7 h-7 text-[#B98F54]/55"
          />

          <!-- Sticky Handle Bar & Header -->
          <div class="shrink-0 border-b border-[#B98F54]/30 px-5 pt-3 pb-4 sm:px-7">
            <div class="mb-3.5 flex justify-center">
              <span class="h-1.5 w-12 rounded-full bg-[#B98F54]/50" aria-hidden="true" />
            </div>

            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <p class="jawa-font-regal text-[11px] font-semibold tracking-[0.22em] text-[#8E1B2B] uppercase">
                  Tanda Kasih
                </p>
                <h3
                  id="gift-modal-title"
                  class="jawa-font-display jawa-text-balance mt-1 text-[clamp(1.375rem,5vw,1.625rem)] leading-tight font-semibold text-[#420C1B]"
                >
                  Rekening &amp; Alamat Kado
                </h3>
              </div>
              <button
                type="button"
                class="shrink-0 rounded-full p-2 text-[#5D303A] transition hover:bg-[#FBE9E6] hover:text-[#420C1B] cursor-pointer"
                aria-label="Tutup panel kado"
                @click="$emit('close')"
              >
                <X class="h-5 w-5" />
              </button>
            </div>
          </div>

          <!-- Area Konten Scrollable -->
          <div
            class="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 pt-4 pb-7 sm:px-7"
            style="-webkit-overflow-scrolling: touch"
          >
            <section
              v-for="group in bankGroups"
              :key="group.label"
              class="space-y-3"
              :aria-label="`Rekening ${group.label}`"
            >
              <div class="flex items-center justify-between gap-2">
                <h4 class="jawa-font-regal text-[11px] font-semibold tracking-[0.18em] text-[#8E1B2B] uppercase">
                  {{ group.label }}
                </h4>
                <span class="rounded-full border border-[#B98F54]/40 bg-[#FBE9E6]/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#5D303A] whitespace-nowrap">
                  {{ group.accounts.length }} Rekening
                </span>
              </div>

              <div
                v-for="bank in group.accounts"
                :key="bank.id"
                class="rounded-xl border border-[#B98F54]/40 bg-[#FCF8F2] p-3.5 transition hover:border-[#B98F54] hover:shadow-sm sm:p-4"
              >
                <div class="flex items-center justify-between gap-2">
                  <div class="flex min-w-0 items-center gap-2 text-[#8E1B2B]">
                    <CreditCard class="h-4 w-4 shrink-0" />
                    <span class="truncate text-sm font-semibold">{{ bank.bankName }}</span>
                  </div>
                  <button
                    type="button"
                    class="jawa-btn-secondary inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
                    @click="copyText(bank.id, bank.accountNumber, `Nomor rekening ${bank.bankName}`)"
                  >
                    <Check v-if="copiedKey === bank.id" class="h-3.5 w-3.5 text-emerald-700" />
                    <Copy v-else class="h-3.5 w-3.5" />
                    <span>{{ copiedKey === bank.id ? 'Tersalin!' : 'Salin' }}</span>
                  </button>
                </div>
                <p class="mt-2 font-mono text-[clamp(1rem,4.4vw,1.125rem)] font-semibold tracking-wider text-[#2B1016] break-all sm:break-normal">
                  {{ bank.accountNumber }}
                </p>
                <p class="jawa-text-pretty mt-0.5 text-xs text-[#5D303A]">
                  a.n. {{ bank.accountHolder }}
                </p>
              </div>
            </section>

            <!-- Alamat Pengiriman Kado -->
            <section class="space-y-3" aria-label="Alamat Pengiriman Kado">
              <h4 class="jawa-font-regal text-[11px] font-semibold tracking-[0.18em] text-[#8E1B2B] uppercase">
                Kirim Kado Fisik
              </h4>

              <div class="rounded-xl border border-[#B98F54]/40 bg-[#FCF8F2] p-3.5 transition hover:border-[#B98F54] hover:shadow-sm sm:p-4">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex min-w-0 items-center gap-2 text-[#8E1B2B]">
                    <MapPin class="h-4 w-4 shrink-0" />
                    <span class="text-sm font-semibold">Alamat Pengiriman</span>
                  </div>
                  <button
                    type="button"
                    class="jawa-btn-secondary inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
                    @click="
                      copyText(
                        'shipping-address',
                        `${gift.shippingAddress.recipientName} (${gift.shippingAddress.phone}) - ${gift.shippingAddress.address}`,
                        'Alamat kado',
                      )
                    "
                  >
                    <Check v-if="copiedKey === 'shipping-address'" class="h-3.5 w-3.5 text-emerald-700" />
                    <Copy v-else class="h-3.5 w-3.5" />
                    <span>{{ copiedKey === 'shipping-address' ? 'Tersalin!' : 'Salin Alamat' }}</span>
                  </button>
                </div>
                <p class="jawa-text-pretty mt-2 text-sm font-semibold text-[#2B1016]">
                  <template v-if="recipientParts.leading">{{ recipientParts.leading }}&nbsp;</template><span class="whitespace-nowrap">{{ recipientParts.boundTail }}</span>
                </p>
                <p class="text-xs text-[#5D303A]">{{ gift.shippingAddress.phone }}</p>
                <p class="jawa-text-pretty mt-1.5 text-sm leading-relaxed text-[#2B1016]">
                  {{ formattedAddress }}
                </p>
                <p v-if="gift.shippingAddress.note" class="jawa-text-pretty mt-2 text-xs italic text-[#5D303A]">
                  {{ gift.shippingAddress.note }}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Notifikasi Toast 'Berhasil disalin!' -->
    <Transition name="jawa-toast">
      <div
        v-if="toastMessage"
        class="fixed bottom-6 left-1/2 z-[60] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-[#D4B078]/70 bg-[#420C1B] px-5 py-2.5 text-xs font-semibold text-[#FCF8F2] shadow-xl"
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 class="h-4 w-4 shrink-0 text-[#EBD1A4]" />
        <span class="truncate">{{ toastMessage }}</span>
      </div>
    </Transition>
  </Teleport>
</template>
