<script setup lang="ts">
import { ref } from 'vue'
import { Check, Copy, CreditCard, MapPin, X } from 'lucide-vue-next'
import type { WeddingGiftData } from '@/data/wedding'

defineProps<{
  open: boolean
  gift: WeddingGiftData
}>()

defineEmits<{
  close: []
}>()

const copiedKey = ref<string | null>(null)

const copyText = async (key: string, value: string) => {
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
  window.setTimeout(() => {
    if (copiedKey.value === key) {
      copiedKey.value = null
    }
  }, 2200)
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#330A15]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gift-modal-title"
      @click.self="$emit('close')"
    >
      <div
        class="jawa-card relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl p-6 sm:p-7"
      >
        <div class="flex items-start justify-between gap-4 border-b border-[#B98F54]/30 pb-4">
          <div>
            <p class="text-xs font-semibold tracking-[0.2em] text-[#8E1B2B] uppercase">
              Tanda Kasih
            </p>
            <h3 id="gift-modal-title" class="jawa-font-display mt-1 text-2xl font-semibold text-[#4A1020]">
              Rekening &amp; Alamat Kado
            </h3>
          </div>
          <button
            type="button"
            class="rounded-full p-2 text-[#61353F] transition hover:bg-[#FBE9E6] hover:text-[#4A1020] cursor-pointer"
            aria-label="Tutup modal kado"
            @click="$emit('close')"
          >
            <X class="h-5 w-5" />
          </button>
        </div>

        <div class="mt-5 space-y-4">
          <div
            v-for="bank in gift.bankAccounts"
            :key="bank.id"
            class="rounded-xl border border-[#B98F54]/35 bg-[#FCF8F2] p-4"
          >
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 text-[#8E1B2B]">
                <CreditCard class="h-4 w-4 shrink-0" />
                <span class="text-sm font-semibold">{{ bank.bankName }}</span>
              </div>
              <button
                type="button"
                class="jawa-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer"
                @click="copyText(bank.id, bank.accountNumber)"
              >
                <Check v-if="copiedKey === bank.id" class="h-3.5 w-3.5 text-emerald-700" />
                <Copy v-else class="h-3.5 w-3.5" />
                <span>{{ copiedKey === bank.id ? 'Tersalin!' : 'Salin' }}</span>
              </button>
            </div>
            <p class="mt-2 font-mono text-lg font-semibold tracking-wider text-[#2B1016]">
              {{ bank.accountNumber }}
            </p>
            <p class="mt-0.5 text-xs text-[#61353F]">a.n. {{ bank.accountHolder }}</p>
          </div>

          <div class="rounded-xl border border-[#B98F54]/35 bg-[#FCF8F2] p-4">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 text-[#8E1B2B]">
                <MapPin class="h-4 w-4 shrink-0" />
                <span class="text-sm font-semibold">Alamat Pengiriman Kado</span>
              </div>
              <button
                type="button"
                class="jawa-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer"
                @click="
                  copyText(
                    'shipping-address',
                    `${gift.shippingAddress.recipientName} (${gift.shippingAddress.phone}) - ${gift.shippingAddress.address}`,
                  )
                "
              >
                <Check v-if="copiedKey === 'shipping-address'" class="h-3.5 w-3.5 text-emerald-700" />
                <Copy v-else class="h-3.5 w-3.5" />
                <span>{{ copiedKey === 'shipping-address' ? 'Tersalin!' : 'Salin Alamat' }}</span>
              </button>
            </div>
            <p class="mt-2 text-sm font-semibold text-[#2B1016]">
              {{ gift.shippingAddress.recipientName }}
            </p>
            <p class="text-xs text-[#61353F]">{{ gift.shippingAddress.phone }}</p>
            <p class="mt-1.5 text-sm leading-relaxed text-[#2B1016]">
              {{ gift.shippingAddress.address }}
            </p>
            <p v-if="gift.shippingAddress.note" class="mt-2 text-xs italic text-[#61353F]">
              {{ gift.shippingAddress.note }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
