# Spesifikasi website

## 1. Struktur

| Alamat | Isi |
|---|---|
| `/` | Hero, Work, Service & Skill, Experience |
| `/contact` | Form dan link kontak |
| `/cv` | CV versi web |
| `/cv/print` | CV putih ukuran A4, sumber file PDF. Tidak ada di menu, `noindex` |

Navbar dan footer tampil di semua halaman kecuali `/cv/print`.

```
CLAUDE.md
docs/                       dokumen dan prototipe
tools/generate_blackhole.py menghitung bentuk black hole
public/blackhole/*.json     hasil skrip Python
public/cv/                  file PDF CV
src/
  app/                      page.tsx, contact/, cv/, cv/print/, api/contact/
  components/               Navbar, Footer, Hero, BlackHole, WorkGrid, WorkCard,
                            ServiceList, ExperienceList, ContactForm, Tag
  data/site.ts              satu-satunya sumber isi
  lib/blackhole/renderer.ts mesin gambar black hole, sudah jadi
```

File di `docs/`, `tools/`, `public/blackhole/`, dan `src/lib/blackhole/` sudah ada. `create-next-app` bisa menolak folder yang tidak kosong. Kalau begitu, buat project di folder sementara lalu pindahkan isinya ke sini tanpa menimpa file yang sudah ada.

## 2. Gaya

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `bg` | `#050403` | Latar semua halaman |
| `ink` | `#F7F3EA` | Teks utama |
| `dim` | `#B9B0A0` | Teks redup |
| `line` | `#2B2620` | Garis pemisah |
| `panel` | `#100D0A` | Latar kartu |
| `gold` | `#DC9638` | Penanda menu aktif, garis bawah link |
| `gold-light` | `#F5C469` | Fokus, link kontak, jabatan di CV |

- Website selalu gelap. Tidak ada tombol tema.
- Emas hanya untuk black hole dan penanda kecil.
- Font utama Hanken Grotesk (400, 500, 600). JetBrains Mono hanya untuk karakter black hole dan sampul sementara. Muat lewat `next/font`.
- Judul section: `clamp(38px, 6.4vw, 84px)`, tebal 500, jarak huruf -0.04em.
- Lebar isi maksimal 1240 px, jarak tepi `max(16px, 4vw)`.
- Kurva gerak `cubic-bezier(.6, 0, .2, 1)`, 0,5 sampai 0,6 detik untuk buka tutup.

## 3. Navbar
- Kiri: logo, link ke `/`. Logo asli menyusul, sementara teks "Logo".
- Tengah: Work, Service, Experience, CV. Kanan: tombol **Get in touch** ke `/contact`.
- Tetap di atas saat scroll. Transparan di atas hero, berlatar hitam dengan garis bawah tipis setelah scroll 60 px. Di halaman lain selalu berlatar hitam.
- Menu section yang sedang dilihat menyala dan bergaris bawah emas.
- Dari halaman lain, Work, Service, dan Experience membuka `/#work`, `/#service`, `/#experience`.
- Sampai lebar 700 px, menu masuk ke ikon menu. Tombol Get in touch tetap terlihat.

## 4. Hero
- Setinggi layar (`min(100svh, 1000px)`, minimal 560 px).
- Nama **SEPTINO BUDI** besar di tengah, menumpuk di atas black hole. Putih tulang, tebal 600, **tanpa garis tepi dan tanpa bayangan**.
- Kiri bawah: UI/UX Designer. Kanan bawah: Fullstack Web Developer.
- **Tidak ada tombol di hero.** Pengunjung scroll atau memakai navbar.
- Sampai 700 px, nama dipecah dua baris: SEPTINO lalu BUDI.
- Black hole: lihat `BLACKHOLE.md`.

## 5. Work
Empat kartu, dua per baris. Di bawah 620 px menjadi satu kolom.

Urutan: 1. Nika's Tomorrow, 2. Elite Muda Academy System, 3. Just Do It, 4. Public Report. Detailnya di `DATA.md`.

**Tertutup:** gambar sampul, nama proyek, kategori singkat, ikon tambah.

**Terbuka, urutannya:**
1. Gambar atau video besar
2. Deskripsi satu kalimat
3. Tech dan Tools, **dipisah**
4. Link: GitHub, demo, Figma, atau lainnya

Tidak ada bagian "Masalah" atau "Peran". Kelompok kosong dan link yang belum ada tidak ditampilkan.

**Gerakan saat diklik:** kartu melebar satu baris penuh dan meninggi sesuai isinya. Kartu lain bergeser ke bawah, tidak ditutupi.

| Dibuka | Baris 1 | Baris 2 | Baris 3 |
|---|---|---|---|
| Tidak ada | 1, 2 | 3, 4 | |
| 1 | **1** | 3, 2 | kosong, 4 |
| 2 | **2** | 1, 4 | 3, kosong |
| 3 | 1, 2 | **3** | kosong, 4 |
| 4 | 1, 2 | **4** | 3, kosong |

- Kartu yang tersisa sendirian **tetap kecil** di kolom asalnya. Jangan dilebarkan.
- Hanya satu kartu terbuka. Membuka kartu lain menutup yang sebelumnya. Klik ulang menutup.
- Setelah dibuka, halaman bergeser halus sampai bagian atas kartu terlihat di bawah navbar.
- Di HP, kartu hanya meninggi ke bawah.
- Tabel di atas mengubah posisi visual, bukan urutan DOM, supaya urutan tombol Tab tetap 1, 2, 3, 4.
- Game diberi keterangan "Final-year project, in development".
- Belum ada filter kategori.
- Sampul karakter di prototipe hanya sementara. Siapkan `cover` untuk screenshot atau video asli, dan pakai sampul karakter kalau `cover` kosong.

## 6. Service & Skill
Tiga baris teks besar: UI/UX design, Fullstack web development, Graphic design. **Game development tidak dicantumkan.**

- Dibuka dengan **klik** di semua perangkat. Tidak ada perilaku khusus saat hover.
- Detail terbuka di bawah barisnya: satu kalimat di kiri, lalu Skill, Tech, dan Tools di kanan.
- Semua tertutup saat pertama tampil. Hanya satu yang terbuka. Saat ada yang terbuka, baris lain meredup.
- Tech kosong (UI/UX dan Graphic design) tidak ditampilkan.
- Tidak ada link proyek dan tidak ada persentase skill.

Pembagian: **Skill** adalah yang bisa dilakukan. **Tech** adalah bahasa atau framework yang jadi bagian produk. **Tools** adalah aplikasi yang dipakai bekerja.

## 7. Experience
Tidak interaktif. Hanya entri yang ditandai tampil di website. Dua kelompok: **Work** di atas, **Education** di bawah, yang terbaru paling atas. Posisi ditulis paling besar, tahun di kanan, lalu tempat dan satu kalimat. Di HP, tahun pindah ke atas nama posisi.

## 8. Contact
- Kiri: judul, email dengan tombol Copy, GitHub, LinkedIn. Kanan: form.
- Form: Name, Email, Message, tombol Send message. Di HP, form di atas link kontak.
- Pesan kesalahan tampil di bawah kolomnya. Validasi juga dilakukan di server.
- Saat mengirim, tombol dinonaktifkan dan tulisannya berubah. Berhasil: tampilkan konfirmasi dan kosongkan form. Gagal: isi form tetap ada dan tampilkan alamat email.

`POST /api/contact`:
- Kirim lewat Resend (cek dokumentasi terbarunya). Domain sendiri **belum wajib**: tahap awal pengirimnya `onboarding@resend.dev`, yang hanya bisa mengirim ke email akun Resend Septino. Karena itu `CONTACT_TO_EMAIL` harus sama dengan email akun Resend. Setelah punya domain, cukup ganti `CONTACT_FROM_EMAIL`.
- Alamat pengunjung dipasang sebagai reply-to, bukan pengirim.
- Anti-spam: kolom tersembunyi yang harus kosong, batas panjang tiap kolom, dan batas jumlah kiriman per pengunjung. Penghitung di memori tidak andal di serverless, jadi ajukan pilihan ke Septino dulu.
- Kirim isi pesan sebagai teks biasa, bukan HTML.
- Variabel: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`. Sediakan `.env.example` tanpa nilai.

## 9. CV
**Versi web (`/cv`)**: latar hitam, teks putih, foto kecil (lebar 190 px, di HP 130 px). Kolom kiri: foto, kontak, skill, tech, tools. Kolom kanan: nama, jabatan, profil, pengalaman, pendidikan, proyek, sertifikasi. CV menampilkan semua entri pengalaman, termasuk yang hanya untuk CV. Tombol **Download PDF** di kanan atas, menggantikan tombol Web version dan PDF preview di prototipe.

Layout ini **masih usulan**. Tanyakan ke Septino sebelum menganggapnya final.

**Versi PDF**: tidak meniru versi web. Latar putih, teks hitam, satu kolom, satu halaman A4, tanpa foto, teks bisa diseleksi. Urutan: kontak, profil, pengalaman, pendidikan, proyek, skill, sertifikasi. Buat perintah `npm run cv:pdf` yang membuka `/cv/print` dengan Playwright di komputer lokal dan menyimpan `public/cv/Septino-Budi-CV.pdf`. Tombol Download PDF mengunduh file itu. Jalankan ulang setiap kali data berubah.

## 10. Footer
Satu baris: © tahun dan nama di kiri, lalu Email, GitHub, LinkedIn di kanan.

## 11. Data
Semua isi ada di `src/data/site.ts`:

```ts
export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;      // satu kalimat
  cover?: { src: string; alt: string; type: "image" | "video" };
  tech: string[];
  tools: string[];
  links: { label: string; href: string }[];
}
export interface Service {
  name: string;
  description: string;      // satu kalimat
  skills: string[];
  tech: string[];
  tools: string[];
}
export interface Experience {
  kind: "work" | "education";
  title: string;
  place: string;
  start: string;
  end: string | null;       // null berarti sekarang
  description: string;      // satu kalimat
  showOnSite: boolean;      // false: hanya di CV
}
export interface Certification {
  name: string;
  issuer: string;
  award?: boolean;          // penghargaan tampil paling atas
}
```

Tambahkan daftar sertifikasi dan objek profil: nama, dua jabatan, ringkasan, lokasi, email, GitHub, LinkedIn, foto. CV web, CV PDF, dan landing page membaca data yang sama.

**Yang sudah pasti:** nama Septino Budi, dua jabatannya, mahasiswa Teknologi Informasi Universitas Udayana, pengalaman sebagai graphic designer dan freelance fullstack web developer, serta nama dan urutan empat proyek.

**Yang masih harus diminta ke Septino.** Isi bagian ini di prototipe hanya contoh, jangan disalin sebagai data asli:
- [ ] Deskripsi, tech, tools, dan link tiap proyek
- [ ] Screenshot atau video proyek
- [ ] Daftar skill, tech, dan tools per service
- [ ] Tahun, tempat, dan satu kalimat untuk tiap pengalaman
- [ ] Email, GitHub, LinkedIn
- [ ] Logo, foto, dan ringkasan profil
- [ ] Nama domain

Sebelum rilis, pencarian `TODO` di `src/data/site.ts` harus kosong.

## 12. Kualitas
- Semua fungsi bisa dipakai dengan keyboard, fokus terlihat, dan tombol buka tutup memakai `aria-expanded`.
- `prefers-reduced-motion`: ledakan dilewati, black hole diam, transisi dimatikan.
- Tidak ada scroll ke samping mulai lebar 360 px. Area sentuh minimal 44 px.
- Nama di hero adalah `<h1>` asli, jadi tetap terbaca kalau JavaScript atau canvas gagal.
- Metadata, gambar Open Graph, sitemap, dan favicon untuk tiap halaman publik.
- Target Lighthouse 90 ke atas di HP untuk Performance, Accessibility, Best Practices, dan SEO.

## 13. Tahap pengerjaan
1. **Fondasi:** project, token gaya, font, `site.ts`, navbar, footer. *Selesai kalau* navigasi antarhalaman dan menu HP berjalan.
2. **Hero:** pasang black hole sesuai `BLACKHOLE.md`. *Selesai kalau* ledakan, putaran, dan ukuran sama dengan prototipe.
3. **Work:** kartu dan gerakannya. *Selesai kalau* kelima susunan di tabel benar di desktop dan HP.
4. **Service & Skill dan Experience.**
5. **Contact:** halaman, form, dan API. *Selesai kalau* email sungguhan diterima dan kondisi gagal sudah dicoba.
6. **CV:** halaman web dan perintah pembuat PDF. *Selesai kalau* PDF satu halaman dan teksnya bisa disalin.
7. **Rilis:** isi data asli, cek kualitas, deploy ke Vercel.
