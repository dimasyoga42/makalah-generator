---
name: format-makalah
description: Membuat berkas Word (.docx) makalah dengan format baku melalui skrip. Gunakan setelah isi makalah selesai disusun atau saat pengguna meminta format makalah dirapikan menjadi .docx.
---

# Format Makalah

## Aturan Kerapihan

- Jangan membuat berkas secara manual untuk menghindari pemeriksaan skrip.
- Jika skrip menolak, perbaiki isinya lalu jalankan ulang. Jangan mengarang sumber atau sitasi agar lolos.
- Tidak ada huruf tebal di dalam isi, baris kosong buatan, atau spasi ganda.
- Paragraf berisi satu gagasan, terdiri atas 3–6 kalimat.
- Poin hanya untuk urutan atau rincian, dengan bentuk kalimat yang sejajar.
- Judul subbab singkat dan tanpa tanda titik.
- Periksa setiap halaman hasil: tidak ada judul terpisah dari isinya, halaman kosong, atau sampul lebih dari satu halaman.

## 1. Persiapan

Skrip memerlukan Node.js dan paket `docx`. Jika belum ada, jalankan `npm install docx` di folder kerja.

## 2. Langkah Kerja

1. Tulis isi makalah ke `makalah.json` di folder kerja.
2. Salin `/skill/makalah/format makalah/scripts/buat-docx.mjs` ke folder kerja.
3. Jalankan `node buat-docx.mjs makalah.json makalah.docx`.
4. Buka hasilnya, lalu perbarui Daftar Isi (klik kanan, Update Field).

## 3. Struktur Data

| Kunci            | Isi                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------ |
| `judul`          | Judul makalah                                                                              |
| `logo`           | Lokasi berkas PNG logo, relatif terhadap `makalah.json`                                    |
| `sampul`         | `nama`, `npm`, `mata_kuliah`, `dosen`, `program_studi`, `fakultas`, `universitas`, `tahun` |
| `kata_pengantar` | Daftar paragraf                                                                            |
| `bab`            | Daftar bab berisi `nomor`, `judul`, dan `subbab`                                           |
| `bab[].subbab`   | Daftar berisi `judul` dan `isi`                                                            |
| `isi`            | Teks paragraf, atau `{ "poin": ["..."] }`                                                  |
| `daftar_pustaka` | Daftar entri APA                                                                           |

Skrip menolak berkas jika susunan bab tidak baku, entri pustaka tanpa tahun atau tautan, atau entri tidak dikutip dalam isi. Pemeriksaan sitasi ini hanya mencocokkan nama penulis pertama dan tahun, sehingga skill `periksa-makalah` tetap wajib dijalankan.

Apit istilah asing dan bagian miring pada referensi dengan tanda bintang, misalnya `*e-learning*`. Data sampul yang kosong otomatis diisi titik-titik. Subbab dinomori otomatis.
