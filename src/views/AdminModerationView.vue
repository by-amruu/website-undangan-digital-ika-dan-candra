<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { CheckCircle2, LogIn, LogOut, RefreshCw, ShieldCheck, Trash2, XCircle } from 'lucide-vue-next'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import { useWishes } from '@/composables/useWishes'

const email = ref('')
const password = ref('')
const authLoading = ref(false)
const authError = ref<string | null>(null)
const userEmail = ref<string | null>(null)
const filterTab = ref<'pending' | 'approved' | 'all'>('pending')

const {
  adminWishes,
  loading,
  error,
  fetchAllWishesForAdmin,
  setWishApproval,
  deleteWish,
} = useWishes()

const isAuthenticated = computed(() => !isSupabaseConfigured || Boolean(userEmail.value))

const filteredWishes = computed(() => {
  if (filterTab.value === 'pending') {
    return adminWishes.value.filter((item) => !item.is_approved)
  }
  if (filterTab.value === 'approved') {
    return adminWishes.value.filter((item) => item.is_approved)
  }
  return adminWishes.value
})

const pendingCount = computed(() => adminWishes.value.filter((item) => !item.is_approved).length)
const approvedCount = computed(() => adminWishes.value.filter((item) => item.is_approved).length)

const checkSession = async () => {
  if (!isSupabaseConfigured || !supabase) {
    await fetchAllWishesForAdmin()
    return
  }

  const { data } = await supabase.auth.getSession()
  userEmail.value = data.session?.user?.email ?? null
  if (userEmail.value) {
    await fetchAllWishesForAdmin()
  }
}

const handleLogin = async () => {
  if (!supabase) return
  authLoading.value = true
  authError.value = null

  try {
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.value.trim(),
      password: password.value,
    })
    if (signInError) throw signInError
    userEmail.value = data.user?.email ?? null
    password.value = ''
    await fetchAllWishesForAdmin()
  } catch (err) {
    authError.value = err instanceof Error ? err.message : 'Gagal masuk ke akun admin.'
  } finally {
    authLoading.value = false
  }
}

const handleLogout = async () => {
  if (!supabase) return
  await supabase.auth.signOut()
  userEmail.value = null
  adminWishes.value = []
}

const handleDelete = async (id: string) => {
  if (typeof window !== 'undefined' && !window.confirm('Hapus ucapan ini secara permanen?')) {
    return
  }
  await deleteWish(id)
}

onMounted(() => {
  void checkSession()
})
</script>

<template>
  <main class="min-h-screen bg-stone-50 text-stone-900 py-10 px-4">
    <div class="max-w-3xl mx-auto space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-stone-500">
            <ShieldCheck class="w-4 h-4" />
            Moderasi Ucapan
          </div>
          <h1 class="text-2xl font-semibold tracking-tight">Panel Admin Wedding Wishes</h1>
        </div>

        <div v-if="isSupabaseConfigured && userEmail" class="flex items-center gap-3">
          <span class="text-xs text-stone-600">{{ userEmail }}</span>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
            @click="handleLogout"
          >
            <LogOut class="w-3.5 h-3.5" />
            Keluar
          </button>
        </div>
      </header>

      <div
        v-if="!isSupabaseConfigured"
        class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
      >
        <strong>Mode Preview Lokal:</strong> Environment variable Supabase belum dikonfigurasi.
        Perubahan moderasi disimpan sementara di <code class="font-mono">localStorage</code> browser ini.
      </div>

      <!-- Login Form (when Supabase is configured and not signed in) -->
      <section
        v-if="!isAuthenticated"
        class="bg-white border border-stone-200 rounded-xl p-6 shadow-xs max-w-md mx-auto space-y-4"
      >
        <h2 class="text-lg font-semibold">Masuk sebagai Admin</h2>
        <p class="text-xs text-stone-600">
          Gunakan akun admin yang terdaftar di Supabase Authentication.
        </p>

        <form class="space-y-3" @submit.prevent="handleLogin">
          <div class="space-y-1">
            <label for="admin-email" class="block text-sm font-medium text-stone-700">Email</label>
            <input
              id="admin-email"
              v-model="email"
              type="email"
              required
              autocomplete="email"
              class="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
            />
          </div>

          <div class="space-y-1">
            <label for="admin-password" class="block text-sm font-medium text-stone-700">
              Password
            </label>
            <input
              id="admin-password"
              v-model="password"
              type="password"
              required
              autocomplete="current-password"
              class="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
            />
          </div>

          <p v-if="authError" class="text-xs text-red-600">{{ authError }}</p>

          <button
            type="submit"
            :disabled="authLoading"
            class="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-800 disabled:opacity-50 cursor-pointer"
          >
            <LogIn class="w-4 h-4" />
            {{ authLoading ? 'Memproses...' : 'Masuk' }}
          </button>
        </form>
      </section>

      <!-- Moderation List -->
      <section v-else class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="inline-flex rounded-lg border border-stone-200 bg-white p-1 text-xs">
            <button
              type="button"
              class="rounded-md px-3 py-1.5 font-medium cursor-pointer"
              :class="filterTab === 'pending' ? 'bg-stone-900 text-white' : 'text-stone-600'"
              @click="filterTab = 'pending'"
            >
              Menunggu ({{ pendingCount }})
            </button>
            <button
              type="button"
              class="rounded-md px-3 py-1.5 font-medium cursor-pointer"
              :class="filterTab === 'approved' ? 'bg-stone-900 text-white' : 'text-stone-600'"
              @click="filterTab = 'approved'"
            >
              Disetujui ({{ approvedCount }})
            </button>
            <button
              type="button"
              class="rounded-md px-3 py-1.5 font-medium cursor-pointer"
              :class="filterTab === 'all' ? 'bg-stone-900 text-white' : 'text-stone-600'"
              @click="filterTab = 'all'"
            >
              Semua ({{ adminWishes.length }})
            </button>
          </div>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
            @click="fetchAllWishesForAdmin"
          >
            <RefreshCw class="w-3.5 h-3.5" :class="{ 'animate-spin': loading }" />
            Muat Ulang
          </button>
        </div>

        <p v-if="error" class="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          {{ error }}
        </p>

        <div
          v-if="!loading && filteredWishes.length === 0"
          class="rounded-xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-500"
        >
          Tidak ada ucapan pada kategori ini.
        </div>

        <ul v-else class="space-y-3">
          <li
            v-for="wish in filteredWishes"
            :key="wish.id"
            class="rounded-xl border border-stone-200 bg-white p-4 shadow-xs space-y-2"
          >
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p class="font-medium text-sm text-stone-900">{{ wish.name }}</p>
                <p class="text-xs text-stone-500">
                  {{ wish.attendance === 'hadir' ? 'Hadir' : 'Tidak Hadir' }} ·
                  {{ new Date(wish.created_at).toLocaleString('id-ID') }}
                </p>
              </div>
              <span
                class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                :class="
                  wish.is_approved
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                "
              >
                {{ wish.is_approved ? 'Disetujui' : 'Menunggu' }}
              </span>
            </div>

            <p class="text-sm text-stone-700 whitespace-pre-line">{{ wish.message }}</p>

            <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100">
              <button
                v-if="!wish.is_approved"
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 cursor-pointer"
                @click="setWishApproval(wish.id, true)"
              >
                <CheckCircle2 class="w-3.5 h-3.5" />
                Setujui
              </button>
              <button
                v-else
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
                @click="setWishApproval(wish.id, false)"
              >
                <XCircle class="w-3.5 h-3.5" />
                Sembunyikan
              </button>

              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer ml-auto"
                @click="handleDelete(wish.id)"
              >
                <Trash2 class="w-3.5 h-3.5" />
                Hapus
              </button>
            </div>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>
