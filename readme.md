<p align="center">
  <img src="https://cdn.simpleicons.org/claude/D97757" alt="Logo Claude" width="140">
</p>

# Makalah Generator

<p align="center">
  <img src="https://img.shields.io/badge/Claude-Skill-D97757?logo=claude&logoColor=white" alt="Claude Skill">
  <img src="https://img.shields.io/badge/Bahasa-Indonesia-CE1126" alt="Bahasa Indonesia">
  <img src="https://img.shields.io/badge/Sitasi-APA-1F6FEB" alt="Sitasi APA">
  <img src="https://img.shields.io/badge/Output-.docx-2B579A" alt="Output .docx">
</p>

<p align="center">
  <a href="https://github.com/dimasyoga42/makalah-generator/commits/main"><img src="https://img.shields.io/github/last-commit/dimasyoga42/makalah-generator" alt="Commit terakhir"></a>
  <a href="https://github.com/dimasyoga42/makalah-generator/stargazers"><img src="https://img.shields.io/github/stars/dimasyoga42/makalah-generator" alt="Jumlah bintang"></a>
  <a href="https://github.com/dimasyoga42/makalah-generator/forks"><img src="https://img.shields.io/github/forks/dimasyoga42/makalah-generator" alt="Jumlah fork"></a>
  <a href="https://github.com/dimasyoga42/makalah-generator/issues"><img src="https://img.shields.io/github/issues/dimasyoga42/makalah-generator" alt="Jumlah issue"></a>
</p>

Skill untuk Claude yang membantu menyusun makalah kuliah berbahasa Indonesia secara bertahap, dengan referensi jurnal yang dapat diverifikasi, sitasi gaya APA, dan hasil akhir berkas Word (.docx).

Repositori ini berisi instruksi skill (`SKILL.md`), berkas referensi bahasa, dan skrip pembuat .docx. Tidak ada server yang perlu dijalankan.

## Fitur

- Penyusunan bertahap: judul, rumusan masalah, pilihan rancangan, rentang tahun referensi, dan data sampul.
- 2–4 rancangan latar belakang dan rumusan masalah untuk dipilih.
- Pencarian jurnal melalui Semantic Scholar dan Google Scholar, dengan pencarian lain sebagai cadangan.
- Larangan membuat referensi, kutipan, atau data fiktif.
- Izin pengguna diminta sebelum referensi web dipakai.
- Sitasi dan daftar pustaka gaya APA, disertai tautan unduh, DOI, atau halaman resmi.
- Pemeriksaan akhir untuk sitasi, data, tautan, format, dan nomor halaman.
- Referensi EYD V, kata baku, kalimat efektif, singkatan, sitasi, dan pola tulisan AI.

## Struktur Repositori

```
makalah-generator/
├── readme.md
├── logo/
│   └── UMPRI.png
└── skill/
    ├── SKILL (1).md
    ├── buat makalah/
    │   └── SKILL.md
    ├── cari referensi/
    │   └── SKILL.md
    ├── format makalah/
    │   ├── SKILL.md
    │   └── scripts/
    │       └── buat-docx.mjs
    ├── periksa makalah/
    │   └── SKILL.md
    └── refrensi/
        ├── ejan-eyd.md
        ├── kalimat-efektif.md
        ├── kata-baku.md
        ├── pola-ai.md
        ├── singkatan.md
        └── sitasi.md
```

## Referensi Bahasa

Dipakai oleh skill `periksa-makalah`.

| Berkas                        | Dipakai untuk                                                                                                                                                                                                                               |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `refrensi/ejan-eyd.md`        | Ejaan, tanda baca, angka, satuan, dan huruf miring                                                                                                                                                                                          |
| `refrensi/kata-baku.md`       | Kata baku dan peluluhan                                                                                                                                                                                                                     |
| `refrensi/kalimat-efektif.md` | Struktur dan keefektifan kalimat                                                                                                                                                                                                            |
| `refrensi/singkatan.md`       | Singkatan dan akronim                                                                                                                                                                                                                       |
| `refrensi/sitasi.md`          | Cara menyitir dan kutipan langsung                                                                                                                                                                                                          |
| `refrensi/pola-ai.md`         | Klise, kalke bahasa Inggris, dan klaim berlebihan                                                                                                                                                                                           |
| `refrensi/argumentasi.md`     | sebagai pedoman untuk membangun argumen dalam karya ilmiah secara logis, kritis, dan sistematis                                                                                                                                             |
| `refrensi/paragraf.md`        | sebagai pedoman untuk menyusun paragraf ilmiah yang sistematis, kohesif, koheren, dan efektif.                                                                                                                                              |
| `refrensi/kohesi.md`          | sebagai pedoman untuk menjaga keterkaitan antarkalimat dalam tulisan akademik melalui penggunaan kata penghubung, kata rujukan, pengulangan istilah, dan pelesapan yang tepat agar paragraf menjadi padu, jelas, dan mudah dipahami.        |
| `refrensi/koherensi.md`       | sebagai pedoman untuk memastikan hubungan gagasan antarkalimat, antarparagraf, dan antarbagian tulisan tersusun secara logis, sistematis, dan berkesinambungan sehingga pembahasan mudah dipahami serta memiliki alur penalaran yang jelas. |

## Pemasangan

### Claude Code

```bash
git clone https://github.com/dimasyoga42/makalah-generator.git
cd makalah-generator
mkdir -p ~/.claude/skills/membuat-makalah/assets/logo
cp "skill/buat makalah/SKILL.md" ~/.claude/skills/membuat-makalah/SKILL.md
cp logo/UMPRI.png ~/.claude/skills/membuat-makalah/assets/logo/
```

Setelah itu, jalankan `claude` di folder kerja Anda.

### Claude.ai

Jalankan perintah berikut dari folder repositori:

```bash
mkdir -p dist/membuat-makalah/assets/logo
cp "skill/buat makalah/SKILL.md" dist/membuat-makalah/SKILL.md
cp logo/UMPRI.png dist/membuat-makalah/assets/logo/
cd dist
zip -r membuat-makalah.zip membuat-makalah
```

Unggah `dist/membuat-makalah.zip` melalui pengaturan skill di Claude.ai, lalu aktifkan. Pastikan fitur eksekusi kode aktif agar berkas .docx dapat dibuat. Langkah terbaru tersedia di [dokumentasi skill](https://claude.com/docs/skills/how-to).

## Skill Tambahan

| Skill             | Fungsi                                                    |
| ----------------- | --------------------------------------------------------- |
| `cari-referensi`  | Mencari, memverifikasi, dan mencatat referensi jurnal     |
| `format-makalah`  | Membuat berkas .docx berformat baku melalui skrip Node.js |
| `periksa-makalah` | Memeriksa sitasi, sumber, struktur, bahasa, dan format    |

Pasang di Claude Code dari folder repositori:

```bash
mkdir -p ~/.claude/skills/cari-referensi ~/.claude/skills/format-makalah ~/.claude/skills/periksa-makalah
cp "skill/cari referensi/SKILL.md" ~/.claude/skills/cari-referensi/
cp -r "skill/format makalah/." ~/.claude/skills/format-makalah/
cp "skill/periksa makalah/SKILL.md" ~/.claude/skills/periksa-makalah/
cp -r skill/refrensi ~/.claude/skills/periksa-makalah/
```

Untuk Claude.ai, buat satu ZIP per skill:

```bash
mkdir -p dist/cari-referensi dist/format-makalah dist/periksa-makalah
cp "skill/cari referensi/SKILL.md" dist/cari-referensi/
cp -r "skill/format makalah/." dist/format-makalah/
cp "skill/periksa makalah/SKILL.md" dist/periksa-makalah/
cp -r skill/refrensi dist/periksa-makalah/
cd dist
zip -r cari-referensi.zip cari-referensi
zip -r format-makalah.zip format-makalah
zip -r periksa-makalah.zip periksa-makalah
cd ..
```

Skrip `buat-docx.mjs` memerlukan Node.js dan paket `docx`. Skrip menolak susunan bab yang tidak baku serta entri pustaka tanpa tahun, tanpa tautan, atau tidak dikutip, serta teks yang masih memuat penanda `[PERLU DATA]` atau `[PERLU RUJUKAN]`.

## Penggunaan

Tulis permintaan seperti biasa. Nama skill tidak perlu disebut.

```
Buatkan makalah tentang pengaruh media sosial terhadap minat baca mahasiswa.
```

Claude kemudian menanyakan secara bertahap:

1. Judul makalah.
2. Jumlah dan arah rumusan masalah.
3. Pilihan rancangan latar belakang dan rumusan masalah.
4. Rentang tahun referensi (bawaan: 5 tahun terakhir).
5. Nama, NPM, mata kuliah, dosen pengampu, program studi, fakultas, dan universitas.

Setelah data lengkap, Claude mencari referensi, menyusun makalah, dan melakukan pemeriksaan akhir. Data sampul yang belum ada diisi dengan titik-titik.

## Ketentuan Format

| Bagian           | Ketentuan                                    |
| ---------------- | -------------------------------------------- |
| Kertas           | A4                                           |
| Margin           | Kiri 4 cm, atas 4 cm, kanan 3 cm, bawah 3 cm |
| Huruf            | Times New Roman                              |
| Ukuran huruf     | Judul dan subbab 14 pt, isi 12 pt            |
| Spasi            | Isi 1,5 dan judul 1,0                        |
| Bahasa asing     | Ditulis miring                               |
| Penomoran subbab | 1.1, 1.2, 2.1, dan seterusnya                |
| Hasil akhir      | Berkas Word (.docx)                          |

## Struktur Makalah

1. Sampul
2. Kata Pengantar
3. Daftar Isi
4. BAB I Pendahuluan: Latar Belakang, Rumusan Masalah, Tujuan Penulisan
5. BAB II Pembahasan: satu subbab untuk setiap rumusan masalah
6. BAB III Penutup: Kesimpulan dan Saran
7. Daftar Pustaka

Latar belakang memuat 3–4 rujukan jurnal, dan setiap subbab Bab II memuat minimal 3 referensi ahli.

## Menyesuaikan Universitas

Logo bawaan adalah logo UMPRI. Untuk universitas lain, lampirkan logo Anda saat diminta, atau tambahkan berkasnya ke folder `logo` pada skill yang dipasang.

## Catatan

- Selalu periksa kembali isi, sitasi, dan tautan sebelum makalah dikumpulkan.
- Akses ke situs jurnal bergantung pada lingkungan tempat Claude dijalankan.
- Contoh makalah belum disertakan di repositori. Untuk menyamakan tata letak, tambahkan contoh ke folder `skill/sample` pada skill yang dipasang.
- Ikuti aturan dosen atau kampus mengenai penggunaan AI dalam tugas akademik.
