<div align="center">
  <img src="./public/assets/himti-cover.webp" alt="HIMTI Paramadina — Neocosmic Showcase" width="100%" />

  <h1>HIMTI Paramadina — Neocosmic</h1>

  <p>
    Website resmi profil organisasi &amp; <strong>Himtipedia</strong> untuk
    Himpunan Mahasiswa Teknik Informatika Universitas Paramadina periode 2024/2025
    (<em># A Team Like No Other</em>).
  </p>
</div>

## Fitur &amp; Halaman

- **`/` — Compro Home (Desktop &amp; Mobile)**
  - Hero section dark theme (`#121316`) dengan aksen hijau (`#18A800`) dan floating navbar 3 kartu (desktop) / menu mobile hijau.
  - Upcoming Events (`HIMTI IT Fest Competition 4.0`, `HIMTI GO!`).
  - Read Our Articles dengan thumbnail `blog.png` dan tautan ke seluruh artikel.
  - Featured Programs, daftar mitra kerja sama (`in cooperation with`), bagian FAQs, dan footer alamat kampus.
- **`/himtipedia` — Himtipedia Home**
  - Tema terang (`#F8F8F8`) dengan hero foto tim, kolom pencarian interaktif, dan grid 6 kategori.
- **`/himtipedia/profil-organisasi` — Profil Organisasi**
  - Sidebar tahun kepengurusan (`2024/2025`–`2015/2016`), informasi organisasi, dan accordion interaktif (Nama Kabinet, Visi, Misi, Tujuan Strategis, serta Struktur Organisasi lengkap dengan Fungsi &amp; Wewenang tiap divisi).
- **`/himtipedia/kepengurusan` — Kepengurusan**
  - Sidebar tahun kepengurusan dan accordion daftar pengurus untuk Eksekutif serta 6 departemen.

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- Font **Poppins** via `next/font/google`

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser untuk melihat hasilnya.

### Build Produksi &amp; Lint

```bash
npm run lint
npm run build
npm run start
```
