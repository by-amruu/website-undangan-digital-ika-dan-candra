import { computed, onMounted, onUnmounted, ref } from 'vue'

export type CountdownStatus = 'upcoming' | 'ongoing' | 'finished'

export interface CountdownOptions {
  targetIso: string
  durationHours?: number
}

export function useCountdown(options: CountdownOptions) {
  const durationMs = (options.durationHours ?? 6) * 60 * 60 * 1000
  const targetTimestamp = new Date(options.targetIso).getTime()
  const now = ref(Date.now())

  let timerId: number | null = null

  const updateNow = () => {
    now.value = Date.now()
  }

  onMounted(() => {
    updateNow()
    timerId = window.setInterval(updateNow, 1000)
  })

  onUnmounted(() => {
    if (timerId !== null) {
      window.clearInterval(timerId)
      timerId = null
    }
  })

  const diffMs = computed(() => targetTimestamp - now.value)

  const status = computed<CountdownStatus>(() => {
    if (Number.isNaN(targetTimestamp)) return 'upcoming'
    if (diffMs.value > 0) return 'upcoming'
    if (now.value <= targetTimestamp + durationMs) return 'ongoing'
    return 'finished'
  })

  const remainingMs = computed(() => Math.max(0, diffMs.value))

  const days = computed(() => Math.floor(remainingMs.value / (1000 * 60 * 60 * 24)))
  const hours = computed(() => Math.floor((remainingMs.value / (1000 * 60 * 60)) % 24))
  const minutes = computed(() => Math.floor((remainingMs.value / (1000 * 60)) % 60))
  const seconds = computed(() => Math.floor((remainingMs.value / 1000) % 60))

  const statusLabel = computed(() => {
    switch (status.value) {
      case 'ongoing':
        return 'Acara sedang berlangsung'
      case 'finished':
        return 'Acara telah selesai'
      default:
        return 'Menuju hari bahagia'
    }
  })

  return {
    days,
    hours,
    minutes,
    seconds,
    status,
    statusLabel,
    isStarted: computed(() => status.value !== 'upcoming'),
    isFinished: computed(() => status.value === 'finished'),
  }
}
