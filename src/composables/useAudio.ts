import { onUnmounted, ref } from 'vue'
import { weddingData } from '@/data/wedding'

export function useAudio(src = weddingData.closing.backgroundMusicUrl) {
  const isPlaying = ref(false)
  const isMuted = ref(false)
  const hasError = ref(false)
  const errorMessage = ref<string | null>(null)

  let audioEl: HTMLAudioElement | null = null

  const ensureAudio = (): HTMLAudioElement | null => {
    if (typeof window === 'undefined' || !src) return null
    if (!audioEl) {
      audioEl = new Audio(src)
      audioEl.loop = true
      audioEl.preload = 'none'
      audioEl.muted = isMuted.value

      audioEl.addEventListener('play', () => {
        isPlaying.value = true
      })
      audioEl.addEventListener('pause', () => {
        isPlaying.value = false
      })
      audioEl.addEventListener('error', () => {
        hasError.value = true
        isPlaying.value = false
        errorMessage.value = 'Audio latar belum tersedia atau gagal dimuat.'
      })
    }
    return audioEl
  }

  const play = async (): Promise<boolean> => {
    const audio = ensureAudio()
    if (!audio) return false

    hasError.value = false
    errorMessage.value = null

    try {
      await audio.play()
      isPlaying.value = true
      return true
    } catch (err) {
      // Autoplay blocked or missing audio file — fail gracefully without crashing UI
      isPlaying.value = false
      hasError.value = true
      errorMessage.value =
        err instanceof Error
          ? 'Pemutaran otomatis diblokir browser atau file audio belum tersedia.'
          : 'Audio tidak dapat diputar.'
      return false
    }
  }

  const pause = () => {
    if (!audioEl) return
    audioEl.pause()
    isPlaying.value = false
  }

  const togglePlay = async () => {
    if (isPlaying.value) {
      pause()
    } else {
      await play()
    }
  }

  const setMuted = (muted: boolean) => {
    isMuted.value = muted
    if (audioEl) {
      audioEl.muted = muted
    }
  }

  const toggleMute = () => {
    setMuted(!isMuted.value)
  }

  onUnmounted(() => {
    if (audioEl) {
      audioEl.pause()
      audioEl.src = ''
      audioEl = null
    }
  })

  return {
    isPlaying,
    isMuted,
    hasError,
    errorMessage,
    play,
    pause,
    togglePlay,
    setMuted,
    toggleMute,
  }
}
