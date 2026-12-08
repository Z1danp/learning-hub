---
title: Pemeliharaan Inlet, Pemotongan Kolom (Trimming) & Pembersihan Ion Source 5977C
domain: analytical_chemistry
technique: gc-ms
tags:
  - analytical-chemistry
  - gc-ms
  - maintenance
  - inlet
  - column-trimming
  - ion-source-cleaning
  - agilent-8890-5977c
date: 2026-11-18
status: reviewed
related:
  - "[[gc-ms-learning-roadmap]]"
  - "[[gc-inlet-dan-liner-dynamics]]"
  - "[[electron-ionization-physics]]"
  - "[[air-water-check-dan-autotune-diagnostics]]"
---

# Pemeliharaan Inlet, *Column Trimming* & Pembersihan *Ion Source* (8890 / 5977C)

> **One-Sentence Core Phenomenon:**  
> Sekitar $80\%$ masalah kromatografi GC-MS bersumber dari ujung depan (septum, *liner*, *gold seal*, dan $0{,}5\text{ m}$ awal kolom) yang menerima beban matriks pekat secara langsung, sedangkan penurunan sensitivitas MS yang gagal pulih oleh *bake-out* menuntut pembersihan mekanis-kimiawi *ion source* dengan prosedur ketat bebas kontaminan kulit dan plastik.

---

## 1. Submarine Deconstruction (3 Abstraction Layers)

| Layer | Zona & Komponen | Fenomena Operasional / Fisika | Parameter Kritis & Batas Rujukan |
| :--- | :--- | :--- | :--- |
| **Layer 0**<br>*(SOP Lab & Keputusan Manager)* | Ganti Septum & *Liner*, *Column Trimming*, *Blank Vial Check*, Cuci *Ion Source* | Mengganti septum & liner berkala; menguji kebersihan lewat injeksi vial kosong & *bake-out* $200^\circ\text{C}$; memotong kepala kolom jika senyawa polar *tailing*; merawat *ion source* dengan sarung tangan bebas losion serta menyimpan 1 *ion source* cadangan untuk meminimalkan *downtime*. | Ganti septum tiap **$\sim 50\text{--}100$ tusukan** (*Sparkman dkk., 2011, hlm. 140*); uji *test mix* turun $> 50\%$ pasca-*bakeout* $\implies$ cuci *source* (`IK-BRIN-LKLKM-KM-017`). |
| **Layer -1**<br>*(Mekanika Pemasangan & Hardware)* | *Ferrule* Grafit vs Vespel/Grafit, *Ceramic Wafer*, Rakitan *Ion Source* + Insulator Keramik/Safir | *Ferrule* grafit lunak dipakai di sisi inlet 8890; *ferrule* Vespel/grafit dipakai di antarmuka vakum MSD 5977C (kaku, tahan bocor vakum tanpa menyebar serpihan grafit). Ujung kolom dipotong tegak lurus agar tidak ada *dead volume* atau pecahan kaca. | Jarak insersi kolom ke *liner* & ke dalam *ion source* ikuti penggaris jig manual Agilent 8890/5977C `[General Concept / Page Unverified]`; jangan mematahkan kolom dengan mengencangkan mur berlebihan (`IK-BRIN-LKLKM-KM-017`). |
| **Layer -2**<br>*(Kimia Permukaan & Kontaminasi)* | Situs Silanol ($\text{Si-OH}$), Polimerisasi Kerak, *Phthalate Leaching*, Squalene | Matriks kotor memupuk residu non-volatil di ujung awal kolom & mengekspos gugus silanol aktif (menjerat senyawa polar $\to$ *tailing*). Tangan telanjang meninggalkan squalene ($m/z\ 69, 81$) & hidrokarbon; botol semprot plastik melarutkan plastisizer *phthalate* ($m/z\ 149$). | Abrasi oksida aluminium ($\text{Al}_2\text{O}_3$) mengikis lapisan polimer isolator di logam *source*; pengeringan oven $\ge 120^\circ\text{C}$ membuang sisa air/pelarut (*Sparkman dkk., 2011, hlm. 506, 508, 513*). |

---

## 2. Pemeliharaan Bagian Depan: Inlet 8890 & Kepala Kolom (Tonggak 3.1)

1. **Septum Inlet:**
   * **Interval & Gejala Aus:** Ganti rutin tiap **$50\text{--}100$ injeksi** (*Sparkman dkk., 2011, hlm. 140*). Tanda septum mulai jebol/bocor: tekanan kepala kolom turun, waktu retensi bergeser, dan muncul *ghost peaks* siloksan ($m/z\ 73, 207, 281\dots$) atau partikel septum menyumbat jarum *syringe* (*hlm. 31, 497*). Jika septum cepat tercabik, periksa apakah ujung jarum *autosampler* bengkok atau cacat (*burr*, *hlm. 32, 497*).
2. **Penggantian & Pembersihan *Liner*:**
   * Ganti *liner* saat muncul aktivitas/ekor pada puncak polar di mode *splitless*, atau *ghost peak* persisten setelah *blank run* (*Sparkman dkk., 2011, hlm. 497–498*).
   * **Aturan Sarung Tangan:** Jangan pernah menyentuh bagian dalam *liner* (atau bagian vakum mana pun) dengan tangan telanjang—lemak kulit dan losion meninggalkan puncak kuat **squalene ($m/z\ 69, 81$)** dan deret hidrokarbon berjarak $14\ m/z$ (*hlm. 505–506, 513–514*).
3. ***Column Trimming* (Pemotongan Kepala Kolom):**
   * Jika senyawa polar masih berekor (*tailing*) **bahkan saat disuntikkan dalam mode Split** (artinya masalahnya sudah bergeser dari *liner* ke awal kolom yang terkontaminasi matriks kotor), potong beberapa sentimeter hingga $\sim 0{,}5\text{ m}$ dari ujung depan kolom (*Sparkman dkk., 2011, hlm. 497–498*).
   * Gunakan *ceramic wafer* atau *diamond blade* untuk menggores *polyimide* secara tegak lurus dan periksa hasil potongannya memakai kaca pembesar (*magnifier*, *hlm. 494*) agar rata tanpa serpihan masuk ke kolom.
4. **Pemilihan *Ferrule* & Pemasangan Kolom:**
   * **Sisi Inlet 8890:** Umumnya memakai *ferrule* **grafit** (tahan suhu tinggi dan mudah dilepas tanpa mengunci di logam); pastikan tidak mengencangkan mur secara berlebihan hingga meremukkan kolom (`IK-BRIN-LKLKM-KM-017`).
   * **Sisi Antarmuka MSD 5977C:** Memakai *ferrule* komposit **Vespel/grafit** agar kedap vakum dan tidak merontokkan serbuk grafit ke dalam ruang vakum MSD; *ferrule* Vespel baru bisa sedikit mengeluarkan uap $m/z\ 18, 28, 32, 44$ sesaat sampai matang (*Sparkman dkk., 2011, hlm. 513*). Panjang ujung kolom yang masuk ke dalam *liner* dan *transfer line* ion source wajib mengikuti jarak spesifik manual 8890/5977C `[General Concept / Page Unverified]`.

---

## 3. Protokol Pembersihan *Ion Source* 5977C (Tonggak 3.4)

### A. Kapan Wajib Cuci *Ion Source* (Bukan Sekadar *Bake-Out*)?
1. Berdasarkan SOP `IK-BRIN-LKLKM-KM-017`: uji vial kosong terlebih dulu (pastikan *syringe*/kolom bersih), lalu lakukan *conditioning/vacuum bake-out* kolom di $200^\circ\text{C}$ ($1\text{ jam}$ s.d. semalaman). Jika setelah bersih pun **intensitas *test mix* hidrokarbon tetap turun $> 50\%$**, saatnya mencuci *ion source*.
2. Sinyal *Autotune* memburuk: kelimpahan massa tinggi ($m/z\ 502$) merosot, *Repeller*/*EM Volts* melonjak, atau puncak analit polar berekor meski kepala kolom sudah dipotong.

### B. Langkah Aman Pembongkaran, Abrasi & Pembilasan
1. **Pendinginan Total Sebelum *Venting*:** Matikan pemanas *ion source*, *quadrupole*, *transfer line*, dan hentikan aliran eluat kolom hingga suhu mendekati **suhu ruang** sebelum membuka vakum—mencegah oksidasi komponen panas dan kondensasi uap kolom pada permukaan logam yang mendingin (*Sparkman dkk., 2011, hlm. 105, 503*).
2. **Kontrol Kontaminasi Meja & Personel:** Siapkan foto/diagram *exploded view* komponen sumber ion (*hlm. 507*); pisahkan wadah komponen kotor dan bersih (*hlm. 508*); gunakan **sarung tangan katun/nitril bersih + masker** dan hindari parfum/lotion pada hari *venting* (*hlm. 505–506*).
3. **Pembersihan Mekanis & Ultrasonik:**
   * **Hanya bersihkan bagian logam *ion source*** (*repeller*, *ion body*, *drawout plate*, *focus lenses*)—**JANGAN PERNAH membongkar/menggosok kuadrupol kuarsa berlapis emas 5977C** (*Sparkman dkk., 2011, hlm. 107, 505*).
   * Gosok permukaan logam kusam/berkerak secara manual memakai pasta air–bubuk aluminium oksida ($\text{Al}_2\text{O}_3$) *micron-grade* tanpa alat berputar bermotor agar tidak menggores dimensi presisi logam (*hlm. 508*).
   * Bilas tuntas sisa pasta $\text{Al}_2\text{O}_3$ dengan air deionisasi (*DI water*), lalu lanjutkan sonikasi berurutan di gelas beker kaca bersih dengan pelarut *reagent-grade*:  
     $$\text{DI Water (bilas tuntas)} \longrightarrow \text{Methanol} \longrightarrow \text{Acetone} \longrightarrow \text{Hexane}$$
     *(urutan 4 pelarut di atas berasal dari [[gc-ms-learning-roadmap]] `[General Concept / Page Unverified]`; Sparkman dkk., 2011, hlm. 508 hanya menyebut bilas air DI, sonikasi pelarut berair/organik, dan pengeringan oven $\ge 120^\circ\text{C}$, sedangkan materi pelatihan `GC-MS_INTENS` 2025 mencantumkan urutan: DI water 3–5 menit $\to$ Acetone 3–5 menit $\to$ Methanol 3–5 menit).*

> [!WARNING]
> **Jebakan Botol Semprot Plastik (*Squeeze Bottle Trap*)**  
> *Practical Guide* (*Sparkman dkk., 2011, hlm. 508*) melarang keras menyemprotkan aseton/pelarut organik dari **botol semprot plastik (*squeeze bottle*)** untuk mempercepat pengeringan komponen vakum! Pelarut melarutkan plastisizer (*phthalate*, puncak $m/z\ 149$ di Tabel N.1) dari dinding plastik dan langsung melapisi ulang komponen *ion source*. Gunakan selalu gelas beker kaca bersih untuk sonikasi dan **oven pengering $\ge 120^\circ\text{C}$**.

---

## 4. Falsification Lab & Poin Presentasi Analis / Manager Lab

| Kasus / Pertanyaan di Ruang Presentasi | Akar Masalah (Layer -1 / -2) | Solusi & Argumen Lab (8890 / 5977C) |
| :--- | :--- | :--- |
| **1. Analis:** *"Sensitivitas turun drastis. Apakah langsung bongkar & cuci *ion source* pagi ini juga?"* | Belum tentu sumber ion yang kotor—bisa jadi kontaminasi *syringe*/*liner*, septum bocor, atau kolom butuh *bake-out*. | Ikuti hierarki cepat `IK-BRIN-LKLKM-KM-017`: cek kebocoran/tune $\to$ suntik *blank vial* & bersihkan *syringe* $\to$ ganti septum/*liner* + *bake-out* $200^\circ\text{C}$. Baru cuci *source* jika *test mix* masih turun $> 50\%$. |
| **2. Analis:** *"Setelah cuci *ion source* pakai pasta alumina & dibilas air DI, boleh disemprot aseton dari botol semprot supaya cepat kering?"* | Pelarut organik di botol semprot plastik melarutkan *phthalate* ($m/z\ 149$) lalu mengendap di logam vakum (*Sparkman dkk., 2011, hlm. 508*). | **Dilarang.** Gunakan gelas kaca untuk sonikasi pelarut bersih dan keringkan di **oven $\ge 120^\circ\text{C}$**. |
| **3. Manager:** *"Kenapa cuci *ion source* memakan waktu kerja instrumen lama? Ada solusi agar lab tidak berhenti operasi seharian?"* | Proses bongkar, gosok alumina, sonikasi, kering oven, dan *pump-down* + desorpsi air butuh berjam-jam. | Pengadaan **1 set *ion source* cadangan** (*Practical Guide*, hlm. 508): saat *source* kotor dilepas, *source* bersih langsung dipasang dalam hitungan menit, sehingga *source* kotor bisa dicuci terpisah di luar jam aktif instrumen. |

---

## 5. Referensi Terverifikasi
1. **Sparkman, O. D., Penton, Z. E., & Kitson, F. G.** (2011). *Gas Chromatography and Mass Spectrometry: A Practical Guide*, hlm. 31–32, 105, 107, 140, 494, 497–498, 503–508, 513–514 [PDF hlm. 34–35, 107, 109, 142, 475, 477–478, 483–488, 493–494].
2. **BRIN LKLKM.** *IK-BRIN-LKLKM-KM-017 Perawatan Alat GC Agilent 7890B tandem MSD 5977 A* (hierarki diagnostik vial kosong $\to$ *vacuum bake-out* $200^\circ\text{C}$ $\to$ ambang penurunan *test mix* $> 50\%$ sebelum cuci *source*, perawatan ferrule & filamen).
3. **Integrasi Institute** (2025). *GC-MS_INTENS_15 Februari 2025.ppt* (urutan sonikasi pembersihan *ion source*: DI water, acetone, methanol 3–5 menit).
