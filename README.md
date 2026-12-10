# Massage Lexury Home Spa

Website resmi **Massage Lexury Home Spa** — layanan pijat dan spa mewah **khusus Home Service** (panggilan ke rumah, apartemen, dan hotel, tanpa menyediakan toko maupun kunjungan walk-in).

## Informasi Layanan

- **Nama Usaha:** Massage Lexury Home Spa
- **Domain Resmi:** `https://lexurymassage.my.id`
- **Basis Operasional Terapis (Tanpa Toko / Walk-In):** Jl. Cikini Raya No.105, RT.10/RW.4, Cikini, Kec. Menteng, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10330
- **WhatsApp Reservasi:** `0858-8168-5215`
- **Jam Operasional:** Buka 24 Jam / 7 Hari
- **Area Layanan Utama:** Menteng, Cikini, Gondangdia, Thamrin, Senen & Jakarta Pusat

## Daftar Perawatan & Durasi

### Perawatan Utama
- **Body Massage** — 90 Menit / 120 Menit
- **Swedish Massage** — 90 Menit / 120 Menit
- **Aromatherapy Massage** — 90 Menit / 120 Menit
- **Deep Tissue Massage** — 90 Menit / 120 Menit
- **Foot Reflexology** — 60 Menit / 90 Menit

### Perawatan Tambahan (Add-On)
- **Face Acupressure** — 30 Menit
- **Body Scrub** — +30 Menit

## Mengaktifkan Website di GitHub Pages (`lexurymassage.my.id`)

Proyek ini menggunakan **Vite + React + TypeScript**, sehingga perlu dibuild ke folder `dist/` melalui GitHub Actions agar dapat diakses di `https://lexurymassage.my.id` (bukan langsung membaca file sumber `src/main.tsx`):

1. Buka repositori di GitHub, lalu masuk ke **Settings → Pages**.
2. Pada bagian **Build and deployment → Source**, ubah dari *Deploy from a branch* menjadi **GitHub Actions**.
3. Pastikan file workflow `.github/workflows/deploy.yml` sudah ikut terunggah di repositori (branch `main`).
4. Pada bagian **Custom domain**, pastikan terisi `lexurymassage.my.id` dan centang **Enforce HTTPS**.
5. Tunggu proses workflow **Deploy to GitHub Pages** di tab **Actions** selesai (centang hijau), lalu buka kembali `https://lexurymassage.my.id`.

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Untuk membuat file produksi di folder `dist/`:

```bash
npm run build
```
