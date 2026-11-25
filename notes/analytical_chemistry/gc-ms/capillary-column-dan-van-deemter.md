---
title: Kinetika Partisi Kolom Kapiler (WCOT) & Persamaan Van Deemter / Golay
domain: analytical_chemistry
technique: gc-ms
tags:
  - analytical-chemistry
  - gc-ms
  - first-principles
  - chromatography
  - van-deemter
  - capillary-column
date: 2026-11-18
status: reviewed
related:
  - "[[gc-ms-learning-roadmap]]"
  - "[[gc-inlet-dan-liner-dynamics]]"
  - "[[prinsip-dasar-gc-ms]]"
---

# Kinetika Partisi Kolom Kapiler (WCOT) & Persamaan Van Deemter / Golay

> **One-Sentence Core Phenomenon:**  
> Efisiensi pemisahan pada kolom kapiler WCOT adalah hasil kompromi kinetik antara **difusi molekuler longitudinal ($B/u$)** yang melebar pada laju alir lambat dan **resistensi transfer massa radial ($C \cdot u$)** yang melebar pada laju alir cepat, tanpa adanya difusi jalur ganda (*eddy diffusion*, $A = 0$) karena tabung terbuka tidak berisi partikel *packing*.

---

## 1. Submarine Deconstruction (3 Abstraction Layers)

| Layer | Fokus & Komponen | Fenomena Fisika / Operasional | Parameter Kritis & Nilai Rujukan |
| :--- | :--- | :--- | :--- |
| **Layer 0**<br>*(SOP Lab & Keputusan Manager)* | Setting EPC (*Constant Flow*), Pemilihan Gas Pembawa & Kolom | Memilih laju alir di atas/dekat $u_{\text{opt}}$ untuk menyeimbangkan resolusi ($R_s$) dan *runtime* batch, mencegah penurunan efisiensi mendadak di bawah batas alir minimum, serta menilai biaya vs hasil penambahan panjang kolom ($R_s \propto \sqrt{L}$). | Kolom standar GC-MS: $30\text{ m} \times 0{,}25\text{ mm}$ i.d. $\times 0{,}25\ \mu\text{m } d_f$; alir $\text{He}$ tipikal $1{,}0\text{--}1{,}2\text{ mL/min}$ *(rentang anjuran Agilent $0{,}7\text{--}1{,}7\text{ mL/min}$)*. |
| **Layer -1**<br>*(Mekanika Kolom & EPC)* | Tabung *Fused Silica* WCOT, Lapisan *Polyimide*, Vakum MS | Tabung terbuka berdiameter $0{,}10\text{--}0{,}53\text{ mm}$ dengan fase diam polimer ($0{,}1\text{--}3{,}0\ \mu\text{m}$) menempel di dinding dalam. Viskositas gas naik saat suhu oven naik, sehingga EPC harus menaikkan *head pressure* kontinu agar laju alir tetap konstan (*Constant Flow*). | Lapisan luar *polyimide* mencegah kerapuhan kuarsa; kolom $0{,}53\text{ mm}$ i.d. tidak praktis di GC-MS karena tarikan vakum MS merusak kontrol alir $\text{He}$. |
| **Layer -2**<br>*(Termodinamika & Kinetika Transport)* | Partisi Gas–Cair ($k'$), Difusi Radial & Aksial, Persamaan Van Deemter | Pita analit melebar mengikuti tinggi pelat teoritis ($HETP = L/N$). Pada WCOT $A = 0$, tersisa $HETP = B/u + C u$ dengan suku $C \propto r^2$ dan $C \propto d_f^2$. Difusivitas gas $D_M$ menentukan kemiringan kurva $C$ antara $\text{N}_2$, $\text{He}$, dan $\text{H}_2$. | $N = 5{,}555\,(t_R/W_{1/2})^2$; $k' = (t_R - t_0)/t_0$; $f\,[\text{mL/min}] = 0{,}6 \, u\,[\text{cm/s}] \, \pi r^2\,[\text{mm}^2]$. |

---

## 2. Dari Tabung Terbuka ke Persamaan Van Deemter / Golay

### A. Mengapa Suku $A$ (*Eddy Diffusion*) Bernilai Nol pada WCOT?
* **Kolom *Packed* vs WCOT:** Pada kolom *packed* ($2\text{--}4\text{ mm}$ i.d., diisi partikel penyangga bersalut fase diam), molekul gas menempuh jalur bercabang yang panjangnya acak dan berliku mengelilingi partikel (*tortuosity* / *multipath effect*). Pelebaran pita akibat variasi panjang jalur ini konstan terhadap kecepatan alir dan direpresentasikan oleh suku $A$ *(Sparkman dkk., 2011, hlm. 49, 62, 419)*.
* **Kolom WCOT (*Wall-Coated Open Tubular*):** Diperkenalkan oleh Golay (1958) dan disempurnakan dengan *fused silica* berlapis *polyimide* oleh Dandeneau (1979) *(Sparkman dkk., 2011, hlm. 49)*. Karena bagian dalam kolom adalah tabung terbuka murni tanpa partikel *packing*, jalur ganda antarpartikel tidak ada sehingga **$A = 0$**:
  $$HETP = \frac{L}{N} = \frac{B}{u} + C \cdot u$$

> [!NOTE]
> **Jebakan Fisika Aliran Laminar (Poiseuille) vs Suku $A$** `[General Concept / Page Unverified]`  
> Meskipun tidak ada *packing*, profil kecepatan aliran laminar di dalam tabung kapiler tetap berbentuk parabola: gas di sumbu tengah pipa bergerak paling cepat, sedangkan gas tepat di dinding fase diam kecepatannya mendekati nol. Mengapa efek ini tidak menjadi suku $A$?  
> Karena di kolom kapiler yang sempit ($r \approx 0{,}125\text{ mm}$), **difusi molekuler arah radial** di fasa gas membuat molekul terus-menerus bertukar posisi antara bagian tengah dan dinding. Ketimpangan kecepatan hanya muncul jika gas melaju terlalu cepat dibanding waktu difusi radial—sehingga dispersi profil laminar ini **sebanding dengan $u$** dan masuk ke komponen resistensi transfer massa fasa gerak ($C_M \cdot u$), bukan suku $A$.

### B. Kompetisi Dua Suku: $B/u$ vs $C \cdot u$

```
HETP (mm)  ▲  [Makin RENDAH = Puncak makin SEMPIT / Efisiensi makin TINGGI]
  │
  │ \                              /   N₂ (u_opt kecil, menanjak tajam)
  │  \  Dominan B/u               /
  │   \ (Difusi aksial)          /    He (kurva landai, rentang kerja lebar)
  │    \       _..-------.._    /   /
  │     \   .-'             '-./---'   H₂ (paling landai di u tinggi)
  │      '-'   ▲ u_opt
  └────────────┴──────────────────────────► Kecepatan Linear Gas u (cm/s)
```

1. **Suku $B/u$ — Difusi Molekuler Longitudinal (Dominan di $u$ terlalu lambat):**
   * Molekul analit berdifusi secara acak dari konsentrasi tinggi (pusat pita) ke depan dan belakang sepanjang sumbu kolom.
   * Semakin lambat kecepatan linear gas ($u$ kecil), semakin lama analit berada di dalam kolom, sehingga difusi aksial makin leluasa melebarkan puncak.
   * Itulah sebabnya di bawah laju alir anjuran terjadi **penurunan efisiensi secara mendadak** (*"abrupt loss of efficiency"*, Agilent *Fundamentals of GC*, hlm. 33).
   * *Catatan Koreksi Pustaka:* Pada *Practical Guide* (Sparkman dkk., 2011, hlm. 63), tertulis bahwa $B$ berkaitan dengan difusivitas analit *"in the stationary phase"*—ini merupakan salah cetak (*erratum*). Secara fisika, difusivitas di cairan fase diam jauh lebih lambat daripada di gas; suku $B$ didominasi oleh **difusi longitudinal di fasa gerak (gas)** `[General Concept / Page Unverified]`, yang dibuktikan langsung oleh pergeseran kurva $B$ saat mengganti gas pembawa $\text{N}_2 \to \text{He} \to \text{H}_2$ pada Gambar 2.33 di halaman yang sama.

2. **Suku $C \cdot u$ — Resistensi Transfer Massa (Dominan di $u$ terlalu cepat):**
   * Sebagian molekul analit sedang terlarut di fase diam atau berada di tepi dinding, sementara fraksi lain di fasa gas terus tersapu maju oleh gas pembawa.
   * Semakin tinggi $u$, molekul yang tertinggal di fase diam atau belum sempat berdifusi melintasi jari-jari kolom makin tertinggal jauh dari front pita di fasa gas $\implies$ puncak melebar proporsional terhadap $u$.
   * Secara geometris, *Practical Guide* (hlm. 63) menegaskan bahwa suku $C$ meningkat **sebanding dengan kuadrat jari-jari kolom ($r^2$) dan kuadrat ketebalan film fase diam ($d_f^2$)**. Di literatur umum kromatografi, suku ini terpecah menjadi resistensi transfer massa di fasa gerak ($C_M \propto r^2 / D_M$) dan di fase diam ($C_S \propto d_f^2 / D_S$) `[General Concept / Page Unverified]`.

---

## 3. Perbandingan Gas Pembawa ($\text{N}_2$ vs $\text{He}$ vs $\text{H}_2$) untuk Presentasi Lab

Data laju alir kolom kapiler $0{,}25\text{ mm}$ i.d. (Agilent *Fundamentals of GC*, Tabel 2, hlm. 33) dan perilaku kurva Van Deemter (*Practical Guide*, Gbr. 2.33, hlm. 63):

| Parameter | Nitrogen ($\text{N}_2$) | Helium ($\text{He}$) | Hidrogen ($\text{H}_2$) | Implikasi ke Analis & Manager Lab |
| :--- | :--- | :--- | :--- | :--- |
| **Laju Alir Anjuran ($0{,}25\text{ mm}$ i.d.)** | $0{,}3\text{--}0{,}6\text{ mL/min}$ | $0{,}7\text{--}1{,}7\text{ mL/min}$ *(tipikal GC-MS: $1{,}0\text{--}1{,}2\text{ mL/min}$)* | $1{,}2\text{--}2{,}5\text{ mL/min}$ | $\text{N}_2$ butuh alir terlalu pelan untuk GC-MS rutin. |
| **$\text{HETP}_{\min}$ & $u_{\text{opt}}$** | $\text{HETP}_{\min}$ paling rendah, tetapi $u_{\text{opt}}$ sangat rendah | $\text{HETP}_{\min}$ sedikit di atas $\text{N}_2$, $u_{\text{opt}}$ lebih tinggi | $\text{HETP}_{\min}$ setara $\text{He}$, $u_{\text{opt}}$ tertinggi | Efisiensi teoretis puncak tertinggi milik $\text{N}_2$ hanya tercapai jika rela run sangat lambat. |
| **Kemiringan Suku $C$ ($u > u_{\text{opt}}$)** | **Menanjak sangat curam** (efisiensi anjlok jika dipercepat) | **Landai** (rentang operasi lebar) | **Paling landai** (efisiensi nyaris datar di alir tinggi) | Dengan $\text{He}$ atau $\text{H}_2$, analis bisa menaikkan alir untuk memangkas waktu analisis tanpa merusak puncak. |
| **Kesesuaian MS & Keselamatan** | Buruk untuk GC-MS rutin (alir lambat, viskositas/efisiensi sensitif) | **Standar emas GC-MS** (inert, pompa vakum MS didesain untuk $\text{He}$, aman) | Berisiko ledakan jika bocor di oven/MS; beberapa sistem EI butuh optimasi khusus & sensor $\text{H}_2$ | **Poin Manager:** $\text{H}_2$ paling cepat & murah, namun butuh investasi *safety interlock* dan validasi ulang pustaka/MS; $\text{He}$ tetap paling aman & kompatibel meski biaya gas lebih mahal. |

### Hubungan Laju Alir Volumetrik ($f$) dan Kecepatan Linear ($u$)
* Kecepatan linear rata-rata diukur menggunakan senyawa tak tertahan (misalnya metana atau butana untuk waktu mati $t_0$):
  $$u = \frac{L}{t_0} \quad [\text{cm/s}]$$
* Konversi ke laju alir volumetrik (*Practical Guide*, hlm. 62):
  $$f = 0{,}6 \cdot u \cdot \pi r^2$$
  *(dengan $f$ dalam $\text{mL/min}$, $u$ dalam $\text{cm/s}$, dan jari-jari kolom $r$ dalam $\text{mm}$).*  
* **Catatan Kritis *Constant Flow* vs *Constant Pressure*:** Berbeda dengan cairan, **viskositas gas meningkat saat suhu naik**. Jika instrumen dijalankan pada tekanan kepala konstan (*constant pressure*), laju alir gas pembawa akan turun sepanjang kenaikan suhu oven (*temperature programming*). Sistem EPC modern mengatasinya dengan menaikkan tekanan masuk secara terus-menerus agar laju alir tetap konstan (*Constant Flow*, *Practical Guide*, hlm. 62).

---

## 4. Pengaruh Geometri Kolom terhadap Efisiensi, Kapasitas & Biaya

Dirangkum dari *Practical Guide* (Tabel 2.3 & 2.4, hlm. 55–56) dan Agilent *Fundamentals of GC* (hlm. 34):

1. **Panjang Kolom ($L$):**
   * Efek terhadap jumlah pelat $N$ bersifat orde-1 ($N \propto L$), tetapi **resolusi hanya meningkat sebanding dengan akar panjang kolom ($R_s \propto \sqrt{L}$)**.
   * **Argumen untuk Manager Lab:** Menggandakan panjang kolom dari $30\text{ m} \to 60\text{ m}$ **menggandakan waktu analisis dan biaya kolom**, tetapi hanya menaikkan resolusi sekitar **$40\%$** *(Agilent Fundamentals, hlm. 34)*. Sebaliknya, memotong kolom yang rusak/terkontaminasi di ujung inlet ($0{,}5\text{--}1\text{ m}$) nyaris tidak menurunkan resolusi.
2. **Diameter Dalam Kolom ($\text{i.d.}$):**
   * Efek orde-2 terhadap efisiensi (makin kecil $\text{i.d.}$, suku $C \propto r^2$ anjlok drastis $\implies$ puncak makin tajam) sekaligus menurunkan *column bleed* dan laju alir gas (ideal untuk vakum MS).
   * *Trade-off:* Tekanan balik (*back-pressure*) meningkat tajam dan **kapasitas sampel menyusut**, sehingga lebih mudah mengalami *column overloading* (puncak *fronting*/berhimpit).
   * *Batas Hardware GC-MS:* Kolom *megabore* $0{,}53\text{ mm}$ i.d. atau kolom $0{,}25\text{--}0{,}32\text{ mm}$ yang terlalu pendek tidak praktis dipasang langsung ke MS karena tarikan vakum MS membuat EPC tidak mampu mempertahankan laju alir Helium yang semestinya (*Practical Guide*, Tabel 2.3, hlm. 55).
3. **Ketebalan Film Fase Diam ($d_f$, tipikal $0{,}1\text{--}3{,}0\ \mu\text{m}$):**
   * Efek orde-2 terhadap efisiensi ($C \propto d_f^2$). Film tipis ($\sim 0{,}2\ \mu\text{m}$) memperpendek *runtime*, meminimalkan *bleed* di MS, dan mampu mengelusi senyawa bertitik didih sangat tinggi (seperti PAH).
   * *Trade-off:* Film terlalu tipis gagal menahan analit sangat volatil (*low boilers*) dan berisiko mengekspos situs aktif dinding silika (memicu *peak tailing* senyawa polar). Untuk *low boilers* di GC-MS, $d_f$ dianjurkan tidak melebihi $1{,}0\ \mu\text{m}$ agar *bleed* tidak membanjiri spektrum massa (*Practical Guide*, hlm. 54, 56).

### B. Material Kolom (*Polyimide*) & Kimia Fase Diam (Tonggak 2.3)
1. **Mengapa Kolom *Fused Silica* Langsung Patah Jika *Polyimide* Tergores?**  
   Tabung kuarsa (*fused silica*) murni sebenarnya sangat getas (*brittle*). Penemuan Dandeneau (1979) melapisi dinding luar dengan polimer *polyimide* untuk mencegah kerapuhan tersebut (*Sparkman dkk., 2011, hlm. 49*). Begitu lapisan *polyimide* tergores pisau keramik/benda keras, terbentuk cacat konsentrasi tegangan mikro di permukaan silika sehingga kolom langsung patah bersih saat ditekuk `[General Concept / Page Unverified]`—sifat inilah yang justru dimanfaatkan saat memotong ujung kolom dengan *ceramic wafer*.
2. **Pemilihan Fase Diam & Batas Suhu ($T_{\max}$)** (*Sparkman dkk., 2011, hlm. 50, 53–54; Agilent Fundamentals, hlm. 35*):
   * **100% Dimethylpolysiloxane (misal HP-1ms / DB-1ms):** Non-polar murni; memisahkan terutama berdasarkan urutan titik didih; *column bleed* paling rendah dan tahan suhu hingga mendekati $\sim 350^\circ\text{C}$.
   * **5% Phenyl / 95% Dimethylpolysiloxane (misal HP-5ms / DB-5ms):** Non-polar dengan sedikit karakter fenil-aromatik; fase standar paling umum untuk skrining GC-MS.
   * **Polyethylene Glycol / PEG (misal DB-WAX / Carbowax):** Sangat polar (untuk asam organik, alkohol, senyawa polar/aroma); menghasilkan *column bleed* lebih tinggi, memiliki batas suhu maksimum ($T_{\max}$) jauh lebih rendah daripada fase metil/fenil siloksan (*hlm. 53–54*), serta sangat rentan rusak jika terpapar oksigen (*hlm. 31, 54*).

---

## 5. Falsification Lab & Simulasi Q&A Internal Lab

| Skenario / Pertanyaan di Ruang Presentasi | Akar Masalah Fisika (Layer -1 / -2) | Jawaban & Solusi Terukur di Lab |
| :--- | :--- | :--- |
| **1. Manager:** *"Kenapa tidak pakai Nitrogen saja yang jauh lebih murah dari Helium? Toh $\text{HETP}_{\min}$ N₂ paling bagus?"* | $\text{HETP}_{\min}$ $\text{N}_2$ memang terendah, tetapi terjadi pada $u_{\text{opt}}$ sangat rendah dan kurva suku $C$ menanjak curam. | Jika $\text{N}_2$ dipaksa ke alir cepat, efisiensi hancur; jika dijalankan di $u_{\text{opt}}$-nya, *runtime* batch membengkak drastis dan menurunkan kapasitas sampel harian lab. |
| **2. Analis:** *"Ada dua puncak hampir dempet di akhir run. Apakah kita perlu beli kolom $60\text{ m}$?"* | $R_s \propto \sqrt{L}$; memperpanjang kolom 2x hanya memberi $+40\%$ resolusi dengan harga $2\times$ *runtime*. | Lebih efektif mengubah **selektivitas ($\alpha$)** fase diam, menurunkan laju alir mendekati $u_{\text{opt}}$ jika sebelumnya terlalu tinggi, mengatur gradien *oven temperature program*, atau memisahkan secara spektral lewat ion SIM unik di MS. |
| **3. Analis:** *"Untuk menghemat gas Helium, aku turunkan flow $0{,}25\text{ mm}$ i.d. ke $0{,}3\text{ mL/min}$. Aman?"* | Berada di bawah rentang anjuran $\text{He}$ ($0{,}7\text{--}1{,}7\text{ mL/min}$). Suku $B/u$ mengambil alih. | Tidak aman: waktu analisis memanjang dan efisiensi jatuh mendadak karena difusi longitudinal (*Agilent Fundamentals, hlm. 33*). |
| **4. Analis:** *"Kenapa metode lama (Constant Pressure) waktu retensinya bagus di awal, tapi puncak di akhir melebar?"* | Viskositas gas naik terhadap suhu oven $\implies$ laju alir gas turun di menit-menit akhir saat suhu tinggi. | Aktifkan mode **Constant Flow** pada EPC agar *head pressure* naik otomatis mengkompensasi kenaikan viskositas gas. |

---

## 6. Referensi Terverifikasi
1. **Agilent Technologies.** *Fundamentals of Gas Chromatography* (Manual G1176-90000), hlm. 28–37 (khususnya Tabel 2 laju alir pada hlm. 33 dan relasi resolusi $\propto \sqrt{L}$ pada hlm. 34).
2. **Sparkman, O. D., Penton, Z. E., & Kitson, F. G.** (2011). *Gas Chromatography and Mass Spectrometry: A Practical Guide*, hlm. 49–56 (WCOT, *fused silica*, Tabel 2.3–2.4) & hlm. 61–65 (EPC *constant flow*, $f = 0{,}6 u \pi r^2$, Van Deemter, Gbr. 2.33, Fast GC), serta Appendix A hlm. 417–419.
