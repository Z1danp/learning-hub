---
title: Interferensi Spektrum, Strategi SIM & Metrologi Kuantifikasi (Tonggak 5)
domain: analytical_chemistry
technique: gc-ms
tags:
  - analytical-chemistry
  - gc-ms
  - interference
  - mice
  - sim
  - ion-ratio
  - istd
  - rrf
  - metrology
date: 2026-11-26
status: reviewed
related:
  - "[[gc-ms-learning-roadmap]]"
  - "[[gc-inlet-dan-liner-dynamics]]"
  - "[[inlet-maintenance-dan-column-trimming]]"
  - "[[air-water-check-dan-autotune-diagnostics]]"
  - "[[sample-prep-dan-derivatisasi-gc-ms]]"
---

# Interferensi Spektrum, Strategi SIM & Metrologi Kuantifikasi (Tonggak 5)

> **One-Sentence Core Phenomenon:**  
> Akurasi analisis GC-MS ditentukan oleh kemampuan membedakan artefak kimia permukaan di *inlet*–kolom (*bleed*, *breakdown*, dan MICE), membuktikan identitas analit melampaui skor *library* lewat *Ion Ratio* SIM terhadap standar *batch* sendiri, serta membatalkan fluktuasi injeksi mikro ($1\ \mu\text{L}$) dan efek matriks memakai *Internal Standard* (ISTD) yang nol di alam dan terpisah secara $m/z$.

---

## 1. Submarine Deconstruction (3 Abstraction Layers)

| Layer | Zona & Komponen | Fenomena Operasional / Fisika | Parameter Kritis & Nilai Rujukan |
| :--- | :--- | :--- | :--- |
| **Layer 0**<br>*(SOP QC, Validasi & Keputusan Data)* | Uji *Breakdown*, *Ion Ratio* SIM, Desain *Pre/Post-Spike*, Kalibrasi ISTD | Memutus bias pelaporan akibat *false positive* ko-elusi atau *false enhancement* matriks; memisahkan *loss* preparasi vs artefak GC; menjaga integritas kuantifikasi meski volume injeksi berfluktuasi. | Total *breakdown* DDT/Endrin $< 15\%$ `[General Concept / Page Unverified]`; toleransi *Ion Ratio* $\le \pm 20\text{–}30\%$ terhadap standar kalibrasi *batch* yang sama `[General Concept / Page Unverified]`; linearitas $R^2 \ge 0{,}995$. |
| **Layer -1**<br>*(Mekanika Inlet, Kolom & Quadrupole)* | Situs $-\text{Si}-\text{OH}$ di *liner*, fokus pita di kepala kolom, *Reverse Search* PBM, *dwell time* SIM | Situs aktif tetap di *liner* menjerap standar bersih secara non-linear (*concave-up*) namun tertutup oleh matriks (MICE); pita septum mengalami *cold-trapping* jadi puncak tajam sedangkan *column bleed* keluar sebagai *rising baseline*; *quadrupole* memisahkan analit vs ISTD isotop yang ko-elusi lewat $m/z$. | Deret *siloxane bleed*: **$m/z\ 207, 281, 355, 429$**; ftalat: **$m/z\ 149$**; pada `test mix 31.D`, `PBM Apex` memberi `Qual 94–95` yang keliru pada alkana $\text{C}_{22}\text{–C}_{23}$ meski puncak bersih. |
| **Layer -2**<br>*(Kimia Permukaan, Fragmentasi EI & Kinetika)* | Reaksi *back-biting* polisiloksan, dehidroklorinasi katalitik, 3 rezim kinetika desorpsi, isoterm Langmuir | Polimer $-\text{Si}(\text{CH}_3)_2-\text{O}-$ melepas siklik siloksan ($\Delta 74\text{ Da}$) lalu di EI $70\text{ eV}$ kehilangan radikal $\cdot\text{CH}_3$ ($15\text{ Da}$) menjadi kation ber-elektron genap bernilai ganjil $[D_n - \text{CH}_3]^+$; gugus $-\text{Si}-\text{OH}$ menunda desorpsi (*peak tailing*) atau mengkatalisis pirolisis; deuterium ($^2\text{H}$) menggeser massa $+1\text{ Da}$ per atom. | $[D_3 - \text{CH}_3]^+ = 222 - 15 = 207$; $[D_4 - \text{CH}_3]^+ = 296 - 15 = 281$; $[D_5 - \text{CH}_3]^+ = 370 - 15 = 355$; $[D_6 - \text{CH}_3]^+ = 444 - 15 = 429$. |

---

## 2. Interferensi Fisik & Kimiawi Khas GC-MS (Tonggak 5.1)

### A. *Siloxane Bleed* ($m/z\ 207, 281, 355, 429$) & Diagnostiknya
1. **Asal Fisik-Kimia Angka Ganjil & Selisih $74\text{ Da}$:**
   Unit berulang fasa diam dimetilsiloksan $-\text{Si}(\text{CH}_3)_2-\text{O}-$ bermassa $28 + 24 + 6 + 16 = 74\text{ Da}$. Degradasi *back-biting* menghasilkan siklik siloksan netral bermassa genap ($D_3 = 222$, $D_4 = 296$, $D_5 = 370$, $D_6 = 444$). Saat ditembak EI $70\text{ eV}$, kation radikal $D_n^{\bullet+}$ melepaskan satu radikal metil ($\cdot\text{CH}_3 = 15\text{ Da}$) menjadi kation ber-elektron genap yang stabil pada **$m/z\ 207, 281, 355, 429$**.
2. **Membedakan Sumber dari Bentuk Sinyal:**
   * **Puncak Tajam (*Discrete Peaks*) pada $t_R$ tertentu $\to$ *Septum Bleed*:** Septum terpapar panas konstan di *inlet* sementara oven kolom masih dingin di awal *run*, sehingga uap siloksan mengalami *cold trapping* di kepala kolom lalu terelusi sebagai pita sempit.
   * **Kenaikan *Baseline* Eksponensial di Suhu Tinggi $\to$ *Column Bleed*:** Terjadi kontinu di sepanjang fase diam saat oven mendekati $T_{\text{max}}$ tanpa zona dingin di hilir untuk memfokuskannya.
3. **Bleed Termal Normal vs Kerusakan Oksidatif:**
   Memantau $m/z\ 28\ (\text{N}_2)$ dan $m/z\ 32\ (\text{O}_2)$ hanya mendeteksi kebocoran aktif saat ini ([[air-water-check-dan-autotune-diagnostics]]). Jika kebocoran $\text{O}_2$ sempat terjadi sebelumnya lalu *fitting* sudah dikencangkan, $m/z\ 28/32$ kembali normal tetapi kolom sudah rusak **ireversibel**: *bleed* melonjak jauh di bawah $T_{\text{max}}$, situs silanol terbuka memicu *peak tailing* analit polar, dan $t_R$ bergeser memendek karena penyusutan ketebalan film ($d_f$).

### B. Kontaminasi Plastisizer ($m/z\ 149$)
* Puncak tajam atau *baseline* melayang yang didominasi **$m/z\ 149$** adalah penanda khas kontaminasi **ester ftalat** (dari sarung tangan nitril, tutup botol plastik, atau pipet *disposable*). Di EI $70\text{ eV}$, hampir semua ester ftalat mengalami penataan ulang menghasilkan kation ftalat anhidrida terprotonasi $m/z\ 149$ yang sangat stabil `[General Concept / Page Unverified]`.

### C. Kinetika Situs Aktif Inlet: *Thermal Breakdown* vs *MICE*
Situs aktif $-\text{Si}-\text{OH}$ dan jejak oksida logam pada *liner* yang kotor/retak berinteraksi dengan analit polar melalui **3 rezim kinetika desorpsi ($k_{\text{des}}$)**:
1. **Desorpsi sangat cepat (milidetik):** Pita tetap sempit dan area utuh (target *deactivated liner*).
2. **Desorpsi lambat (detik):** Molekul tetap sampai ke detektor, tetapi keluar terlambat di belakang pita utama $\to$ **peak tailing** parah; ekor tipis sering terpotong *threshold* integrator sehingga luas area menyusut dan tidak konsisten.
3. **Kemisorpsi / Dekomposisi katalitik ($k_{\text{des}} \approx 0$):** Analit terurai permanen (*Inlet Thermal Breakdown*), misalnya:
   * $\text{4,4'-DDT} \to \text{4,4'-DDE} + \text{4,4'-DDD}$
   * $\text{Endrin} \to \text{Endrin Aldehyde} + \text{Endrin Ketone}$
   * Batas keberterimaan QC standar: total *breakdown* wajib **$< 15\%$** `[General Concept / Page Unverified]`.

**Mengapa Situs Aktif Merusak $R^2$ dan Memicu MICE (*Matrix-Induced Chromatographic Enhancement*)?**
* **Bukan sekadar error acak, melainkan saturasi kapasitas tetap (mirip isoterm Langmuir):** Jika *liner* aktif sanggup menjerap tetap misal $10\text{ pg}$ analit per injeksi, maka standar rendah ($20\text{ pg}$) kehilangan $50\%$ sinyal sementara standar tinggi ($1.000\text{ pg}$) hanya kehilangan $1\%$. Kurva kalibrasi pelarut murni melengkung ke atas (*concave-up*) dengan intersep-$y$ negatif, menjatuhkan $R^2$ regresi linear.
* **Mekanisme MICE:** Pada sampel riil, ko-ekstraktif matriks (lemak, pigmen, asam organik) yang berlimpah **menutupi/memblokir situs aktif** secara kompetitif, sehingga analit sampel lolos hingga $95\text{–}100\%$ sementara standar pelarut murni rugi terjerap. Sinyal sampel tampak $50\text{–}200\%$ lebih tinggi—bukan karena MS menguatkan ionisasi, melainkan karena **standar murni yang mengalami *loss*** di *inlet*.
* **Jebakan *Matrix Spike*:** MICE berbeda dari *matrix spike* (perlakuan uji *recovery*). Jika hasil *matrix spike* dihitung memakai kurva standar pelarut murni saat MICE terjadi, *% recovery* akan terbaca palsu $> 140\text{–}200\%$.
* **Mitigasi MICE & *Trade-off*-nya:**
  * ***Analyte Protectants*** (misal sorbitol / gulonolakton berlebih di semua vial standar & sampel): polihidroksi berafinitas kuat menduduki $-\text{Si}-\text{OH}$ secara merata di semua level sehingga kurva kembali linear. **Risiko *Layer -1*:** pirolisis/karamelisasi poliol pada $250\text{–}300^\circ\text{C}$ mempercepat kotornya *liner*, kepala kolom, dan *ion source*.
  * ***Matrix-Matched Calibration***: melarutkan standar di ekstrak blanko matriks yang bersih dari analit; gagal jika satu *batch* mencampur komoditas/matriks yang berbeda.

---

## 3. Strategi Akuisisi SIM & Konfirmasi Identitas (Tonggak 5.2)

### A. Mengapa $t_R$ Saja dan Skor *Library* Saja Sama-Sama Tidak Sah?
* **Keterbatasan $t_R$ tunggal:** Senyawa matriks berbeda dengan titik didih dan polaritas mirip dapat mengalami **ko-elusi** pada $t_R$ yang sama.
* **Keterbatasan *Library Match Score* (`PBM Apex` / *Cosine Dot-Product*):**
  * Baik *Weighted Dot-Product* maupun *PBM* ([[RESULTS.CSV](file:///c:/Projects/learning-hub/references/Instrumentations/GC-MS/Test%20mix%20folder%2013%20oktober%202025/test%20mix%2031.D/RESULTS.CSV#L5)]) menilai spektrum sebagai vektor $m/z$-vs-intensitas. *Reverse Search* seperti PBM memeriksa apakah puncak kandidat *library* ada di sampel, sehingga **cenderung mengabaikan puncak asing** saat ko-elusi.
  * **Bukti Nyata (`test mix 31.D`):** Pada [MSDA Chromatogram.pdf](file:///c:/Projects/learning-hub/references/Instrumentations/GC-MS/Test%20mix%20folder%2013%20oktober%202025/test%20mix%2031.D/MSDA%20Chromatogram.pdf) dan [Compound List.pdf](file:///c:/Projects/learning-hub/references/Instrumentations/GC-MS/Test%20mix%20folder%2013%20oktober%202025/test%20mix%2031.D/Compound%20List.pdf) halaman 2, puncak bersih pada `RT 21.683` ($\text{C}_{22}$) mendapat peringkat #1 `4-Methylheneicosane` (`Qual 94`) di atas `Docosane` (`Qual 91`), dan puncak `RT 22.553` ($\text{C}_{23}$) terbaca **`Eicosane` (`Qual 95`)** meski $\text{C}_{20}$ sudah terelusi di `19.829`. Karena deret alkana berbagi pola fragmen alkil dominan ($m/z\ 43, 57, 71, 85\dots$) sementara ion molekuler pembeda sangat lemah, fluktuasi kecil intensitas langsung membalik peringkat skor.

### B. Aturan SIM & Diagnosis *Ion Ratio*
1. **Pemilihan Ion:** Pilih **1 *Quantifier Ion*** (paling melimpah dan bebas gangguan matriks/plastisizer/$m/z\ 149$/bleed) dan **2–3 *Qualifier Ions*** yang khas secara struktural.
2. **Asal Standar Acuan:** *Ion Ratio* acuan ($\text{Area}_{\text{Qual}} / \text{Area}_{\text{Quant}}$) **wajib diukur dari rata-rata standar kalibrasi pada instrumen dan *batch* yang sama**—bukan dari angka *library* NIST (karena profil *tune* `Atune.u`/`Stune.u` dan kondisi *source* menggeser rasio $m/z$ antar-alat). Hindari mengambil rasio acuan dari titik tertinggi jika *Quantifier* mulai mengalami saturasi EM.
3. **Evaluasi Ko-elusi:** Dalam kondisi murni, **`Area Qualifier < Area Quantifier` adalah normal**. Yang menandakan ko-elusi adalah **penyimpangan masing-masing *Ion Ratio* melebihi batas toleransi** (umumnya $\le \pm 20\text{–}30\%$ relatif `[General Concept / Page Unverified]`):
   * Jangan menjumlahkan area antar-*qualifier*; cek `Qual_1 / Quant` dan `Qual_2 / Quant` **satu per satu**.
   * **Trik diagnosis silang:** Jika `Qual_1 / Quant` dan `Qual_2 / Quant` sama-sama turun proporsional (misal sama-sama $-50\%$), sementara rasio internal `Qual_2 / Qual_1` tetap identik dengan standar ($0\%$ deviasi), maka yang terkontaminasi ko-elusi justru **ion *Quantifier* itu sendiri**. **Solusi cepat:** buang *Quantifier* tercemar dan promosikan *Qualifier* bersih menjadi *Quantifier* baru (selama masih di atas LOQ).

---

## 4. Metrologi Kuantifikasi & Koreksi *Internal Standard* (Tonggak 5.3)

### A. Memisahkan Error Preparasi vs Error Instrumen GC-MS
Membandingkan *pre-extraction spike* dengan standar murni mencampurkan dua sumber error. Isolasi dilakukan dengan desain 3 perlakuan `[General Concept / Page Unverified]`:
* **Efek Matriks/Inlet GC murni (termasuk MICE):** $ME_{\text{GC}} = \dfrac{\text{Area}_{\text{Post-Spike}}}{\text{Area}_{\text{Neat Std}}}$ *(spike ditambahkan tepat di vial akhir sebelum injeksi)*.
* **Recovery Preparasi Murni:** $R_{\text{prep}} = \dfrac{\text{Area}_{\text{Pre-Spike}}}{\text{Area}_{\text{Post-Spike}}}$ *(efek GC & MICE di pembilang dan penyebut saling meniadakan karena matriksnya identik)*.

### B. Mengapa *External Standard* & *Standard Addition* Tidak Menggantikan ISTD
Di GC-MS, injeksi mikro $1\ \mu\text{L}$ ke *inlet* panas bersplit rentan berfluktuasi $\pm 5\text{–}20\%$ antar-run.

| Pendekatan | Prinsip & Posisi Penambahan | Kemampuan Mengoreksi Error Injeksi $1\ \mu\text{L}$ & Matriks |
| :--- | :--- | :--- |
| **External Standard** | Vial standar terpisah dari sampel; memplot $\text{Area}_{\text{analit}}$ langsung. | Tidak mengoreksi fluktuasi volume injeksi antar-vial maupun MICE. |
| **Standard Addition** | Menambahkan standar analit asli bertingkat ke beberapa vial alikuot sampel. | Mengoreksi matriks, **tetapi** sinyal $X + S$ menyatu di 1 injeksi sehingga butuh $3\text{–}5$ vial per sampel dan **tetap rentan variasi injeksi antar-vial**. |
| **ISTD (Idealnya *Isotope-Dilution*, misal Atrazine-$d_5$)** | Ditambahkan dengan konsentrasi tetap ($C_{\text{ISTD}}$) dan ber-**CoA** ke **semua vial standar & sampel**; di-plot sebagai rasio $\dfrac{\text{Area}_{\text{analit}}}{\text{Area}_{\text{ISTD}}}$. | **Membatalkan fluktuasi injeksi dalam tetesan $1\ \mu\text{L}$ yang sama.** Jika ISTD ko-elusi sempurna secara kimiawi dengan analit (polaritas/afinitas $-\text{Si}-\text{OH}$ identik) tetapi terpisah $+5\text{ Da}$ di *quadrupole*, MICE dan *loss* preparasi ikut saling mencoret. |

**Dua Syarat Mutlak ISTD:**
1. **Dijamin $0\%$ eksis di sampel alami:** Memakai senyawa yang mungkin ada di alam (misal teofilin untuk sampel kopi) menyebabkan $\text{Area}_{\text{ISTD}}$ di sampel membengkak oleh kontribusi alami sampel $\to$ hasil analit *underestimate* parah.
2. **Memiliki ion $m/z$ terpisah:** Pada ISTD terdeuterasi, pilih fragmen $m/z$ yang **masih mempertahankan atom deuteriumnya** agar tidak tumpang tindih dengan ion analit target.

### C. Rumus *Relative Response Factor* (RRF) & Konversi Akhir
$$RRF = \frac{\text{Area}_{\text{analit}} \times C_{\text{ISTD}}}{\text{Area}_{\text{ISTD}} \times C_{\text{analit}}}$$
$$C_{\text{terbaca}} = \frac{\text{Area}_{\text{analit, sampel}} \times C_{\text{ISTD}}}{\text{Area}_{\text{ISTD, sampel}} \times RRF}$$
$$C_{\text{sampel}}\ (\text{mg/kg}) = \frac{C_{\text{terbaca}}\ (\mu\text{g/mL}) \times V_{\text{akhir}}\ (\text{mL}) \times dF}{m_{\text{sampel}}\ (\text{g})}$$

---

## 5. Falsification Lab & Pertanyaan Terbuka

| Kondisi Kegagalan Klaim / Jebakan Lab | Akar Masalah (Layer -1 / -2) | Langkah Verifikasi / Mitigasi |
| :--- | :--- | :--- |
| **1. $m/z\ 28/32$ di *Air/Water Check* normal, tapi puncak analit polar *tailing* dan *bleed* muncul di suhu $220^\circ\text{C}$.** | Kebocoran $\text{O}_2$ di masa lalu sudah terlanjur merusak fase diam secara **ireversibel** membentuk silanol aktif. | Cek tren retensi & simetri puncak standar uji (*test mix*); jika *column trimming* tidak memulihkan, ganti kolom. |
| **2. Skor `Qual` library NIST $> 90$ pada mode *Full Scan* ternyata salah identifikasi senyawa.** | Kemiripan fragmen dominan homolog (alkana $\text{C}_{20}\text{–C}_{24}$) atau *Reverse Search* PBM mengabaikan puncak matriks ko-elusi. | Wajib kawinkan spektrum dengan *Retention Index* / $t_R$ standar serta cek ion molekuler/diagnostik bermassa tinggi. |
| **3. *Ion Ratio* sampel menyimpang meski standar kalibrasi baru dibuat.** | Rasio diambil dari *library* atau dari standar level tinggi yang *Quantifier*-nya saturasi di EM, atau terjadi ko-elusi di *Quantifier*. | Hitung *Ion Ratio* acuan dari standar tengah *batch* yang sama; periksa rasio silang antar-*qualifier* untuk melokalisasi ion yang tercemar. |
| **4. Pemakaian ISTD non-isotop (misal alkana $\text{C}_{18}$) tetap memberi akurasi buruk pada pestisida polar.** | $\text{C}_{18}$ inert terhadap $-\text{Si}-\text{OH}$ sehingga tidak mengalami MICE maupun *loss* partisi seperti analit polar. | Gunakan analog berlabel isotop stabil ($d_n$ / $^{13}\text{C}$) atau *analyte protectant* / *matrix-matched calibration*. |

**Pertanyaan Terbuka untuk Pendalaman Berikutnya:**
1. Kapan efisiensi *isotope-dilution ISTD* tetap bisa meleset di GC-MS—misalnya akibat efek *deuterium isotope shift* pada $t_R$ (terutama pada molekul sangat terdeuterasi di kolom kapiler panjang) atau pertukaran H/D pada gugus labil dalam pelarut protik?
2. Untuk kebutuhan metode *Full Scan* di lab saat ini, jika suatu saat perlu beralih ke kuantifikasi dari data *Full Scan* (**EIC**), pada *dwell/scan speed* berapa jumlah titik data (*data points across a peak*) mulai turun di bawah batas integrasi presisi?

---

## 6. Referensi Terverifikasi
1. **Data Instrumen Lab Lokal (Agilent GCMSD):** [RESULTS.CSV](file:///c:/Projects/learning-hub/references/Instrumentations/GC-MS/Test%20mix%20folder%2013%20oktober%202025/test%20mix%2031.D/RESULTS.CSV), [tmplibrp.txt](file:///c:/Projects/learning-hub/references/Instrumentations/GC-MS/Test%20mix%20folder%2013%20oktober%202025/test%20mix%2031.D/tmplibrp.txt), [Compound List.pdf](file:///c:/Projects/learning-hub/references/Instrumentations/GC-MS/Test%20mix%20folder%2013%20oktober%202025/test%20mix%2031.D/Compound%20List.pdf), dan [MSDA Chromatogram.pdf](file:///c:/Projects/learning-hub/references/Instrumentations/GC-MS/Test%20mix%20folder%2013%20oktober%202025/test%20mix%2031.D/MSDA%20Chromatogram.pdf) (`test mix 31.D`, metode `SampleMethod1 (split 20 banding 1).M`, pencarian `NIST20.L` via `PBM Apex`).
2. **Peta Jalan Internal:** [gc-ms-learning-roadmap.md](file:///c:/Projects/learning-hub/notes/analytical_chemistry/gc-ms/gc-ms-learning-roadmap.md) (Tonggak 5.1–5.3).
3. *Aturan toleransi regulatori (DDT $< 15\%$, *Ion Ratio* $\pm 20\text{–}30\%$) dan kerangka *Pre/Post-Spike* ditandai `[General Concept / Page Unverified]` karena belum diverifikasi langsung dari berkas PDF regulasi/buku teks di sesi ini.*
