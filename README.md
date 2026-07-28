# Wadah Aspirasi — HMPS PAI

Website satu halaman untuk menampung aspirasi mahasiswa Program Studi
Pendidikan Agama Islam. Setiap aspirasi yang dikirim lewat formulir akan
langsung diteruskan sebagai pesan ke **Telegram** pengurus HMPS PAI —
tidak perlu database atau backend tambahan.

Dibangun dengan Next.js 14 (App Router) + TypeScript + Tailwind CSS,
siap di-deploy ke **Vercel**.

---

## 1. Cara kerja singkat

1. Mahasiswa mengisi formulir di halaman utama (boleh anonim).
2. Formulir mengirim data ke `app/api/aspirasi/route.ts`.
3. Route itu meneruskan pesan ke Telegram lewat Bot API, ke chat/grup
   yang kamu tentukan.
4. Pengurus menerima notifikasi langsung di HP.

Tidak ada data yang disimpan di server — hanya diteruskan ke Telegram.
Jadi riwayat aspirasi akan tersimpan sebagai riwayat chat di Telegram.

---

## 2. Menjalankan di komputer sendiri (opsional)

```bash
npm install
cp .env.example .env.local
# isi .env.local dengan TELEGRAM_BOT_TOKEN dan TELEGRAM_CHAT_ID (lihat bagian 3)
npm run dev
```

Buka `http://localhost:3000`.

---

## 3. Membuat Bot Telegram (untuk menerima aspirasi)

### a. Buat bot lewat BotFather

1. Buka Telegram, cari **@BotFather**.
2. Kirim `/newbot`, ikuti instruksinya (beri nama & username bot).
3. BotFather akan memberikan **token**, contohnya:
   `123456789:AAExxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
   Simpan ini sebagai `TELEGRAM_BOT_TOKEN`.

### b. Dapatkan Chat ID tujuan

Pilih salah satu:

**Opsi A — Kirim ke chat pribadi admin**
1. Cari bot yang baru dibuat di Telegram, tekan **Start**.
2. Buka di browser:
   `https://api.telegram.org/bot<TOKEN>/getUpdates`
   (ganti `<TOKEN>` dengan token dari BotFather)
3. Cari nilai `"chat":{"id": ...}` pada hasilnya — itu `TELEGRAM_CHAT_ID` kamu.

**Opsi B — Kirim ke grup pengurus (disarankan)**
1. Buat grup Telegram khusus pengurus HMPS PAI.
2. Tambahkan bot ke grup tersebut.
3. Kirim pesan apa saja di grup itu.
4. Buka `https://api.telegram.org/bot<TOKEN>/getUpdates` di browser.
5. Cari `"chat":{"id": -100xxxxxxxxxx, "type":"group" ...}` — angka
   (biasanya diawali minus) itulah `TELEGRAM_CHAT_ID` grup kamu.

Jika `getUpdates` masih kosong, kirim ulang pesan ke bot/grup lalu refresh
halaman tersebut.

---

## 4. Deploy ke Vercel

1. **Push proyek ini ke GitHub** (buat repo baru, lalu upload seluruh
   folder ini).
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih
   repo GitHub tadi.
3. Saat konfigurasi, buka bagian **Environment Variables**, tambahkan:
   | Name | Value |
   |---|---|
   | `TELEGRAM_BOT_TOKEN` | token dari BotFather |
   | `TELEGRAM_CHAT_ID` | chat ID dari langkah 3b |
4. Klik **Deploy**. Tunggu proses build selesai.
5. Buka domain `.vercel.app` yang diberikan, coba kirim aspirasi —
   pesan harus langsung muncul di Telegram.

> Environment variables juga bisa ditambahkan/diubah kapan saja lewat
> **Project → Settings → Environment Variables**, lalu klik
> **Redeploy** agar perubahan berlaku.

---

## 5. Kustomisasi cepat

| Ingin ubah... | Di file... |
|---|---|
| Judul, sub-judul, teks halaman | `app/page.tsx` |
| Pilihan kategori aspirasi | `components/AspirationForm.tsx` (`KATEGORI_OPTIONS`) & `app/api/aspirasi/route.ts` (`KATEGORI_VALID`) |
| Warna & palet | `tailwind.config.ts` (bagian `colors`) |
| Font | `app/layout.tsx` |
| Format pesan yang masuk ke Telegram | `app/api/aspirasi/route.ts` |

---

## 6. Catatan keamanan

- Ada **honeypot field** tersembunyi untuk menyaring bot spam sederhana.
- Panjang pesan dibatasi 10–1000 karakter di sisi form maupun server.
- Untuk proteksi tambahan di kemudian hari, pertimbangkan menambah
  captcha (mis. Cloudflare Turnstile) atau rate limiting (mis. Vercel KV
  / Upstash) bila spam menjadi masalah.
