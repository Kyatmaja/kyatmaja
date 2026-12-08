# Kyatmaja Lookman — Personal Website

Website profil profesional multi-halaman menggunakan Next.js App Router, TypeScript, dan Tailwind CSS.

## Halaman

- `/` — Home
- `/about` — About Me
- `/experience` — Professional Experience
- `/business` — Business & Leadership
- `/organizations` — Organizations & Activities
- `/academic` — Academic Profile
- `/publications` — Publications & Thought Leadership
- `/awards` — Awards & Recognition
- `/media` — Media & Social Media
- `/contact` — Contact

## Teknologi

- Next.js 15 (App Router)
- React 19 dan TypeScript
- Tailwind CSS
- Lucide React
- Static export (`output: 'export'`), tanpa database, backend, atau login pengunjung

## Menjalankan secara lokal

Gunakan Node.js versi LTS yang kompatibel, kemudian jalankan:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Untuk membuat hasil produksi:

```bash
npm run build
```

Karena `output: 'export'` aktif, hasil situs statis tersedia di folder `out/` dan dapat di-host pada layanan static hosting seperti Vercel.

## Konten dan privasi

Data profil disimpan di `src/data/profile.ts`. Alamat rumah, tanggal lahir, status keluarga, nomor telepon pribadi, dan email pribadi tidak dimasukkan sebagai konten publik. Periksa kembali seluruh informasi dan tautan sebelum publikasi.

Foto profil berada di `public/images/kyatmaja-lookman.jpg`.

## Catatan

Domain `kyatmaja.com` digunakan sebagai metadata sementara dan perlu disesuaikan jika domain final berbeda. Informasi perusahaan yang lebih rinci seperti deskripsi layanan, portofolio, dan logo perlu dikonfirmasi dari materi resmi sebelum ditambahkan.
