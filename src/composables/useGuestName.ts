import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { weddingData } from '@/data/wedding'

const MAX_GUEST_NAME_LENGTH = 80

export function sanitizeGuestName(raw: string): string {
  // Strip HTML tags, control characters, and collapse whitespace
  const stripped = raw
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>`"'\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  if (!stripped) return ''
  return stripped.slice(0, MAX_GUEST_NAME_LENGTH)
}

export function useGuestName(fallback = weddingData.cover.defaultGuestFallback) {
  const route = useRoute()

  const rawGuestParam = computed(() => {
    const param = route.query.to
    if (Array.isArray(param)) {
      return typeof param[0] === 'string' ? param[0] : ''
    }
    return typeof param === 'string' ? param : ''
  })

  const sanitizedName = computed(() => sanitizeGuestName(rawGuestParam.value))
  const hasCustomGuest = computed(() => sanitizedName.value.length > 0)
  const guestName = computed(() => sanitizedName.value || fallback)

  return {
    guestName,
    hasCustomGuest,
    rawGuestParam,
  }
}
