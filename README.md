# Website Undangan Digital — Ika & Candra

Fondasi aplikasi web undangan pernikahan digital berbasis **Vue 3 + TypeScript + Vite + Tailwind CSS + Supabase**.

## Fitur Utama (Tahap 1)

- **Data Terpusat (`src/data/wedding.ts`)**: Seluruh konten 12 bagian undangan dipisahkan dengan tipe TypeScript yang rapi dan data placeholder lengkap.
- **Privasi & SEO**: `public/robots.txt` (`Disallow: /`) dan `<meta name="robots" content="noindex, nofollow">` di `index.html`, dilengkapi Open Graph untuk preview WhatsApp.
- **Supabase + RLS (`supabase/schema.sql`)**:
  - Tabel `wishes` dengan moderasi (`is_approved` default `false`).
  - Publik (`anon`) hanya bisa `INSERT` dengan `is_approved = false` dan `SELECT` baris dengan `is_approved = true`.
  - Admin terautentikasi (`authenticated`) bisa melihat semua ucapan, menyetujui/menyembunyikan, dan menghapus.
  - Fallback otomatis ke mode lokal/mock jika environment variable Supabase belum diisi.
- **Composables (`src/composables/`)**:
  - `useGuestName`: membaca `?to=...` dengan sanitasi teks & fallback default.
  - `useCountdown`: hitung mundur hari, jam, menit, detik + status acara.
  - `useAudio`: kontrol play/pause/mute musik latar yang tahan error autoplay.
  - `useWishes`: fetch paginated, submit dengan sanitasi anti-XSS & client rate-limit, serta fungsi moderasi admin.
  - `useCalendar`: generator tautan Google Calendar dan unduhan file `.ics` untuk Akad, Resepsi, dan Ngunduh Mantu.
- **Rute Aplikasi**:
  - `/` — Kerangka halaman undangan (`InvitationView.vue`) siap dikembangkan UI-nya.
  - `/generator` — Generator tautan tamu (`?to=...`) & template pesan WhatsApp (`GeneratorView.vue`).
  - `/admin` — Panel login Supabase Auth & moderasi ucapan (`AdminModerationView.vue`).

## Menjalankan Secara Lokal

1. Salin file environment contoh:
   ```bash
   cp .env.example .env
   ```
   *(Opsional: biarkan kosong untuk menjalankan preview lokal dengan data ucapan mock/localStorage.)*

2. Install dependencies:
   ```bash
   npm install
   ```

3. Jalankan dev server:
   ```bash
   npm run dev
   ```

4. Type-check & Build:
   ```bash
   npm run type-check
   npm run build
   ```

## Setup Database Supabase

1. Buka SQL Editor di dashboard Supabase Anda.
2. Jalankan seluruh isi file [`supabase/schema.sql`](supabase/schema.sql).
3. Buat akun admin melalui **Authentication → Users** di Supabase untuk login ke halaman `/admin`.
4. Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` di `.env` lokal Anda (**jangan pernah** memasukkan `service_role` key atau meng-commit `.env`).
