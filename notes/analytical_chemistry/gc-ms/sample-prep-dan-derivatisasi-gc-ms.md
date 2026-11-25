---
title: Preparasi Sampel GC-MS, Manajemen Kelembaban & Kimia Derivatisasi (Tonggak 4)
domain: analytical_chemistry
technique: gc-ms
tags:
  - analytical-chemistry
  - gc-ms
  - sample-preparation
  - quechers
  - derivatization
  - silylation
  - fame
date: 2026-11-18
status: in-progress
related:
  - "[[gc-ms-learning-roadmap]]"
  - "[[gc-inlet-dan-liner-dynamics]]"
  - "[[inlet-maintenance-dan-column-trimming]]"
  - "[[microwave-acid-digestion-protocols]]"
---

# Preparasi Sampel GC-MS, Manajemen Kelembaban & Kimia Derivatisasi

> **One-Sentence Core Phenomenon:**  
> Berbeda dengan ICP-MS yang mendestruksi matriks menjadi ion atomik di asam pekat, preparasi GC-MS harus mengekstrak molekul organik **secara utuh**, menyingkirkan matriks berat non-volatil serta air ($\text{H}_2\text{O}$ yang memicu *backflash* $\sim 1.250\ \mu\text{L}$, hidrolisis fase diam, dan kerusakan reagen), lalu mengubah gugus polar berikatan hidrogen kuat menjadi turunan volatil yang stabil termal dan menghasilkan pola fragmentasi EI yang informatif.

---

## 1. Submarine Deconstruction (3 Abstraction Layers)

| Layer | Tahap & Material | Fenomena Fisika / Kimia | Parameter Kritis & Nilai Rujukan |
| :--- | :--- | :--- | :--- |
| **Layer 0**<br>*(SOP Lab & Keputusan Manager)* | *Clean-up* Matriks, Dehidrasi $\text{Na}_2\text{SO}_4$, Protokol Derivatisasi | Menyaring pigmen/lemak/gula agar *liner* dan *ion source* tidak cepat kotor (*cost & downtime* perawatan); memastikan ekstrak **kering sempurna** sebelum masuk vial GC atau reaksi sililasi; memilih antara injeksi langsung vs derivatisasi untuk memperluas jangkauan senyawa skrining. | Pengeringan pelarut via aliran $\text{N}_2$ kering & *anhydrous* $\text{Na}_2\text{SO}_4$ (*Sparkman dkk., 2011, hlm. 450, 454*); ekstrak air/asam reagen derivatisasi **dilarang** masuk langsung ke kolom (*hlm. 454, 456*). |
| **Layer -1**<br>*(Mekanika Instrumen & Kolom)* | *Inlet Liner*, Kolom Polisiloksan/PEG, Pustaka NIST | Sisa gula/lipid non-volatil membakar/mengotori *glass wool* di *liner* (memicu *ghost peaks* & aktivitas adsorpsi). Senyawa polar tak terderivatisasi menempel di situs aktif silanol $\to$ puncak *tailing* parah atau tidak terelusi sama sekali (*hlm. 445*). | Pelarut ekstraksi harus sesuai batas ekspansi liner (asetonitril QuEChERS $\sim 430\ \mu\text{L}$ per $1\ \mu\text{L}$, waspada *backflash* $\to$ [[gc-inlet-dan-liner-dynamics]]). |
| **Layer -2**<br>*(Kimia Organik & Termodinamika)* | Ikatan Hidrogen, Hidrolisis Siloksan, Substitusi Nukleofilik ($S_N$) Sililasi/Esterifikasi | Gugus $-\text{OH}, -\text{COOH}, -\text{NH}_2, -\text{SH}$ membentuk ikatan hidrogen intermolekul kuat $\to$ tekanan uap $P^\circ$ terlalu rendah sehingga molekul gosong (*pirolisis*) sebelum menguap. Derivatisasi mengganti H aktif dengan gugus non-polar (TMS, metil, asil) dan mengubah jalur fragmentasi EI. | Penambahan massa per gugus aktif: **TMS $+72\text{ Da}$**, **TBDMS $+114\text{ Da}$**, **Metil $+14\text{ Da}$**, **TFA $+96\text{ Da}$**, **Metoksim $+29\text{ Da}$** (*Sparkman dkk., 2011, Tabel G.1, hlm. 447–450*). |

---

## 2. Ekstraksi Fasa Organik & *Clean-Up* Matriks (Tonggak 4.1)

| Metode Ekstraksi | Mekanisme & Matriks Sasaran | Kelebihan & Titik Kritis untuk Skrining GC-MS |
| :--- | :--- | :--- |
| **LLE (*Liquid–Liquid Extraction*)** | Partisi kesetimbangan antara fasa air dan pelarut organik tak bercampur (heksana, DCM, etil asetat). | Sederhana; butuh pengeringan $\text{Na}_2\text{SO}_4$ anhidrat setelah pemisahan fasa agar tetesan emulsi air tidak ikut terinjeksi. |
| **SPE (*Solid-Phase Extraction*)** | Retensi selektif analit/pengotor pada adsorben *cartridge* lalu dielusi dengan pelarut organik kecil (*Sparkman dkk., 2011, hlm. 450*). | Sangat efektif memisahkan matriks berat sebelum evaporasi dan derivatisasi. |
| **QuEChERS** (*Quick, Easy, Cheap, Effective, Rugged, Safe*) `[General Concept / Page Unverified]` | (1) Ekstraksi asetonitril ($\text{MeCN}$); (2) *salting-out* pemisahan fasa dengan $\text{MgSO}_4 + \text{NaCl}$; (3) *clean-up* **d-SPE** memakai adsorben: **PSA** (serap asam organik, gula, pigmen polar), **C18** (serap lipid/lemak), **GCB** (serap pigmen klorofil/sterol). | **Catatan Inlet 8890:** Ekstrak QuEChERS berbasis asetonitril punya ekspansi uap sangat tinggi ($\sim 430\ \mu\text{L}$ per $1\ \mu\text{L}$ di $250^\circ\text{C}$, [[gc-inlet-dan-liner-dynamics]]). Gunakan injeksi kecil ($\sim 0{,}5\ \mu\text{L}$), *pulsed splitless*, atau *solvent exchange* ke etil asetat/heksana. |

---

## 3. Manajemen Kelembaban & Kompatibilitas Pelarut (Tonggak 4.2)

### A. Mengapa Air ($\text{H}_2\text{O}$) Adalah Musuh Nomor Satu GC-MS?
1. **Ledakan Ekspansi Uap (*Backflash*):** $1\ \mu\text{L}$ air cair mengembang menjadi **$\sim 1.250\ \mu\text{L}$** uap di liner $250^\circ\text{C}$—jauh melampaui volume kosong liner ($\sim 450\ \mu\text{L}$) dan menyemburkan kontaminan ke jalur pneumatik EPC 8890 ([[gc-inlet-dan-liner-dynamics]]).
2. **Kerusakan Kromatografi & Kolom:** Pelarut ber-tegangan permukaan tinggi yang tidak kompatibel dengan fase diam non-polar tidak mampu membasahi dinding kolom secara merata, merusak *solvent focusing* dan memicu puncak terbelah/melebar (*Sparkman dkk., 2011, hlm. 21–22*); selain itu air pada suhu tinggi menghidrolisis ikatan siloksan fase diam `[General Concept / Page Unverified]`.
3. **Menghancurkan Reaksi Sililasi:** Reagen sililasi (BSTFA, MSTFA, TMCS) bereaksi spontan dengan $\text{H}_2\text{O}$ (menjadi heksametildisiloksana yang menghabiskan reagen), sekaligus menghidrolisis produk turunan TMS kembali menjadi asam/alkohol bebas (*Sparkman dkk., 2011, Tabel G.1 hlm. 447–448*).

### B. Protokol Pengeringan & Pemilihan Pelarut Injeksi
* **Dehidrasi Kimiawi:** Lewatkan ekstrak organik di atas serbuk **Natrium Sulfat Anhidrat ($\text{Na}_2\text{SO}_4$)** (terlihat langsung pada langkah akhir ekstraksi DCM di *Practical Guide*, hlm. 454), atau uapkan pelarut di bawah aliran lembut **gas $\text{N}_2$ kering** dalam *dry block heater* sebelum derivatisasi (*hlm. 450*).
* **Pilihan Pelarut Aman Inlet & Kolom:** **n-Heksana**, **Iso-oktana**, **Etil Asetat**, atau **Diklorometana (DCM)**. Pada mode *splitless*, pilih pelarut dengan titik didih $10\text{--}20^\circ\text{C}$ **di atas** suhu awal oven agar *solvent focusing* bekerja optimal tanpa merusak puncak awal (*Sparkman dkk., 2011, hlm. 497*).

---

## 4. Reaksi Derivatisasi Senyawa Polar (Tonggak 4.3)

### A. Tiga Alasan Analitik Wajib Derivatisasi (*Sparkman dkk., 2011, hlm. 445–446*)
1. **Memungkinkan Analisis Senyawa Non-Volatil:** Senyawa dengan banyak ikatan hidrogen (gula, asam amino) akan terurai sebelum menguap jika disuntik mentah.
2. **Menghilangkan *Tailing* akibat Adsorpsi Situs Aktif:** Asam lemak bebas dan fenol masih bisa masuk kolom, namun menempel di situs aktif inlet/kolom dan menghasilkan puncak berekor parah.
3. **Meningkatkan Kualitas Spektrum Massa (Kunci Skrining Kualitatif!):** Derivatisasi bukan sekadar soal volatilitas—ia juga mengubah jalur fragmentasi agar menghasilkan **ion diagnostik unik** (contoh: turunan amfetamin di *Practical Guide*, Gbr. G.1 hlm. 446, berubah dari hanya 2 puncak umum menjadi 3 ion spesifik bermassa tinggi yang jauh lebih terpercaya untuk identifikasi).

### B. Matriks Jalur Reaksi & Aturan Praktik (*Practical Guide*, Tabel G.1 & hlm. 451–457)

| Teknik & Reagen | Gugus Sasaran | Pergeseran Massa | Mekanisme & Catatan Kritis Lab |
| :--- | :--- | :--- | :--- |
| **Sililasi (Silylation)**<br>`BSTFA` / `MSTFA` (+ katalis `TMCS` $1\%$)<br>*atau* `MTBSTFA` (+ `TBDMCS`) | $-\text{OH}$ (alkohol, fenol, gula), $-\text{COOH}$, $-\text{NH}_2 / -\text{NH}$ | **TMS:** **$+72\text{ Da}$** per gugus<br>**TBDMS:** **$+114\text{ Da}$** per gugus | Mengganti H aktif dengan gugus silil non-polar: $R\text{-OH} \to R\text{-O-Si(CH}_3)_3$. **Syarat mutlak:** sampel & pelarut (piridin / asetonitril *silylation-grade*) harus **bebas air total**. Turunan TMS kurang stabil terhadap hidrolisis sehingga harus cepat disuntikkan; **MTBSTFA (TBDMS)** jauh lebih stabil (*hlm. 447–448*). **Jejak khas di spektrum:** ion **$m/z\ 73$** $(\text{CH}_3)_3\text{Si}^+$ (*hlm. 455, 513*). |
| **Esterifikasi / Metilasi (FAME)**<br>`BF3/Methanol`, `MeOH/H2SO4`, atau `KOH/MeOH` | $-\text{COOH}$ (asam lemak bebas) & trigliserida | **Metil ester:** **$+14\text{ Da}$** per gugus $-\text{COOH}$ | Mengubah asam lemak polar tinggi titik didih menjadi *Fatty Acid Methyl Esters* (FAME) yang tajam dan mudah dicocokkan dengan pustaka NIST FAME. **Wajib ekstraksi balik** ke DCM/heksana + keringkan dengan $\text{Na}_2\text{SO}_4$ anhidrat sebelum injeksi (*hlm. 453–454*) agar sisa asam/air tidak merusak kolom! |
| **Asilasi & Alkilasi**<br>`TFAA`, `MBTFA`, `Ac2O`; `MethElute` | Amina ($-\text{NH}_2$), alkohol/fenol | **TFA:** **$+96\text{ Da}$**<br>**Metil:** **$+14\text{ Da}$** | Asilasi menekan polaritas amina (yang paling sulit disililasi tanpa katalis TMCS, *hlm. 455*) dan menghasilkan fragmen khas di wilayah massa lebih tinggi (*hlm. 446*). |
| **Metoksimasi (Oksimasi)**<br>`MOX reagent` *(metoksiamina)* | Gugus keto ($\text{C=O}$) pada gula pereduksi, $\alpha$-keto acid, steroid | **Methoxime:** **$+29\text{ Da}$** | Dilakukan **sebelum sililasi** (*hlm. 450, 452, 457*) untuk mengunci gugus karbonil sehingga tidak membentuk banyak isomer tautomer/anomer (menghindari munculnya puncak ganda untuk 1 senyawa!). |

---

## 5. Falsification Lab & Poin Presentasi Analis / Manager Lab

| Kasus / Pertanyaan di Ruang Presentasi | Akar Masalah (Layer -1 / -2) | Keputusan & Solusi Lab |
| :--- | :--- | :--- |
| **1. Analis:** *"Setelah derivatisasi asam lemak pakai $\text{BF}_3/\text{Metanol}$, boleh langsung ambil lapisan metanolnya dan suntik ke GC-MS supaya cepat?"* | Sisa $\text{BF}_3$, metanol berair, dan asam akan menghancurkan fasa diam kolom kapiler serta memicu *backflash* masif. | **Dilarang.** Ikuti protokol (*Sparkman dkk., 2011, hlm. 454*): dinginkan $\to$ tambah air $\to$ ekstrak FAME ke fasa organik (DCM/heksana) $\to$ keringkan dengan **$\text{Na}_2\text{SO}_4$ anhidrat**. |
| **2. Analis:** *"Kami derivatisasi ekstrak gula/asam amino pakai BSTFA, tapi puncak tidak muncul dan vial terlihat keruh putih."* | Masih ada sisa air/kelembaban di sampel atau vial $\implies$ BSTFA terhidrolisis habis sebelum bereaksi dengan analit. | Uapkan ekstrak hingga kering sempurna dengan aliran $\text{N}_2$ kering, pakai pelarut *silylation-grade*, baru tambahkan BSTFA/MSTFA + panaskan $60^\circ\text{C}$ (*hlm. 450, 452*). |
| **3. Analis:** *"Dalam skrining kualitatif ekstrak tumbuhan pakai BSTFA, kenapa selalu muncul puncak besar di **$m/z\ 73$** dan kenapa satu senyawa gula malah keluar jadi 2–3 puncak?"* | (a) $m/z\ 73$ adalah ion pecahan normal gugus trimetilsilil $(\text{CH}_3)_3\text{Si}^+$ (*hlm. 455, 513*); (b) Gula pereduksi punya kesetimbangan isomer/anomer jika gugus karbonilnya belum dikunci. | Gunakan nilai $m/z\ 73$ sebagai penanda suksesnya sililasi di spektrum, namun lakukan **metoksimasi (MOX)** terlebih dulu sebelum sililasi jika target mengandung gugus keto/gula pereduksi (*hlm. 450, 457*). |
| **4. Manager:** *"Kenapa sampel QuEChERS atau matriks berminyak butuh tahap clean-up d-SPE dan pengeringan, bukannya langsung disaring lalu diinjeksi?"* | Lipid, gula, dan air yang masuk ke GC akan merusak *liner*, menumpuk kerak di awal kolom & *ion source* 5977C—menggandakan frekuensi *column trimming* dan *downtime* cuci *source*. | Investasi $15\text{ menit}$ *clean-up* & pengeringan di meja preparasi menghemat berjam-jam *downtime* alat dan memperpanjang umur kolom serta *liner*. |

---

## 6. Referensi Terverifikasi
1. **Sparkman, O. D., Penton, Z. E., & Kitson, F. G.** (2011). *Gas Chromatography and Mass Spectrometry: A Practical Guide*, hlm. 15, 21–22, 445–457 [PDF hlm. 18, 24–25, 427–439] (alasan derivatisasi, Tabel G.1 pergeseran massa & stabilitas hidrolitik, Gbr. G.1 perbaikan pola spektrum, peran pengeringan $\text{N}_2$ & $\text{Na}_2\text{SO}_4$ anhidrat, metoksimasi sebelum sililasi, dan $m/z\ 73$ residu TMS) serta Tabel N.1 hlm. 513 [PDF hlm. 493].
2. **Integrasi Institute** (2025). *GC-MS_INTENS_15 Februari 2025.ppt* (topik derivatisasi *Fatty Acid*).
