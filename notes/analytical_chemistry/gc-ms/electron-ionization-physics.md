---
title: Fisika Sumber Ionisasi Elektronik (EI 70 eV) pada Single Quadrupole GC-MS
domain: analytical_chemistry
technique: gc-ms
tags:
  - analytical-chemistry
  - gc-ms
  - first-principles
  - electron-ionization
  - ion-source
  - agilent-5977c
date: 2026-11-18
status: reviewed
related:
  - "[[gc-ms-learning-roadmap]]"
  - "[[capillary-column-dan-van-deemter]]"
  - "[[single-quadrupole-mathieu-mechanics]]"
  - "[[perbandingan-spektrometri-emisi-dan-massa]]"
---

# Fisika Sumber Ionisasi Elektronik (EI 70 eV) pada Single Quadrupole GC-MS

> **One-Sentence Core Phenomenon:**  
> Sumber ionisasi elektronik (EI) menembakkan berkas elektron berenergi baku $70\text{ eV}$ melintasi uap analit di ruang vakum ($\sim 1\text{ cm}^3$) sehingga interaksi medan elektromagnetik elektron–molekul melepaskan elektron valensi ($M \to M^{+\bullet}$) disertai energi berlebih yang memicu fragmentasi *unimolekular* khas (*fingerprint*) dan konsisten secara global di pustaka spektra NIST/Wiley.

---

## 1. Submarine Deconstruction (3 Abstraction Layers)

| Layer | Zona & Komponen | Fenomena Fisika / Operasional | Parameter Kritis & Nilai Rujukan |
| :--- | :--- | :--- | :--- |
| **Layer 0**<br>*(SOP Lab & Keputusan Manager)* | *Solvent Delay*, *Dual Filament*, Suhu Ion Source, Pencocokan Pustaka | Mematikan filamen saat pelarut keluar (*solvent delay*) untuk memperpanjang umur filamen & menjaga kebersihan lensa; memanfaatkan *dual filament* Agilent agar run tidak berhenti jika satu filamen putus; mencocokkan spektrum terhadap pustaka NIST/Wiley. | Energi elektron standar **$70\text{ eV}$**; pustaka NIST08 memuat $220.435$ spektra ($192.262$ senyawa) & Wiley ed. 9 memuat $668.092$ spektra *(Sparkman dkk., 2011, hlm. 106–107)*. |
| **Layer -1**<br>*(Mekanika Sumber Ion 5977C/Agilent)* | Filamen W–Re, *Electron Aperture*, Magnet Kolimasi, *Trap/Collector*, *Repeller* ($+$), *Extractor/Focus Lenses* ($-$) | Emisi termionik dari kawat tungsten–renium melewati celah *aperture* menuju *collector* ($+V$). Magnet eksternal memaksa elektron melintasi lintasan heliks. *Repeller* ($+V$) mendorong kation keluar ke *extractor/focus lenses* ($-V$) menuju quadrupole, sementara molekul netral dan anion dibuang vakum/ditangkap *repeller*. | Volume ruang ionisasi terbuka $\sim 1\text{ cm}^3$; tekanan lokal $\sim 10^{-1}\text{ Pa}$; sumber ion dipanaskan independen untuk melawan pendinginan adiabatik ekspansi gas ke vakum *(Sparkman dkk., 2011, hlm. 105–107; Smith, 2004, hlm. 5–8)*. |
| **Layer -2**<br>*(Fisika Kuantum & Kinetika Fragmentasi)* | Interaksi Medan Elektron–Molekul, Kurva Efisiensi Ionisasi, Fragmentasi Unimolekular | Bukan tumbukan mekanik "bola biliar", melainkan transfer energi kuantum saat elektron lewat dekat awan elektron molekul. Panjang gelombang de Broglie elektron $70\text{ eV}$ ($\approx 0{,}147\text{ nm}$) setara jarak ikatan kovalen `[General Concept / Page Unverified]`. Kelebihan energi di atas $IE$ ($\sim 5\text{–}15\text{ eV}$) membelah $M^{+\bullet}$ secara homolitik atau penataan ulang (*rearrangement*). | Efisiensi ionisasi EI sangat rendah: hanya **$0{,}01\%\text{--}0{,}001\%$** *(Sparkman dkk., 2011, hlm. 106)* atau $< 1$ dari $1.000$ molekul *(Smith, 2004, hlm. 6)*; $\sim 20\%$ spektra NIST08 tidak memiliki puncak $M^{+\bullet}$ *(Sparkman dkk., 2011, hlm. 104)*. |

---

## 2. Membongkar Mitos "Bola Biliar" & Mengapa Harus $70\text{ eV}$

### A. Fisika Interaksi: Gelombang Elektron vs Awan Elektron Molekul
* **Bukan Tumbukan Fisik Bola Biliar:** Baik *Practical Guide* (Sparkman dkk., 2011, hlm. 105–106) maupun Smith (2004, hlm. 6) menegaskan bahwa istilah lama *"Electron Impact"* menyesatkan. Molekul sebagian besar berupa ruang kosong, dan massa elektron proyektil terlalu kecil untuk memindahkan energi kinetik secara mekanik layaknya bola biliar.
* **Transfer Energi Medan Dekat:** Saat elektron cepat ($50\text{--}70\text{ eV}$) melintas dekat awan kerapatan elektron molekul, medan listriknya berinteraksi secara mekanika kuantum dan memindahkan energi cukup besar untuk melontarkan satu elektron dari orbital ikatan atau non-ikatan (*bonding/nonbonding*), menghasilkan radikal kation $M^{+\bullet}$:
  $$M + e^-_{(70\text{ eV})} \longrightarrow M^{+\bullet} + 2e^-$$
* **Kesetaraan Panjang Gelombang de Broglie** `[General Concept / Page Unverified]`:  
  Elektron yang dipercepat melewati beda potensial $V = 70\text{ V}$ memiliki panjang gelombang de Broglie:
  $$\lambda = \frac{h}{\sqrt{2 m_e e V}} \approx 0{,}147\text{ nm}\ (\approx 0{,}14\text{--}0{,}15\text{ nm})$$
  Nilai ini seorde dengan panjang ikatan kovalen organik umum dan ukuran awan elektron molekul, sehingga probabilitas kopling energi mencapai wilayah plateau maksimumnya.

### B. Mengapa Konvensi Global Memilih $70\text{ eV}$?
1. **Ambang Ionisasi vs Fragmentasi:** Sebagian besar molekul organik memiliki energi ionisasi ($IE$) sekitar **$5\text{--}15\text{ eV}$** *(Smith, 2004, hlm. 6; rata-rata $\sim 10\text{ eV}$, Sparkman dkk., 2011, hlm. 105)*, sedangkan energi disosiasi ikatan kovalen bahkan lebih kecil. Fragmentasi maksimum muncul mulai sekitar $30\text{ eV}$ *(Sparkman dkk., 2011, hlm. 105)*.
2. **Stabilitas Plateau & Reprodusibilitas Pustaka:** Pada $70\text{ eV}$, kita berada jauh di wilayah *plateau* efisiensi ionisasi/fragmentasi `[General Concept / Page Unverified]`: fluktuasi kecil voltase percepatan tidak mengubah rasio intensitas pecahan ion. Konvensi $70\text{ eV}$ menjamin spektrum senyawa di Agilent 5977C lab kita identik polanya dengan instrumen lain di seluruh dunia, sehingga pencocokan pustaka NIST/Wiley menjadi sah *(Sparkman dkk., 2011, hlm. 105)*.
3. **Konsekuensi "Hard Ionization" (Batas yang Harus Dipahami Analis):**  
   Sisa energi berlebih setelah mengionisasi ($\sim 60\text{ eV}$) tidak seluruhnya ditransfer ke molekul, tetapi bagian yang terserap sebagai energi vibrasi internal memicu pemecahan ikatan *unimolekular* menjadi fragmen khas ($A^+ + B^\bullet$ melalui pembelahan homolitik, atau pelepasan molekul netral genap elektron lewat *rearrangement*, Smith, 2004, hlm. 6–7). Akibatnya, sekitar **$20\%$ senyawa di NIST08 tidak menampilkan puncak ion molekuler $M^{+\bullet}$** sama sekali *(Sparkman dkk., 2011, hlm. 104)*—sehingga penentuan bobot molekul senyawa tak dikenal bisa gagal jika hanya mengandalkan EI.

### C. Efisiensi Sangat Kecil ($\sim 0{,}001\%\text{--}0{,}01\%$), Mengapa Tetap Sensitif?
* Bahkan dengan bantuan magnet kolimasi, kurang dari $1$ dari $1.000$ molekul yang terionisasi (*Smith, 2004, hlm. 6*; atau $0{,}01\%\text{--}0{,}001\%$, *Sparkman dkk., 2011, hlm. 106*).
* Namun karena jumlah molekul dalam $1\text{ pg}\text{--}10\text{ pg}$ analit berjumlah miliaran hingga triliunan molekul dan detektor *electron multiplier* melipatgandakan satu ion menjadi jutaan elektron dalam kondisi vakum minim *noise*, injeksi $10\text{ pg}$ heksaklorobenzena masih menghasilkan rasio sinyal-terhadap-latar $> 10:1$ pada $m/z\ 284$ *(Sparkman dkk., 2011, hlm. 106)*.

---

## 3. Anatomi & Mekanika Hardware Sumber Ion EI (Konteks Agilent 8890 / 5977C)

```
                         [ Filamen W-Re ]
                                │
             (70 eV e⁻, lintasan heliks oleh Magnet N/S)
                                ▼
  [ Repeller (+V) ] ──► [ Ion Volume ~1 cm³ ] ──► [ Extractor (-V) ] ──► [ Focus Lenses (-V) ] ──► Quadrupole
  (Dorong kation (+);       ▲        │
   netralkan anion)         │        ▼
                    Uap Analit     [ Collector / Trap (+V) ]
                (Ujung kolom masuk
                 tegak lurus bidang)
```
*(Adaptasi skematik Smith, 2004, Gbr. 1.2 hlm. 5 & Sparkman dkk., 2011, Gbr. 4.12 hlm. 106)*

1. **Filamen Ganda (*Dual Filaments*):** Pada arsitektur MS Agilent (*Triple Quadrupole Concepts Guide*, hlm. 21, relevan dengan desain sumber EI Agilent), tersedia dua filamen tungsten–renium yang dapat dipilih dan di-*tune* terpisah—memberikan redundansi operasional jika satu filamen putus di tengah *sequence* tanpa harus langsung *venting* instrumen.
2. **Magnet Kolimasi Eksternal:** Memutar lintasan elektron menjadi jalur **heliks sempit**, memperpanjang waktu dan peluang elektron berinteraksi dengan awan molekul di ruang sempit $\sim 1\text{ cm}^3$ *(Smith, 2004, hlm. 5–6; Sparkman dkk., 2011, hlm. 105)*.
3. **Pemilahan Muatan di Ruang Sumber:**
   * **Molekul Netral & Molekul Tereksitasi:** Tidak terpengaruh medan listrik dan langsung disedot keluar oleh pompa vakum *(Smith, 2004, hlm. 6, 8)*.
   * **Ion Negatif:** Terbentuk sangat jarang pada EI standar karena penangkapan elektron butuh elektron berenergi sangat rendah ($\sim 0{,}1\text{ eV}$). *Repeller* bermuatan positif ($+V$) menarik dan menetralkan anion, sekaligus **mendorong kation positif** keluar melewati celah *extractor* dan *focusing plate* bermuatan negatif ($-V$) menuju quadrupole *(Smith, 2004, hlm. 7–8)*.
4. **Pemanasan Independen Sumber Ion & Lensa:** Gas efluen kolom yang masuk ke ruang vakum tinggi mengalami **pendinginan adiabatik** (*adiabatic cooling*). Pemanasan blok sumber ion (tipikal $\sim 230\text{--}300^\circ\text{C}$ tergantung metode `[General Concept / Page Unverified]`) mencegah analit semivolatil dan kontaminan mengembun serta berpolimerisasi di permukaan *repeller* dan *focus lenses* *(Sparkman dkk., 2011, hlm. 107; Smith, 2004, hlm. 8)*.

---

## 4. Falsification Lab & Poin Presentasi Analis / Manager Lab

| Kasus / Pertanyaan di Ruang Presentasi | Mekanisme Penyebab (Layer -1 / -2) | Tindakan & Argumen Lab (8890 / 5977C) |
| :--- | :--- | :--- |
| **1. Analis:** *"Kenapa wajib pasang **Solvent Delay** dan mematikan filamen saat pelarut keluar?"* | Konsentrasi uap pelarut raksasa membanjiri sumber ion $\implies$ berkas elektron memicu polimerisasi/deposisi karbon di *repeller*, *extractor*, dan *focus plate*, plus mempercepat erosi filamen. | *Solvent delay* melindungi permukaan logam sumber ion dari perubahan potensial elektrostatik sehingga interval cuci *source* memanjang berbulan-bulan *(Smith, 2004, hlm. 8)*. |
| **2. Manager:** *"Kenapa tidak langsung buka/venting MSD segera setelah run selesai untuk cuci source agar hemat downtime?"* | Membuka ruang vakum saat sumber ion dan kolom masih panas menyebabkan oksidasi cepat, plus aliran efluen kolom yang belum berhenti langsung mengembun permanen di bagian logam yang mendingin. | Wajib turunkan suhu pemanas MS/GC dan hentikan efluen sebelum *venting* hingga suhu ruang *(Sparkman dkk., 2011, hlm. 105)*. |
| **3. Analis:** *"Pustaka NIST memberi skor kecocokan rendah dan puncak molekul $M^{+\bullet}$ hilang. Apakah instrumen rusak?"* | EI $70\text{ eV}$ adalah *hard ionization* ($\sim 20\%$ senyawa di NIST08 tidak punya puncak $M^{+\bullet}$), atau terdapat ko-elusi di puncak kromatogram yang menghasilkan spektrum komposit. | Cek kemurnian puncak lewat EIC (hindari *composite spectrum*, *Smith, 2004, hlm. 3*); jika senyawa memang labil dan $M^{+\bullet}$ lenyap total di $70\text{ eV}$, EI single-quad butuh konfirmasi standar murni atau teknik ionisasi lunak (CI). |
| **4. Analis:** *"Sensitivitas turun meski tekanan vakum dan alir He normal; repeller voltage di autotune melonjak."* | Ion produk yang terpolimerisasi mengisolasi permukaan *repeller* dan lensa fokus sehingga medan pendorong melemah *(Smith, 2004, hlm. 8)*. | Lakukan pembersihan mekanis/kimiawi pada *ion source* (bukan batang quadrupole *quartz mandrel*-nya, yang perawatannya khusus teknisi terlatih, *Sparkman dkk., 2011, hlm. 107*). |

---

## 5. Referensi Terverifikasi
1. **Sparkman, O. D., Penton, Z. E., & Kitson, F. G.** (2011). *Gas Chromatography and Mass Spectrometry: A Practical Guide*, hlm. 104–107 [PDF hlm. 106–109] (EI 70 eV, efisiensi $0{,}01\%\text{--}0{,}001\%$, NIST08/Wiley, pendinginan adiabatik, dan larangan *venting* saat panas).
2. **Smith, R. M.** (2004). *Understanding Mass Spectra: A Basic Approach* (2nd ed.), hlm. 3–8 [PDF hlm. 17–22] (anatomi sumber EI, jalur elektron heliks, Tabel 1.2 produk ionisasi, erosi/polimerisasi permukaan lensa, dan peran *solvent delay*).
3. **Agilent Technologies.** *7000/7010 Series Triple Quadrupole GC/MS System Concepts Guide*, hlm. 14 & 21 (referensi arsitektur sumber EI *dual-filament* Agilent pada sistem GC/MS).
