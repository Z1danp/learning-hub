---
title: Split vs Splitless, Mekanika Solvent Focusing, dan Rantai Efek Matriks Pekat pada GC-MS
domain: analytical_chemistry
technique: gc-ms
tags:
  - analytical-chemistry
  - gc-ms
  - first-principles
  - split-splitless
  - solvent-focusing
  - cold-trapping
  - matrix-effects
  - ion-source-fouling
  - chemical-background
date: 2026-11-28
status: draft
related:
  - "[[gc-inlet-dan-liner-dynamics]]"
  - "[[diagnostik-peak-tailing-dan-baseline-naik]]"
  - "[[capillary-column-dan-van-deemter]]"
  - "[[electron-ionization-physics]]"
  - "[[sistem-vakum-dan-transfer-line]]"
  - "[[single-quadrupole-mathieu-mechanics]]"
  - "[[hed-dan-electron-multiplier-detector]]"
  - "[[inlet-maintenance-dan-column-trimming]]"
  - "[[sample-prep-dan-derivatisasi-gc-ms]]"
---

# *Split vs Splitless*, *Solvent Focusing*, dan Rantai Efek Matriks Pekat pada GC-MS

> **One-Sentence Core Phenomenon:**  
> Pemilihan mode *split* vs *splitless* bukan ditentukan oleh kepekatan matriks semata, melainkan oleh keseimbangan antara batas kapasitas kolom kapiler, batas deteksi (LOD) analit, dan waktu tinggal di *liner* panas; sementara kelebihan beban matriks yang lolos masuk ke instrumen memicu rantai kerusakan beruntun dari *liner* dan kepala kolom GC hingga ke *ion source*, pompa mekanik, kuadrupol, dan *electron multiplier* di sisi vakum MS.

---

## 1. Submarine Deconstruction (3 Abstraction Layers)

| Layer | Zona & Komponen | Fenomena Fisika / Operasional | Parameter Kritis & Nilai Rujukan |
| :--- | :--- | :--- | :--- |
| **Layer 0**<br>*(SOP Lab & Keputusan Metode)* | Mode *Split* vs *Splitless*, *Split Ratio*, *Purge Time*, *Solvent Delay*, *Cleanup* | Memilih *split* (`10:1–400:1`) untuk sampel pekat agar tidak *overloading* atau *splitless* untuk analit runut; mematikan filamen & EM selama puncak pelarut keluar (*solvent delay*); memisahkan masalah matriks-pekat-analit-runut dengan preparasi/*cleanup*, bukan sekadar *split*. | *Purge activation time*: `0,5–1,0 menit`; suhu awal oven *splitless*: `10–15 °C` (hingga `15–20 °C`) di bawah titik didih pelarut *(Agilent Fundamentals, hlm. 22; Sparkman dkk., 2011, hlm. 20–21, 498)*. |
| **Layer -1**<br>*(Mekanika Hardware GC–MS)* | Jarum *Syringe*, *Liner*, *Split Vent*, Kepala Kolom, *Ion Source/Optics*, *Roughing Pump*, *QMF*, *HED + EM* | *Split* memakai volume suntik standar (`0,5–1,0 µL`) lalu membagi uap secara pneumatik agar terhindar dari *needle fractionation*; *solvent focusing* membekukan pita sementara di **kepala kolom**; `> 99,9%` molekul netral disedot *forepump* ke oli/*exhaust*. | Kapasitas liner Agilent tipikal `400–500 µL`; efisiensi EI hanya `0,001%–0,01%`; umur EM `1–3 tahun`; kuadrupol *quartz mandrel* dilarang digosok operator *(Sparkman dkk., 2011, hlm. 101, 106–107, 502, 509)*. |
| **Layer -2**<br>*(Termodinamika, Fluida & Medan Listrik)* | Evaporasi Dinamis, Pembasahan Film (*Wetting*), *Adiabatic Cooling*, *Self-CI*, Medan Mathieu `DC + RF` | Aliran Helium bersih menguapkan film cair `≤ 1,0 µL` pelarut menjadi 100% gas di kepala kolom `[General Concept / Page Unverified]`; tekanan lokal berlebih di *source* menurunkan *mean free path* memicu *self-CI* (`[M+1]+`); kerak isolator menggeser potensial fokus & medan hiperbolik `DC + RF`. | *Solvent delay* melindungi filamen & EM *(Sparkman dkk., 2011, hlm. 138)*; *self-CI* & dimer pada tekanan sampel tinggi *(hlm. 118–121)*; medan kuadrupol `±(U + V cos ωt)` bergantung presisi `r_0` *(hlm. 115)*. |

---

## 2. Pemilihan Mode *Split* vs *Splitless* & Penentuan *Split Ratio*

### A. Mengapa Bukan Sebatas "Konsentrasi Matriks"?
Menggunakan *split* hanya berdasarkan "sampel pekat vs encer" gagal pada tiga kasus:
1. **Kapasitas Kolom vs Massa Analit Target:** Kolom kapiler hanya mampu menampung massa sangat kecil sebelum pita melebar asimetris ke depan (*fronting* akibat *column overloading*, *Agilent Fundamentals, hlm. 19*; lihat [[capillary-column-dan-van-deemter]]).
2. **Waktu Tinggal Termal di *Liner* (*Residence Time*):** Aliran total tinggi pada *split* menyapu uap dari *liner* panas dalam fraksi detik, melindungi analit labil termal dari dekomposisi dan menghasilkan pita awal super-sempit tanpa perlu *solvent focusing* *(Sparkman dkk., 2011, hlm. 18–19; dirangkum di [[gc-inlet-dan-liner-dynamics]])*.
3. **Paradoks *Trace-in-Dirty-Matrix*:** Jika analit target berada pada kadar **runut (trace)** di dalam **matriks sangat pekat**, menaikkan *split ratio* memang membuang matriks ke *vent*, **tetapi ikut membuang analit secara proporsional** hingga jatuh di bawah LOD MS. Kasus ini hanya bisa diselesaikan oleh *sample preparation / cleanup* (SPE, QuEChERS, dll., lihat [[sample-prep-dan-derivatisasi-gc-ms]]), bukan dengan memutar *split ratio*.

### B. Penentuan *Split Ratio* & Jebakan Konvensi
Pada [[gc-inlet-dan-liner-dynamics]] (merujuk *Sparkman dkk., 2011, hlm. 18–19*; rentang tipikal `10:1` s.d. `400:1`):
$$\text{Split Ratio} = \frac{\text{Column Flow} + \text{Vent Flow}}{\text{Column Flow}}$$
*(Catatan instrumen `[General Concept / Page Unverified]`: beberapa perangkat lunak/EPC mendefinisikan input "Split Ratio" sebagai `Vent Flow : Column Flow`; pada rasio besar `100:1` bedanya kecil, tetapi pada rasio rendah misal `5:1` fraksi ke kolom adalah `1/6`, bukan `1/5`.)*

Penentuan angka rasio mengikuti 4 kendala fisik:
1. **Batas Atas (*Column Capacity*):** Massa komponen utama masuk kolom harus di bawah kapasitas fasa diam (makin kecil `i.d.` dan makin tipis `d_f`, butuh *split* lebih besar, lihat [[capillary-column-dan-van-deemter]]).
2. **Batas Bawah (LOD / S/N Detektor MS):** Rasio tidak boleh terlalu tinggi hingga sinyal analit runut tenggelam `[General Concept / Page Unverified]`.
3. **Sapuan *Liner* (*Bandwidth & Stability*):** Total alir cukup cepat untuk memangkas lebar pita awal & degradasi termal *(Sparkman dkk., 2011, hlm. 18–19)*.
4. **Batas Minimum Keseragaman Alir:** Rasio terlalu rendah (`< 5:1–10:1` pada alir kolom `~1 mL/min`) berisiko memicu pembagian uap tidak linear/diskriminasi massa `[General Concept / Page Unverified]`.

### C. Falsifikasi Antitesis: "Mengapa Tidak Perkecil Saja Volume Injeksi daripada Pakai *Split*?"
1. **Ketidakseimbangan Skala:** Menurunkan injeksi dari `1,0 µL` ke `0,5 µL` baru setara *split* `2:1` (berguna untuk menghindari *solvent backflash* pelarut berekspansi tinggi seperti metanol/asetonitril di [[gc-inlet-dan-liner-dynamics]]). Untuk meniru *split* `100:1`, analis harus menginjeksikan **`0,01 µL` (`10 nL`)** secara presisi *(Agilent Fundamentals, hlm. 19)*.
2. **Kendala Mekanik Jarum *Syringe* (`Layer -1`):** Volume mati (*dead volume*) rongga jarum logam GC standar sudah sebanding atau melebihi `0,01–0,1 µL` `[General Concept / Page Unverified]`. Saat jarum menembus inlet panas, cairan super-kecil di dalam jarum mengalami **distilasi selektif (*needle fractionation*)** `[General Concept / Page Unverified]`, menghancurkan presisi (%RSD) dan akurasi *(Agilent Fundamentals, hlm. 19, 23)*.
3. **Kehilangan *Solvent Focusing* & Pita Lebar Jika Tanpa *Split*:** Pada alir *splitless* lambat (`~1 mL/min`), `0,05 µL` sampel tersebar di *liner* panas dan masuk lambat ke kolom (**lebar pita awal lebar**, melanggar hukum *Agilent Fundamentals, hlm. 22*: *"No peak can be narrower than the initial region"*), sekaligus tidak cukup membentuk zona kondensasi pelarut untuk *solvent focusing* `[General Concept / Page Unverified]`.

---

## 3. Mekanika *Solvent Focusing* (3 Koreksi Batas Ruang, Waktu & Pembasahan)

### A. Koreksi Spasial: Bukan "Menahan di Luar Kolom", Melainkan di *Kepala Kolom*
Mengapa pemisahan fasa diam tidak bisa menggantikan *solvent focusing*? Karena kromatografi tidak dapat mempersempit lebar pita injeksi awal yang sudah terlanjur melebar saat transfer *splitless* berlangsung `0,5–1,0 menit`.
- Selama *split vent* ditutup, analit **justru didorong masuk dari *liner* panas ke kepala kolom** (*at the head of the column*, *Agilent Fundamentals, hlm. 20–22*; *Sparkman dkk., 2011, hlm. 20 [PDF hlm. 23]*).
- Jika analit belum masuk kolom ketika *split vent* dibuka, analit tersebut akan terbuang ke *waste*.
- Fungsi *solvent focusing* adalah **menahan migrasi awal molekul analit yang lebih dulu tiba di kepala kolom** agar menunggu molekul yang baru belakangan menguap dari *liner*, sehingga semuanya berangkat serentak sebagai pita ramping.

### B. Dua Jam Kerja yang Berbeda (*Agilent Fundamentals*, Table 1 hlm. 22; *Sparkman*, hlm. 20–21)
1. **`Split vent valve open time` / *Purge activation time* (`~0,5–1,0 menit`):** Mengatur lama transfer uap dari *liner* ke kepala kolom. Ketika waktu ini habis, vent dibuka **hanya untuk membilas sisa uap pelarut di dalam *liner***, bukan untuk melepaskan analit dari kepala kolom.
   - Terlalu cepat dibuka → analit hilang ke *waste* *(Sparkman, Fig. 2.5)*.
   - Terlalu lambat dibuka → ekor pelarut raksasa menutupi puncak awal *(Fig. 2.6)*.
2. **`Oven initial time` (`≥ Split vent valve open time`) + *Oven Temperature Ramp*:** Inilah pemicu pelepasan pita analit dari kepala kolom. Ketika oven mulai memanas, pelarut menguap dan pita analit terfokus mulai bermigrasi di sepanjang fasa diam *(Agilent Langkah 5, hlm. 22)*.

### C. Pembasahan Kepala Kolom (`t = 0`) vs *Solvent Delay* (Ujung Hilir MS)
- ***Solvent delay* TIDAK menghilangkan pelarut dari kolom:** *Solvent delay* hanya **mematikan filamen dan detektor MS** ketika puncak pelarut keluar di ujung hilir kolom agar jutaan kali kelebihan ion pelarut tidak merusak filamen atau memperpendek umur EM *(Sparkman dkk., 2011, hlm. 138 [PDF hlm. 140])*.
- **Pembasahan hanya terjadi sementara di kepala kolom (bukan sepanjang 30 m kolom):**
  Meskipun pelarut didorong gas Helium, volume cairan yang masuk hanya `≤ 1,0 µL` dan gas Helium bukan piston padat—aliran Helium bersih terus menyapu uap di atas permukaan film cair (*dynamic flowing system*, [[gc-inlet-dan-liner-dynamics]]), ditambah kenaikan suhu oven, sehingga film pelarut menguap habis kembali menjadi 100% gas jauh sebelum melewati seluruh kolom `[General Concept / Page Unverified]`.
- **Dampak gagal membasahi (*Non-wetting*):** Jika pelarut tidak kompatibel dengan fasa diam (misalnya metanol polar pada fasa nonpolar; pelarut aman untuk kolom nonpolar adalah heksana, isooktana, toluena; etil asetat kompatibel dengan mayoritas fase, *Sparkman dkk., 2011, hlm. 21 catatan kaki*), cairan gagal membentuk lapisan rata dan pecah menjadi *flooded zone* tak merata ([[diagnostik-peak-tailing-dan-baseline-naik]]). Dampaknya bukan pada puncak pelarut yang terblok *solvent delay*, melainkan **puncak *early-eluting analytes* yang baru tiba setelah *solvent delay* selesai menjadi melebar parah atau terbelah (*peak splitting*)** *(Sparkman, hlm. 21 & Fig. 2.7; Table M.1 hlm. 498)*.

---

## 4. Rantai Kausal Efek Negatif Matriks Terlalu Pekat di GC–MS

### A. *Link #1* — *Front-End* GC (*Inlet*, *Liner*, Kepala Kolom)
1. ***Liner* & *Quartz Wool*:** Residu non-volatil terkarbonisasi/menumpuk menjadi **situs aktif baru** (menjerap analit polar → *tailing* & penurunan respon) serta menyerap panas (*slow vaporization*), memperpanjang waktu transfer.
2. **Kepala Kolom (`0–0,5 m` pertama):** Penumpukan matriks merusak/menutup film fasa diam (memicu *peak tailing* polar yang tetap muncul bahkan di mode *split* → indikasi wajib *column trimming*, *Sparkman dkk., 2011, hlm. 497–498*; [[inlet-maintenance-dan-column-trimming]]), sementara beban massa analit/matriks melampaui kapasitas fasa diam memicu *fronting* (puncak miring ke depan).
3. ***Solvent Backflash*:** Jika total uap pelarut + matriks volatil melampaui kapasitas *liner* (`400–500 µL`), gelombang tekanan mendorong kotoran masuk ke pipa dingin *carrier gas line* dan *septum purge*, memicu *ghost peaks* kronis dan rusaknya %RSD ([[gc-inlet-dan-liner-dynamics]]).

### B. *Link #2* — Sisi Vakum MS (*Ion Source* → Pompa Mekanik → *Quadrupole* → *EM*)

1. ***Ion Source* & *Ion Optics* (*Pintu Masuk MS*):**
   - Pada ionisasi EI `70 eV`, efisiensi hanya **`0,001%–0,01%`** (`> 99,9%` molekul matriks tetap netral dan tidak ditarik tegangan negatif lensa fokus) *(Sparkman dkk., 2011, hlm. 106; Smith, 2004, hlm. 6; [[electron-ionization-physics]])*.
   - **Pembentukan kerak & *charging*:** Ekspansi gas ke ruang vakum menimbulkan ***adiabatic cooling*** *(Sparkman, hlm. 107)* sehingga matriks berat berisiko mengembun meski blok sumber dipanaskan, lalu **berkas elektron `70 eV` memicu polimerisasi/deposisi karbon** pada *repeller*, *extractor*, dan *focus plate* *(Smith, hlm. 8)*. Kerak isolator ini mengubah potensial elektrostatik lokal (*charging*), mendistorsi medan fokus sehingga sinyal *autotune* massa tinggi (`m/z 502`) merosot dan tegangan *Repeller* melonjak ([[air-water-check-dan-autotune-diagnostics]]).
   - **Pergeseran Spektrum (*Self-CI*) & Erosi Filamen:** Tekanan uap sampel/matriks terlalu tinggi di *source* menurunkan *mean free path* `[General Concept / Page Unverified]` dan memicu tumbukan reaksi ion–molekul (**`[M+1]+` meningkat**, bahkan terbentuk **dimer** pada tekanan sangat tinggi, *Sparkman dkk., 2011, hlm. 118–121 [PDF hlm. 120–123]*), menyimpangkan spektrum dari pustaka `70 eV` NIST/Wiley, sekaligus mempercepat erosi filamen W–Re *(hlm. 138)*.

2. **Pompa Mekanik (*Roughing / Foreline Pump*) & *Chemical Background*:**
   - Mayoritas (`> 99,9%`) uap matriks netral disedot *turbomolecular pump* dan berakhir di **saluran *exhaust* serta oli pompa mekanik** *(Sparkman dkk., 2011, hlm. 100–101, 502; [[sistem-vakum-dan-transfer-line]])*.
   - Oli *rotary vane* yang jenuh matriks kotor memicu ***oil backstreaming*** balik ke ruang vakum (bahkan mengubah warna selang Tygon dan melepaskan *phthalate* `m/z 149`, *hlm. 502*). Bersama desorpsi residu dan *column bleed* (`m/z 207, 281, 355`, *hlm. 194*), kontaminan ini menghasilkan ***chemical background***—sinyal ion latar persisten pada blanko maupun spektrum sampel.

3. ***Quadrupole* (`QMF`) & *Electron Multiplier* (`EM`):**
   - ***Quadrupole* (`QMF`):** Menyaring `m/z` murni menggunakan **medan listrik hiperbolik `DC (U) + RF (V cos ωt)`** (tanpa medan magnet/gelombang radio bebas) yang bergantung ketat pada jarak jari-jari dalam `r_0` ([[single-quadrupole-mathieu-mechanics]]). Jika kontaminasi sampai melapisi batang kuadrupol, medan Mathieu terganggu. Pada desain ***gold-coated quartz mandrel*** (misal Agilent 5977C), **operator dilarang keras membongkar/menggosok kuadrupol** karena akan mengikis lapisan tipis emas dan merusak presisi `r_0` *(Sparkman dkk., 2011, hlm. 107, 505; [[inlet-maintenance-dan-column-trimming]])*. *(Sebagian QMF memiliki **prefilter** di bagian depan yang aman dicuci untuk menahan kotoran, hlm. 107).*
   - ***Off-Axis HED + Electron Multiplier* (`EM`):** Pada desain HED+EM, kation menabrak *High-Energy Dynode* (HED), lalu hanya **berkas elektron** yang memantul di dalam corong kaca bertimbal (`10–20% PbO`) milik EM untuk menghasilkan *gain* `~10^5–10^6×` *(Smith, 2004, hlm. 32; [[hed-dan-electron-multiplier-detector]])*. Banjir arus ion berlebih dari matriks kotor mempercepat **degradasi lapisan emisi elektron sekunder** di dalam EM (umur normal `1–3 tahun`, *Sparkman, hlm. 509*), memaksa *autotune* menaikkan **`EM Volts`** semakin tajam hingga *noise* menenggelamkan puncak kecil *(hlm. 130, 509)*.

---

## 5. *Falsification Lab* & Pertanyaan Terbuka

1. **Uji Batas *Solvent Focusing* vs *Cold Trapping* (Belum Dijawab):**  
   Jika kamu menyuntikkan pelarut **`n-hexane` (`BP = 69 °C`, *Sparkman, hlm. 60*)** secara *splitless*, tetapi suhu awal oven disetel **`75 °C`** (sehingga pelarut gagal mengembun membasahi kepala kolom):
   - Bagaimana nasib puncak analit **sangat volatil** vs **bertitik didih tinggi (*semi-volatile*)**?
   - Mengapa analit berat tetap bisa berelusi tajam tanpa *solvent focusing* (bandingkan patokan suhu *Cold Trapping* vs *Solvent Effect* di [[diagnostik-peak-tailing-dan-baseline-naik]])?
2. **Kondisi di Mana Strategi *Inlet* Gagal Total:**
   - **Matriks sangat pekat + analit target runut:** Menaikkan *split ratio* menghancurkan LOD; memakai *splitless* mempercepat *fouling* di *liner*, `0–0,5 m` kolom, *ion source*, dan oli *forepump* → batas ini hanya bisa ditembus oleh *sample cleanup* selektif ([[sample-prep-dan-derivatisasi-gc-ms]]).
   - **Pelarut non-kompatibel atau volume injeksi berlebih:** Mengakibatkan *flooded zone* / *peak splitting* pada puncak awal atau *backflash* ke EPC.

---

## 6. Referensi Terverifikasi
1. **Agilent Technologies.** *Fundamentals of Gas Chromatography* (Manual G1176-90000), hlm. 19–23 (*split mode*, *splitless mode*, langkah transfer & Table 1 parameter awal, teknik injeksi & lebar pita awal).
2. **Sparkman, O. D., Penton, Z. E., & Kitson, F. G.** (2011). *Gas Chromatography and Mass Spectrometry: A Practical Guide*, hlm. 18–24 [PDF hlm. 21–27] (*split/splitless*, *solvent focusing*, kompatibilitas pelarut–fase diam, Fig. 2.5–2.7), hlm. 60 [PDF hlm. 63] (*n-hexane* `BP = 69 °C`), hlm. 100–107 [PDF hlm. 102–109] (*roughing pump oil/exhaust*, efisiensi EI, *adiabatic cooling*, *prefilter* vs *quartz mandrel*), hlm. 118–121 [PDF hlm. 120–123] (*self-CI* `[M+1]+` & dimer pada tekanan sampel tinggi), hlm. 130 & 138 [PDF hlm. 132 & 140] (*EM gain/aging* & *solvent delay*), hlm. 194 [PDF hlm. 196] (*column bleed* pada dinding *source*), hlm. 497–498, 502, 505, 509 [PDF hlm. 477–478, 482, 485, 489] (*Table M.1*, penggantian oli *roughing pump*, selang Tygon & ftalat `m/z 149`, larangan membersihkan *quartz mandrel*, umur & stok EM).
3. **Smith, R. M.** (2004). *Understanding Mass Spectra: A Basic Approach* (2nd ed.) — dirujuk lewat [[electron-ionization-physics]], [[single-quadrupole-mathieu-mechanics]], dan [[hed-dan-electron-multiplier-detector]] (hlm. 6–8, 18–22, 30–32, 46: efisiensi EI, polimerisasi berkas elektron pada *repeller/focus plate*, persamaan Mathieu, `PbO` EM & perlindungan *solvent delay*).
