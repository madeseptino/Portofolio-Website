# Portofolio Septino Budi

Website portofolio dan CV untuk Septino Budi, UI/UX Designer dan Fullstack Web Developer. Tujuannya membantu Septino melamar kerja remote dan kerja kantor di Bali.

## Baca dulu sebelum menulis kode
1. `docs/SPEC.md`: isi, tampilan, dan perilaku semua halaman
2. `docs/BLACKHOLE.md`: animasi hero
3. `docs/prototype.html`: prototipe yang sudah disetujui. Buka di browser. Ini acuan tampilan dan gerakan.
4. `docs/DATA.md`: data asli Septino. Isi `src/data/site.ts` dari sini.

Kalau prototipe dan SPEC.md berbeda, ikuti SPEC.md.

## Stack
Next.js (App Router), TypeScript strict, Tailwind CSS. Pakai versi stabil terbaru dan ikuti dokumentasi resminya. Hosting di Vercel.

## Aturan
- **Jangan mengarang data.** Tahun, tempat kerja, deskripsi proyek, link, email, dan skill hanya boleh berasal dari Septino. Data yang belum ada tetap `TODO` di `src/data/site.ts`, lalu tanyakan.
- Semua isi berasal dari `src/data/site.ts`. Jangan menulis isi langsung di komponen.
- Teks website berbahasa Inggris. Jelaskan pekerjaanmu ke Septino dalam bahasa Indonesia.
- Black hole adalah satu-satunya animasi besar. Gerakan lain pendek dan halus.
- Jangan menambah fitur di luar SPEC.md tanpa bertanya.
- Jangan commit `.env.local` atau kunci API.
- Kode harus mudah dijelaskan Septino saat wawancara: nama jelas, komponen kecil, tanpa library yang tidak perlu.

## Cara bekerja
Kerjakan per tahap sesuai bagian "Tahap pengerjaan" di SPEC.md. Di akhir tiap tahap jalankan lint, typecheck, dan build, cek tampilan di lebar 390, 768, dan 1280 px, lalu berhenti dan minta Septino memeriksa.
