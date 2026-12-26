import { computed, ref } from 'vue'
import { weddingData } from '@/data/wedding'
import {
  isSupabaseConfigured,
  supabase,
  type AttendanceStatus,
  type WishRow,
} from '@/lib/supabase'

const LOCAL_WISHES_STORAGE_KEY = 'wedding_wishes_mock_v1'
const RATE_LIMIT_STORAGE_KEY = 'wedding_wishes_last_submit_v1'

const DEFAULT_MOCK_WISHES: WishRow[] = [
  {
    id: 'mock-1',
    name: 'Rina & Keluarga',
    attendance: 'hadir',
    message:
      'Selamat menempuh hidup baru Ika & Candra! Semoga menjadi keluarga sakinah, mawaddah, warahmah.',
    is_approved: true,
    created_at: '2026-12-20T09:00:00.000Z',
  },
  {
    id: 'mock-2',
    name: 'Budi Santoso',
    attendance: 'tidak_hadir',
    message:
      'Mohon maaf belum bisa hadir langsung, tapi doa terbaik selalu menyertai kalian berdua.',
    is_approved: true,
    created_at: '2026-12-21T13:30:00.000Z',
  },
  {
    id: 'mock-3',
    name: 'Nadia Putri (Menunggu Moderasi)',
    attendance: 'hadir',
    message: 'InsyaAllah hadir di acara resepsi! Semoga lancar sampai hari H.',
    is_approved: false,
    created_at: '2026-12-22T16:45:00.000Z',
  },
]

export function sanitizeWishInput(value: string): string {
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function readLocalWishes(): WishRow[] {
  if (typeof window === 'undefined') return [...DEFAULT_MOCK_WISHES]
  try {
    const raw = window.localStorage.getItem(LOCAL_WISHES_STORAGE_KEY)
    if (!raw) {
      window.localStorage.setItem(LOCAL_WISHES_STORAGE_KEY, JSON.stringify(DEFAULT_MOCK_WISHES))
      return [...DEFAULT_MOCK_WISHES]
    }
    const parsed = JSON.parse(raw) as WishRow[]
    return Array.isArray(parsed) ? parsed : [...DEFAULT_MOCK_WISHES]
  } catch {
    return [...DEFAULT_MOCK_WISHES]
  }
}

function writeLocalWishes(rows: WishRow[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(LOCAL_WISHES_STORAGE_KEY, JSON.stringify(rows))
  } catch {
    // Ignore storage quota errors in preview mode
  }
}

export interface SubmitWishPayload {
  name: string
  attendance: AttendanceStatus
  message: string
}

export interface SubmitWishResult {
  ok: boolean
  message: string
}

export function useWishes(pageSize = weddingData.wishesConfig.pageSize) {
  const wishes = ref<WishRow[]>([])
  const adminWishes = ref<WishRow[]>([])
  const totalCount = ref(0)
  const currentPage = ref(1)
  const loading = ref(false)
  const submitting = ref(false)
  const error = ref<string | null>(null)

  const totalPages = computed(() => Math.max(1, Math.ceil(totalCount.value / pageSize)))

  const fetchApprovedWishes = async (page = 1) => {
    loading.value = true
    error.value = null
    currentPage.value = Math.max(1, page)

    const from = (currentPage.value - 1) * pageSize
    const to = from + pageSize - 1

    try {
      if (!isSupabaseConfigured || !supabase) {
        const allApproved = readLocalWishes()
          .filter((item) => item.is_approved)
          .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        totalCount.value = allApproved.length
        wishes.value = allApproved.slice(from, to + 1)
        return
      }

      const { data, count, error: sbError } = await supabase
        .from('wishes')
        .select('id, name, attendance, message, is_approved, created_at', { count: 'exact' })
        .eq('is_approved', true)
        .order('created_at', { ascending: false })
        .range(from, to)

      if (sbError) throw sbError

      wishes.value = (data ?? []) as WishRow[]
      totalCount.value = count ?? wishes.value.length
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal memuat ucapan.'
    } finally {
      loading.value = false
    }
  }

  const checkRateLimit = (): number => {
    if (typeof window === 'undefined') return 0
    try {
      const last = Number(window.localStorage.getItem(RATE_LIMIT_STORAGE_KEY) || '0')
      const elapsedSec = (Date.now() - last) / 1000
      const remaining = Math.ceil(weddingData.wishesConfig.cooldownSeconds - elapsedSec)
      return remaining > 0 ? remaining : 0
    } catch {
      return 0
    }
  }

  const markRateLimit = () => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(RATE_LIMIT_STORAGE_KEY, String(Date.now()))
    } catch {
      // Ignore storage errors
    }
  }

  const submitWish = async (payload: SubmitWishPayload): Promise<SubmitWishResult> => {
    const cleanName = sanitizeWishInput(payload.name)
    const cleanMessage = sanitizeWishInput(payload.message)
    const { maxNameLength, maxMessageLength, minMessageLength } = weddingData.wishesConfig

    if (!cleanName || cleanName.length > maxNameLength) {
      return {
        ok: false,
        message: `Nama wajib diisi (maksimal ${maxNameLength} karakter).`,
      }
    }

    if (cleanMessage.length < minMessageLength || cleanMessage.length > maxMessageLength) {
      return {
        ok: false,
        message: `Ucapan harus antara ${minMessageLength} hingga ${maxMessageLength} karakter.`,
      }
    }

    if (payload.attendance !== 'hadir' && payload.attendance !== 'tidak_hadir') {
      return {
        ok: false,
        message: 'Pilih status kehadiran yang valid.',
      }
    }

    const waitSeconds = checkRateLimit()
    if (waitSeconds > 0) {
      return {
        ok: false,
        message: `Mohon tunggu ${waitSeconds} detik sebelum mengirim ucapan lagi.`,
      }
    }

    submitting.value = true
    error.value = null

    try {
      if (!isSupabaseConfigured || !supabase) {
        const current = readLocalWishes()
        const newRow: WishRow = {
          id: `local-${Date.now()}`,
          name: cleanName,
          attendance: payload.attendance,
          message: cleanMessage,
          is_approved: false,
          created_at: new Date().toISOString(),
        }
        writeLocalWishes([newRow, ...current])
        markRateLimit()
        return {
          ok: true,
          message:
            'Terima kasih! Ucapan Anda tersimpan (mode preview lokal) dan menunggu moderasi.',
        }
      }

      const { error: sbError } = await supabase.from('wishes').insert({
        name: cleanName,
        attendance: payload.attendance,
        message: cleanMessage,
        is_approved: false,
      })

      if (sbError) throw sbError

      markRateLimit()
      return {
        ok: true,
        message: weddingData.wishesConfig.moderationNotice,
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal mengirim ucapan.'
      error.value = msg
      return { ok: false, message: msg }
    } finally {
      submitting.value = false
    }
  }

  // Admin moderation functions
  const fetchAllWishesForAdmin = async () => {
    loading.value = true
    error.value = null

    try {
      if (!isSupabaseConfigured || !supabase) {
        adminWishes.value = readLocalWishes().sort(
          (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
        )
        return
      }

      const { data, error: sbError } = await supabase
        .from('wishes')
        .select('id, name, attendance, message, is_approved, created_at')
        .order('created_at', { ascending: false })

      if (sbError) throw sbError
      adminWishes.value = (data ?? []) as WishRow[]
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal memuat daftar moderasi.'
    } finally {
      loading.value = false
    }
  }

  const setWishApproval = async (id: string, isApproved: boolean): Promise<boolean> => {
    error.value = null
    try {
      if (!isSupabaseConfigured || !supabase) {
        const updated = readLocalWishes().map((row) =>
          row.id === id ? { ...row, is_approved: isApproved } : row,
        )
        writeLocalWishes(updated)
        adminWishes.value = updated
        return true
      }

      const { error: sbError } = await supabase
        .from('wishes')
        .update({ is_approved: isApproved })
        .eq('id', id)

      if (sbError) throw sbError

      adminWishes.value = adminWishes.value.map((row) =>
        row.id === id ? { ...row, is_approved: isApproved } : row,
      )
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal memperbarui status ucapan.'
      return false
    }
  }

  const deleteWish = async (id: string): Promise<boolean> => {
    error.value = null
    try {
      if (!isSupabaseConfigured || !supabase) {
        const filtered = readLocalWishes().filter((row) => row.id !== id)
        writeLocalWishes(filtered)
        adminWishes.value = filtered
        return true
      }

      const { error: sbError } = await supabase.from('wishes').delete().eq('id', id)
      if (sbError) throw sbError

      adminWishes.value = adminWishes.value.filter((row) => row.id !== id)
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menghapus ucapan.'
      return false
    }
  }

  return {
    wishes,
    adminWishes,
    totalCount,
    currentPage,
    totalPages,
    loading,
    submitting,
    error,
    isSupabaseConfigured,
    fetchApprovedWishes,
    submitWish,
    fetchAllWishesForAdmin,
    setWishApproval,
    deleteWish,
  }
}
