# Fainansu (ファイナンス)

Aplikasi **PWA (Progressive Web App)** pencatat keuangan pribadi khusus iPhone dengan aksen minimalis bernuansa Jepang (*Washi, Sumi & Shu-iro*).
Mendukung pencatatan **pemasukan** (*Uang Jajan* & *Lainnya*), **pengeluaran** (*Cash* & *Saldo Digital*), **batas budget** (*Harian, Mingguan, Bulanan*), **hutang/piutang** (otomatis potong saldo saat bayar/cicil), dan **tabungan**, lengkap dengan **analisis AI (Google Gemini)** serta input cepat lewat **iOS Shortcut**.

---

## Cara Menjalankan di Laptop (Demo Mode)

```bash
npm install
npm run dev
```

Buka **http://localhost:3000** di browser. Tanpa konfigurasi apa pun, aplikasi langsung berjalan dalam **Demo Mode**.

---

## Panduan Deploy ke Vercel & Pasang di iPhone

### 1. Siapkan Database Supabase
1. Buat project di [supabase.com](https://supabase.com) → buka **SQL Editor** → **New query**.
2. Salin seluruh isi file [`supabase/schema.sql`](./supabase/schema.sql), tempel ke editor, lalu klik **Run**.
3. Buka **Authentication → Providers → Email** → matikan **Confirm email** → klik **Save**.
4. Di **Project Settings → API**, salin **Project URL** (`https://xxxx.supabase.co`) dan **anon public key**.

### 2. Deploy ke Vercel
1. Push folder `fainansu` ini ke repositori **GitHub** baru kamu.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repositori `fainansu`.
3. Di bagian **Environment Variables**, masukkan 3 variabel berikut:
   - `NEXT_PUBLIC_SUPABASE_URL` *(isi dengan Project URL `https://xxxx.supabase.co`)*
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` *(isi dengan anon key `eyJ...`)*
   - `GEMINI_API_KEY` *(bisa menggunakan API key yang sama dengan Bilancio)*
4. Klik **Deploy**.
5. Buka alamat `.vercel.app` di **Safari iPhone** → ketuk **Share** → **Add to Home Screen**.

### 3. Pintasan iPhone (iOS Shortcut — 1 Aksi)
1. Buka aplikasi **Shortcuts (Pintasan)** di iPhone → ketuk **`+`**.
2. Tambahkan 1 aksi **Open URLs** dengan alamat `https://domain-fainansu-kamu.vercel.app/quick`.
3. *(Opsional)* Hubungkan ke **Settings iPhone → Accessibility → Touch → Back Tap → Double Tap**.
