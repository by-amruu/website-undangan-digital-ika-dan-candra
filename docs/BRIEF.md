# Brief Proyek — Website Undangan Nikah Digital (Ika & Candra)

## 1. Gambaran Umum
Website undangan pernikahan digital untuk **Ika & Candra** yang dibangun menggunakan Vue 3, TypeScript, Vite, Tailwind CSS, dan Supabase. Seluruh data konten dipisahkan di `src/data/wedding.ts` agar mudah diperbarui sebelum peluncuran.

## 2. Struktur 12 Bagian Undangan
1. **Cover**: Nama panggilan calon pengantin, tanggal acara, nama tamu dari query `?to=...` (fallback: `Bapak/Ibu/Saudara/i`), tombol *Buka Undangan* (memicu pemutaran audio latar).
2. **Hero & Countdown**: Foto utama dan hitung mundur menuju tanggal & jam target (ISO datetime).
3. **Foto Pre-Wedding & Ayat**: Foto pre-wedding, caption *We Found Love*, serta QS. Ar-Rum: 21 beserta terjemahan lengkap.
4. **We Are Getting Married**: Teks Arab *Bismillahirrahmanirrahim* dan salam pembuka.
5. **Profil Mempelai Wanita**: Nama lengkap, gelar opsional, nama orang tua (putri Bapak/Ibu), akun Instagram, foto.
6. **Profil Mempelai Pria**: Nama lengkap, gelar opsional, nama orang tua (putra Bapak/Ibu), akun Instagram, foto.
7. **Save the Date**: Detail **Akad Nikah**, **Resepsi**, dan **Ngunduh Mantu** (tanggal, jam, alamat, URL embed Google Maps, URL arah Google Maps, tombol simpan ke Google Calendar & unduh `.ics`).
8. **Love Story**: Linimasa singkat (Awal Bertemu, Lamaran, Menikah) + foto bersama.
9. **Gallery**: Daftar foto photobooth pre-wedding + caption, mendukung *lazy loading*.
10. **Wedding Wishes**: Formulir ucapan & konfirmasi kehadiran (`hadir` / `tidak_hadir`) dengan moderasi admin dan pagination.
11. **Wedding Gift**: Caption, 2 rekening bank calon pengantin (dengan tombol salin), serta alamat pengiriman kado.
12. **Closing**: Bagian *Kami yang Berbahagia*, ucapan terima kasih, foto penutup, kontak, kredit `Designed with love by : @by.amruu`, dan kontrol audio latar.

## 3. Keamanan & Privasi
- Tidak diindeks mesin pencari (`robots.txt` `Disallow: /` & `<meta name="robots" content="noindex, nofollow">`).
- Tidak ada API key rahasia atau `service_role` key di kode frontend.
- Database Supabase menggunakan Row Level Security (RLS):
  - Tamu (`anon`) hanya bisa mengirim ucapan baru (`is_approved = false`) dan membaca ucapan yang sudah disetujui (`is_approved = true`).
  - Admin (`authenticated`) dapat melihat semua ucapan, menyetujui/menolak, dan menghapus.

## 4. Alat Pendukung
- `/generator`: Membuat link personal (`/?to=Nama+Tamu`) dan menyalin template pesan WhatsApp.
- `/admin`: Login admin via Supabase Auth untuk moderasi ucapan masuk.
