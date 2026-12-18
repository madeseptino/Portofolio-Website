# Black hole

Black hole tersusun dari huruf, angka, dan simbol. Bentuknya dihitung Python, gerakannya digambar TypeScript.

```
tools/generate_blackhole.py  ->  public/blackhole/desktop.json, mobile.json
                                              |
src/components/BlackHole.tsx  ->  src/lib/blackhole/renderer.ts  ->  <canvas>
```

| File | Status |
|---|---|
| `tools/generate_blackhole.py` | Sudah jadi dan teruji |
| `public/blackhole/*.json` | Sudah jadi (47 KB dan 20 KB sebelum kompresi) |
| `src/lib/blackhole/renderer.ts` | Sudah jadi dan teruji |
| `src/components/BlackHole.tsx` | **Perlu dibuat** |

Python tidak berjalan di website. Skripnya hanya dijalankan ulang kalau bentuknya mau diubah.

```bash
pip install numpy
python tools/generate_blackhole.py            # membuat ulang JSON
python tools/generate_blackhole.py --preview  # melihat bentuknya di terminal
```

## Cara kerjanya
1. Setiap karakter dianggap satu sinar cahaya dari kamera.
2. Python menelusuri sinar itu di sekitar lubang hitam Schwarzschild. Cahaya yang dibelokkan membuat bagian belakang piringan terlihat di atas dan bawah lubang.
3. Python mencatat titik sinar menembus piringan: jarak `R` dan sudut `phi`.
4. Browser memutar sudutnya. Bagian dalam berputar lebih cepat, dan satu sisi lebih terang karena efek Doppler.

## Format JSON
`cols`, `rows`, `step`, `aspect`, dan `cells`. Tiap sel: `[indeks, R*100, phi*1000, ...]`, dengan maksimal tiga pasang R dan phi. `indeks = baris * cols + kolom`.

## Urutan animasi

| Detik | Yang terjadi |
|---|---|
| 0 sampai 1 | Gelap dengan bintang, garis cahaya menggambar lingkaran |
| 0,9 sampai 1,7 | Cincin menebal dan menyala |
| 1,7 | **Ledakan:** gelombang karakter menyapu ke tepi layar, piringan menyebar |
| 1,9 sampai 2,7 | Nama muncul |
| 2,4 sampai 3,2 | Dua tag muncul |
| Seterusnya | Cahaya terus berputar |

## Aturan
- Lebar black hole tidak boleh melebihi tulisan SEPTINO BUDI, dan tidak boleh menyentuh navbar. Di HP boleh sedikit lebih lebar dari nama. Renderer sudah menghitungnya.
- Tidak ada interaksi kursor.
- Karakter di belakang nama sedikit diredupkan oleh renderer. Nama sendiri tidak diberi efek.
- Ledakan hanya pada kunjungan pertama dalam satu sesi (`sessionStorage`). Setelah itu langsung tampil utuh.
- Canvas memudar saat hero di-scroll.
- Animasi berhenti saat hero tidak terlihat.

## Tugas `BlackHole.tsx`
Komponen client. Urutannya:
1. Pilih `mobile.json` untuk lebar sampai 700 px, selain itu `desktop.json`.
2. Tunggu data **dan** kedua font selesai dimuat. Ukuran black hole diukur dari lebar nama, jadi font yang terlambat membuat ukurannya salah.
3. Panggil `createBlackHole`. `fontFamily` harus nama font yang sebenarnya, karena canvas tidak bisa membaca `var(--font-...)`.
4. `onReveal(name, tags)` mengatur opasitas nama dan tag langsung lewat `ref`, bukan state React, karena dipanggil setiap frame.
5. Pasang `IntersectionObserver` ke `setVisible` dan `ResizeObserver` ke `resize`. Abaikan perubahan tinggi kecil di HP akibat bilah alamat browser. Kalau lebar melewati 700 px, panggil `destroy` lalu buat ulang dengan data yang sesuai.
6. Panggil `destroy` dan lepas semua observer saat komponen dilepas. Strict Mode menjalankan effect dua kali saat pengembangan, jadi pastikan tidak ada dua animasi berjalan bersamaan dan jangan tandai ledakan "sudah dilihat" sebelum ledakannya benar-benar diputar.
7. Canvas diberi `aria-hidden="true"`.
8. Nama tidak boleh hilang permanen. Kalau data gagal dimuat, tampilkan nama dan tag seperti biasa.

`sessionStorage` bisa gagal di sebagian browser, jadi bungkus dengan `try/catch`.

## Kalau ingin mengubah tampilannya

| Yang diubah | Tempat | Perlu jalankan Python lagi |
|---|---|---|
| Kemiringan piringan | `TILT`, `ROLL` di Python | Ya |
| Kerapatan karakter | `VARIANTS` di Python | Ya |
| Warna | `GOLD` di renderer | Tidak |
| Karakter | `GLYPHS` di renderer | Tidak |
| Kecepatan putar | angka `6.5` dan `0.9` di `luminance` | Tidak |
| Ukuran | `span` di `layout` | Tidak |

`DISK_IN` dan `DISK_OUT` di Python berpasangan dengan angka di `luminance` (2.4 dan 13.5), jadi ubah keduanya bersamaan.

## Konsep
Terinspirasi dari reel Instagram @jin_22ee. Kode di sini ditulis dari awal, bukan salinan kode di reel tersebut.
