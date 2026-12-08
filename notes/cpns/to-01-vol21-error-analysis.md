---
title: Analisis Kesalahan Tryout SKD 2026 Vol. 21 (TO 1 — Baseline)
domain: cpns
tryout: to-01-vol21
date: 2026-12-01
skor: "376/550 (TWK 85, TIU 100, TKP 191)"
status: baseline-verified
tags:
  - tryout
  - error-analysis
  - skd
  - baseline
related:
  - "[[to-01-vol21-extract]]"
  - "[[skd-learning-roadmap]]"
---

# Analisis Kesalahan: Tryout SKD 2026 Vol. 21 (TO 1)

Sumber mentah lengkap (110 soal + pembahasan): [[to-01-vol21-extract]].  
Peta belajar & log perbandingan lintas-tryout: [[skd-learning-roadmap]].

> [!NOTE]
> Kunci jawaban dan pembahasan mengikuti `viracun.id` apa adanya (tidak diverifikasi ke sumber eksternal). Hitungan matematis dan rekapitulasi jumlah soal per kategori yang diverifikasi ulang langsung dari ekstraksi diberi tanda ✔. Dugaan penyebab yang belum terbukti dari coretan atau data waktu diberi tanda **[Hipotesis]**.

> [!IMPORTANT]
> **Konteks Pengerjaan (dari info user):**
> - Ini adalah **tryout pertama** (baseline awal).
> - **Hanya soal matematika (`#47–57`, 11 soal: berhitung, perbandingan kuantitatif, perbandingan & laju kerja) yang dijawab asal-asalan**, karena memang ingin belajar dasar perhitungan dari awal.
> - Seluruh soal lainnya (`TWK #1–30`, `TIU non-matematika #31–46 & #58–65`, dan `TKP #66–110`) dikerjakan secara serius.
> - Oleh karena itu, kebenaran pada `#47, #50, #51, #55` (20 poin) tidak dihitung sebagai bukti penguasaan, dan kesalahan pada `#48, #49, #52, #53, #54, #56, #57` (35 poin hilang) **tidak didiagnosis** sebagai kesalahan pola pikir — hanya dituliskan prosedur penyelesaiannya yang benar untuk dipelajari setelah fondasi beres.

---

## 1. Ringkasan Skor & Peta Poin Hilang

- **Waktu pengerjaan:** Senin, 30 November 2026 | **Durasi:** `01:41:42` (batas paket: `01:40:00` / 100 menit) | **Ranking kartu tryout:** `#3596`

| Subtes | Capaian | Skor | Passing Grade | Margin PG | Poin Hilang |
|---|---|---:|---:|---:|---:|
| **TWK** | 17/30 benar (13 salah, 0 kosong) | 85 / 150 | 65 | +20 | 65 |
| **TIU** | 20/35 benar (14 salah, 1 kosong: `#61`) | 100 / 175 | 80 | +20 | 75 |
| **TKP** | 45 soal (5pt: 27, 4pt: 8, 3pt: 5, 2pt: 4, 1pt: 1) | 191 / 225 | 166 | +25 | 34 |
| **Total** | **109/110 dijawab** | **376 / 550** | **311** | **+65** | **174** |

### Breakdown Terverifikasi per Sub-Topik ✔

| Subtes & Topik | Rentang Soal | Capaian | Poin Hilang | Sifat |
|---|---|---|---:|---|
| **TWK — Pilar Negara** | #1–8 | 4/8 benar (salah: #1, 2, 3, 4) | 20 | Serius |
| **TWK — Bela Negara** | #9–14 | 3/6 benar (salah: #9, 13, 14) | 15 | Serius |
| **TWK — Bahasa Indonesia** | #15–19 | 3/5 benar (salah: #17, 19) | 10 | Serius |
| **TWK — Integritas** | #20–24 | 3/5 benar (salah: #23, 24) | 10 | Serius |
| **TWK — Nasionalisme** | #25–30 | 4/6 benar (salah: #26, 28) | 10 | Serius |
| **TIU — Analogi** | #31–34 | 3/4 benar (salah: #33) | 5 | Serius |
| **TIU — Silogisme** | #35–38 | 2/4 benar (salah: #35, 37) | 10 | Serius |
| **TIU — Penalaran Analitis** | #39–43 | 1/5 benar (salah: #39, 40, 41, 42; #43 rute benar) | 20 | Serius |
| **TIU — Deret Angka** | #44–46 | 3/3 benar | 0 | Serius |
| **TIU — Berhitung & Pecahan** | #47–50 | 2/4 benar (#47, 50 benar; #48, 49 salah) | 10 | **Ngasal** |
| **TIU — Perbandingan Kuantitatif** | #51–54 | 1/4 benar (#51 benar; #52, 53, 54 salah) | 15 | **Ngasal** |
| **TIU — Perbandingan & Laju Kerja** | #55–57 | 1/3 benar (#55 benar; #56, 57 salah) | 10 | **Ngasal** |
| **TIU — Interpretasi Tabel** | #58–59 | 2/2 benar | 0 | Serius |
| **TIU — Figural** | #60–65 | 5/6 benar (#61 kosong) | 5 | Serius |
| **TKP — Anti Radikalisme** | #103–110 | 29/40 (5pt: 2/8) | 11 | Serius |
| **TKP — Profesionalisme** | #81–88 | 30/40 (5pt: 4/8) | 10 | Serius |
| **TKP — TIK** | #96–102 | 30/35 (5pt: 4/7) | 5 | Serius |
| **TKP — Sosial Budaya** | #89–95 | 31/35 (5pt: 5/7) | 4 | Serius |
| **TKP — Jejaring Kerja** | #74–80 | 32/35 (5pt: 5/7) | 3 | Serius |
| **TKP — Pelayanan Publik** | #66–73 | 39/40 (5pt: 7/8; #72 = 4pt) | 1 | Serius |

---

## 2. Klasifikasi Akar Masalah ("Jam Terbang vs Mental Model")

Untuk soal yang dikerjakan serius, pola kesalahan terbagi jelas menjadi kategori berikut:

| Kategori Error | Soal | Jumlah & Poin | Bukti & Mekanisme |
|---|---|---:|---|
| **Salah aturan (mental model)** | `#35, #37` (silogisme) | 2 (10 pt) | Kesalahan cermin: `#35` ragu menarik kesimpulan *modus tollens* (`¬Q ⟹ ¬P`), sedangkan `#37` melakukan *affirming the consequent* (`Q ⟹ pasti P`). |
| **Salah aturan (mental model)** | `#17, #19` (B. Indonesia) | 2 (10 pt) | `#17` menghapus `"mereka"` tapi menyisakan `"untuk"` setelah `"diharapkan"`; `#19` melewatkan kata penilai `"cukup efektif"` pada kalimat `(5)`. |
| **Tidak ada prosedur (skema baku)** | `#39, #40, #41, #42` (penalaran analitis) | 4 (20 pt) | **0/4 benar** untuk soal menyusun posisi dari teks (meja bundar, antrean, grid 2×4), padahal `#43` (rute yang gambarnya sudah tersedia di soal) benar. |
| **Salah baca target / level abstraksi** | `#1, #2, #3, #4, #9, #13, #14, #23, #24, #26` (TWK) | 10 (50 pt) | Memilih gejala teknis alih-alih norma yang belum terpenuhi, memilih rumusan terlalu umum/abstrak, atau melewatkan kata pembeda soal (`kualitas`, `tekanan`, `tidak ada yang tahu`). |
| **Kunci ambigu / dapat diperdebatkan** | `#28` (TWK), `#33` (analogi) | 2 (10 pt) | Selisih makna antar-opsi cukup tipis; prioritas rendah untuk dipelajari mendalam. |
| **Kosong (indikasi faktor waktu)** | `#61` (figural) | 1 (5 pt) | Total durasi lewat 100 menit (`01:41:42`); perlu dikonfirmasi dengan data waktu per soal `/statistik`. |
| **Ngasal (belum bisa didiagnosis)** | `#47–57` (matematika) | 7 salah (35 pt) + 4 kebetulan benar | User mengonfirmasi belum menguasai pecahan, konversi persen/desimal, dan prosedur pembagian. |

**Catatan pola huruf [Hipotesis]:** Pada 13 soal TWK yang salah, **7 kali** pilihan jatuh ke **A** (sedangkan kunci benar A hanya 1 kali). Pada TKP, **5 soal berurutan** (`#103–107`) seluruhnya dijawab **C** dan kelimanya tidak mendapat 5 poin. Ini menunjukkan indikasi berhenti pada opsi pertama yang masuk akal (*satisficing*) atau terburu-buru.

---

## 3. Daftar Soal Salah & Kurang Poin

### A. TWK dan TIU (28 Soal)

| # | Topik | Kamu → Kunci | Klasifikasi & Akar Masalah |
|---|---|---|---|
| 1 | Pilar: pendidikan | A → B | **Salah abstraksi/target:** memilih gejala (akses); soal menyebut *kualitas* dan belum optimalnya hak konstitusional. |
| 2 | Pilar: kepastian hukum | E → C | **Salah abstraksi:** mengambil faktor sekunder ("dinamika sosial"); inti keadilan hukum adalah kesetaraan di hadapan hukum. |
| 3 | Sila ke-5 | A → E | **Salah abstraksi:** mengambil aspek parsial ("distribusi"), bukan prinsip keadilan menyeluruh. |
| 4 | Sila ke-2 | A → B | **Salah abstraksi:** mengambil "kurang memahami perbedaan", bukan akar etika (kebebasan tanpa tanggung jawab moral). |
| 9 | Bela negara Ps 27(3) | E → C | **Salah abstraksi:** opsi E terlalu abstrak; soal menanyakan bentuk implementasi konkret sesuai profesi. |
| 13 | Bela negara Ps 30(1) | A → C | **Salah abstraksi:** hambatan utama adalah persepsi bahwa pertahanan hanya urusan aparat (menegasikan *"tiap-tiap warga negara"*). |
| 14 | Bung Tomo | A → B | **Salah target:** nilai tokoh yang diuji adalah membangkitkan kesadaran kolektif/persatuan, bukan sekadar kritik. |
| 17 | Kalimat efektif | A → D | **Salah aturan:** lupa membuang kata mubazir `"untuk"` setelah `"diharapkan"`. |
| 19 | Fakta vs opini | A → B | **Salah aturan:** melewatkan kalimat `(5)` sebagai opini evaluatif (`"cukup efektif"`). |
| 23 | Integritas, F. Kaisiepo | D → C | **Salah baca kata pembeda:** ciri utama narasi adalah *"di tengah tekanan"* → keteguhan tanpa terpengaruh tekanan. |
| 24 | Integritas, kasir | C → B | **Salah baca kata pembeda:** ciri utama situasi adalah *"tidak ada yang mengetahui"* → patuh aturan tanpa pengawasan. |
| 26 | Sumpah Pemuda | C → A | **Salah abstraksi:** memilih gejala ("penggunaan isu identitas") alih-alih akar ("melemahnya kesadaran identitas nasional"). |
| 28 | Nasionalisme perbatasan | B → E | **Ambigu:** B (edukasi + perbaiki distribusi) sangat dekat dengan E (kolaborasi lintas sektor). |
| 33 | Analogi kalimat | B → C | **Ambigu:** roti–mie ("olahan tepung") dipetakan ke sosis–nugget ("olahan daging"), sedangkan teh–kopi dianggap berbeda jenis bahan olahan. |
| 35 | Silogisme | E → B | **Salah aturan:** tidak menerapkan *modus tollens* (`olahraga → stamina → mampu lari`, fakta `¬lari` ⟹ `¬rutin olahraga`). |
| 37 | Silogisme | A → C | **Salah aturan:** *affirming the consequent* (`ekskul → banyak teman`, fakta `banyak teman` ⟹ belum tentu ikut ekskul). |
| 39 | Meja bundar (8 kursi) | A → D | **Tanpa prosedur skema baku.** |
| 40 | Urutan wawancara (7 org) | B → C | **Tanpa prosedur skema baku.** (Urutan valid: `Rizky–Sherly–Qona–Lily–Krisna–Bimo–Devi`, Lily ke-4). |
| 41 | Meja bundar (8 kursi) | D → B | **Tanpa prosedur skema baku.** |
| 42 | Posisi buah (2×4) | E → D | **Tanpa prosedur skema baku.** |
| 48 | Hitung pecahan | D → E | **Dijawab ngasal.** Hasil benar ✔: `3`. |
| 49 | Hitung pecahan | C → E | **Dijawab ngasal.** Hasil benar ✔: `1 3/4`. |
| 52 | Perbandingan kuantitatif | A → C | **Dijawab ngasal.** Nilai ✔: `X = 3/4, Y = 2/3`; uji opsi: `2X < 3Y` (`1,5 < 2`). |
| 53 | Waktu tempuh (`X` vs `Y`) | D → E | **Dijawab ngasal.** Nilai ✔: `X = 225 menit, Y = 240 menit` → `X − Y < 0`. |
| 54 | Diskon (`A` vs `B`) | B → D | **Dijawab ngasal.** Nilai ✔: `A = 200.000, B = 255.000`; uji opsi: `2A > B`. |
| 56 | Pekerja & proyek berhenti | C → D | **Dijawab ngasal.** Total `440` orang-hari, sisa `240` dalam `6 hari` → butuh `40` pekerja → tambah `20 orang` ✔. |
| 57 | Pekerjaan bersama | C → D | **Dijawab ngasal.** `1/4 + 1/6 = 5/12` bagian/jam → `12/5 = 2,4 jam = 2 jam 24 menit` ✔. |
| 61 | Figural deret gambar | `-` → E | **Kosong.** Dua pola terpisah: pergeseran posisi belah ketupat & siklus elemen berwarna hitam. |

### B. TKP (18 Soal Kurang dari 5 Poin — Hilang 34 Poin)

| # | Aspek | Kamu → 5 Poin | Hilang | Pola yang Meleset |
|---|---|---|---:|---|
| 72 | Pelayanan Publik | D (4) → E | 1 | Baru menjelaskan sistem (4pt); 5pt membantu pengajuan pemeriksaan meter sesuai prosedur. |
| 75 | Jejaring Kerja | B (4) → D | 1 | Diskusi terbuka seluruh tim (4pt) tidak langsung ke sumber konflik; 5pt ajak senior jadi mentor secara personal. |
| 79 | Jejaring Kerja | D (3) → C | 2 | Mengambil alih tugas CS (3pt); 5pt panggil CS dengan prasangka baik (tetap hormati pembagian tugas). |
| 81 | Profesionalisme | D (1) → E | 4 | Melempar tugas sendiri ke rekan demi tugas non-urgen (1pt); 5pt prioritaskan tugas utama sendiri. |
| 82 | Profesionalisme | D (3) → B | 2 | Meminjam mobil dinas atasan (3pt); 5pt cari transportasi mandiri agar tugas survei tetap jalan. |
| 86 | Profesionalisme | A (2) → C | 3 | Pasif hanya menerima penilaian (2pt); 5pt proaktif minta saran rekan yang lebih baik. |
| 88 | Profesionalisme | B (4) → D | 1 | Langsung menegur rekan (4pt) sebelum mengumpulkan bukti konkret (5pt). |
| 93 | Sosial Budaya | D (4) → E | 1 | Langsung menasihati (4pt) tanpa menanyakan dulu apakah sedang ada urusan penting (5pt). |
| 94 | Sosial Budaya | C (2) → A | 3 | Mengajukan protes ke PDAM (2pt); 5pt adaptif menampung cadangan air malam hari. |
| 98 | TIK | E (3) → C | 2 | Membuat panduan tertulis (3pt); 5pt mengusulkan layanan bantuan langsung (*helpdesk*) bagi pengguna. |
| 99 | TIK | D (4) → E | 1 | Imbauan umum agar kritis (4pt); 5pt sebar ulang informasi resmi + penjelasan korektif. |
| 100 | TIK | D (3) → B | 2 | Baru memilah kegiatan (3pt); 5pt aplikasi langsung email dan aktivitas kerja daring. |
| 103 | Anti Radikalisme | C (4) → D | 1 | Klarifikasi kasus tunggal (4pt); 5pt konten edukatif preventif mengenali ciri propaganda radikal. |
| 104 | Anti Radikalisme | C (2) → A | 3 | Pembicaraan pribadi oleh guru (2pt); 5pt usulkan seminar/sosialisasi resmi pihak sekolah. |
| 105 | Anti Radikalisme | C (3) → A | 2 | Diskusi pribadi ke individu (3pt); 5pt usulkan sosialisasi kebangsaan ke seluruh pegawai tanpa menstigma. |
| 106 | Anti Radikalisme | C (4) → D | 1 | Meredam gosip warga saja (4pt); 5pt koordinasi tokoh/aparat untuk kewaspadaan + pendekatan persuasif. |
| 107 | Anti Radikalisme | C (4) → B | 1 | Langsung melapor ke aparat desa hanya karena penampilan/sikap (4pt); 5pt cari tahu dengan mengakrabkan diri dulu. |
| 110 | Anti Radikalisme | D (2) → C | 3 | **Salah baca subjek:** soal tanya langkah *diri sendiri* agar tidak terlibat (pilih organisasi cermat), bukan melapor. |

---

## 4. Prosedur Perbaikan per Kategori (First Principles)

Detail latihan & urutan belajar terstruktur disimpan di [[skd-learning-roadmap]]. Ringkasan prinsip tiap kategori:

- **A. Penalaran Analitis (`#39–42`):** (1) Gambar skema kosong dulu sebelum membaca detail aturan; (2) kunci posisi mutlak, pasangan berhadapan `(i+4 mod 8)`, dan blok berurutan; (3) cek semua syarat terhadap susunan akhir sebelum memilih opsi.
- **B. Silogisme (`#35, #37`):** Ubah premis ke panah `P → Q`. Hanya terima *modus ponens* (`P ⟹ Q`) dan *modus tollens* (`¬Q ⟹ ¬P`). Tolak *affirming the consequent* dengan mencoba membuat 1 contoh tandingan.
- **C. Perbandingan & Proporsi (`#51–57`):** Turunkan dari besaran yang konstan (`Jarak = v×t`, `Kerja = orang×hari`, `Laju total = jumlah laju`). Untuk `X` vs `Y`, hitung nilai pasti lalu uji **tiap opsi sebagai pernyataan benar/salah**.
- **D. Aritmetika & Pecahan (`#47–50`):** Pahami persen (`/100`) dan desimal (`/10, /100, /1000`) sebagai pecahan; selesaikan `× ÷` sebelum `+ −`; tulis satu langkah per baris dan pagar dengan estimasi kasar.
- **E. TWK (`#1–4, 9, 13, 14, 23, 24, 26`):** Bedakan **norma inti yang belum terwujud** vs **gejala teknis**, kunci kata pembeda di soal, dan wajib evaluasi kelima opsi sebelum memilih.
- **F. Bahasa Indonesia (`#17, #19`):** Kalimat efektif diuji lewat selisih kata antar-opsi; fakta vs opini diuji dengan keberadaan data objektif vs kata penilai.
- **G. TKP (`#72–110`):** Hormati kepemilikan tugas, pilih aksi operasional langsung pada akar masalah, tahan pelaporan/penuduhan bila baru dugaan (edukasi institusional & persuasif), dan cek ulang siapa subjek pertanyaannya.
