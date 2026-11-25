---
title: Heated Transfer Line & Sistem Vakum Bertingkat GC-MS (8890 / 5977C)
domain: analytical_chemistry
technique: gc-ms
tags:
  - analytical-chemistry
  - gc-ms
  - first-principles
  - transfer-line
  - vacuum-system
  - turbomolecular-pump
  - agilent-5977c
date: 2026-11-18
status: reviewed
related:
  - "[[gc-ms-learning-roadmap]]"
  - "[[capillary-column-dan-van-deemter]]"
  - "[[electron-ionization-physics]]"
  - "[[air-water-check-dan-autotune-diagnostics]]"
---

# *Heated Transfer Line* & Sistem Vakum Bertingkat GC-MS (8890 / 5977C)

> **One-Sentence Core Phenomenon:**  
> Jembatan antara oven GC ($1\text{ atm}$, suhu berubah-ubah) dan ruang MSD ($\le 10^{-5}\text{ Torr}$) dijaga oleh *heated transfer line* bersuhu tinggi agar uap analit tidak mengembun di zona perbatasan, sementara dua tahap pompa vakum (*foreline roughing pump* + *turbomolecular pump*) terus membuang gas Helium ($1\text{--}2\text{ mL/min}$) sehingga ion dapat bergerak bebas tanpa tumbukan di dalam kuadrupol.

---

## 1. Submarine Deconstruction (3 Abstraction Layers)

| Layer | Zona & Komponen | Fenomena Fisika / Operasional | Parameter Kritis & Nilai Rujukan |
| :--- | :--- | :--- | :--- |
| **Layer 0**<br>*(SOP Lab & Keputusan Manager)* | Kontrol Suhu *Transfer Line*, Urutan Hidup/Mati Vakum, Pembuangan Exhaust & Oli | Menjaga suhu *transfer line* cukup tinggi untuk senyawa bertitik didih tertinggi; menyalakan *forepump* lebih dulu sebelum *turbo*, dan mematikan *turbo* sebelum *forepump*; **membiarkan *turbo pump* tetap menyala saat *idle***; menyalurkan *exhaust forepump* ke *fume hood* dan mengganti oli rutin sebagai limbah B3. | Suhu *transfer line* umumnya $280\text{--}300^\circ\text{C}$ `[General Concept / Page Unverified]`; ganti oli *rotary vane* tipikal tiap $\sim 3\text{ bulan}$ tergantung beban (*Sparkman dkk., 2011, hlm. 502*); jaga *turbo* tetap menyala saat *standby* (*hlm. 103*). |
| **Layer -1**<br>*(Mekanika Interface & Pompa 8890/5977C)* | Pipa Pemanas Interface GC–MS, *Foreline Pump* (*Rotary Vane* / *Dry Scroll*), *Turbomolecular Pump* | Kolom $0{,}25\text{ mm}$ masuk langsung ke blok sumber ion melalui *transfer line* berpemanas independen. *Forepump* menyedot tekanan awal ke $\sim 10^{-1}\text{ Pa}$ sebagai syarat kerja *turbopump* (bilah rotor-stator kecepatan tinggi), yang menurunkan tekanan ke vakum tinggi $\le 10^{-3}\text{ Pa}$. | Alir $\text{He}$ $1\text{--}2\text{ mL/min}$ ditangani *turbopump* $\sim 50\text{ L/s}$ *(Sparkman dkk., 2011, hlm. 85, 102)*; kecepatan *turbo* untuk $\text{He}$ **$\sim 30\%$ lebih lambat** dibanding $\text{N}_2$/udara (*hlm. 104*). |
| **Layer -2**<br>*(Dinamika Gas & Mean Free Path)* | Aliran Molekuler vs Viskos, *Mean Free Path*, Pendinginan Adiabatik | Pada tekanan analyzer $\le 10^{-3}\text{ Pa}$ ($\approx 10^{-5}\text{ Torr}$), jarak bebas rata-rata (*mean free path*) jauh melebihi panjang lintasan kuadrupol sehingga ion tidak bertumbukan atau menyimpang dari medan listrik Mathieu. Ekspansi mendadak gas ke vakum menimbulkan pendinginan adiabatik. | Konversi $1\text{ Torr} \approx 133\text{ Pa}$; tekanan analyzer $\le 10^{-3}\text{ Pa}$ ($\sim 10^{-5}\text{ Torr}$), *forepump* $\sim 10^{-1}\text{ Pa}$, ruang EI terbuka $\sim 10^{-1}\text{ Pa}$ *(Sparkman dkk., 2011, hlm. 85, 99)*. |

---

## 2. *Heated Transfer Line* (Jembatan GC 8890 $\to$ 5977C MSD)

```
 [ Oven GC 8890 ] ────► [ Heated Transfer Line ] ────► [ Ion Source EI 5977C ]
 (40 °C → 320 °C)       (Pemanas independen ~280–300°C)    (Vakum ~10⁻¹ Pa lokal;
                        Mencegah "Cold Spot"             analyzer ≤ 10⁻³ Pa)
```

1. **Koneksi Langsung Kolom Kapiler Sempit:**  
   Pada kolom kapiler standar $0{,}25\text{--}0{,}32\text{ mm}$ i.d. dengan alir Helium $1\text{--}2\text{ mL/min}$, seluruh gas pembawa dan uap analit langsung dimasukkan ke ruang ionisasi melalui pipa logam *transfer line* berpemanas independen—pompa turbo $\sim 50\text{ L/s}$ (atau lebih besar) sanggup menyedot beban gas tersebut (*Sparkman dkk., 2011, hlm. 85, 102*). *(Sebaliknya, kolom lebar $0{,}53\text{ mm}$ i.d. menghasilkan beban gas terlalu besar untuk koneksi langsung ke MSD standar, hlm. 55 & 85).*
2. **Bahaya *Cold Spot* vs *Hot Spot*:**
   * ***Cold Spot* (Suhu Terlalu Rendah):** Uap analit bertitik didih tinggi yang baru keluar dari oven panas langsung mengembun di dinding bagian dalam ujung kolom/transfer line yang lebih dingin $\implies$ puncak mengalami *tailing* parah atau hilang sama sekali. Selain itu, ekspansi gas ke vakum memicu **pendinginan adiabatik** di ujung keluar, sehingga pemanasan independen wajib memadai (*Sparkman dkk., 2011, hlm. 88, 107*).
   * ***Hot Spot* / Suhu Berlebih:** Jika *transfer line* disetel jauh melampaui batas suhu maksimum fase diam kolom (terutama fase polar seperti WAX), bagian ujung kolom di dalam *transfer line* mengalami *bleed* kronis atau mendegradasi analit labil termal sebelum sempat terionisasi `[General Concept / Page Unverified]`.

---

## 3. Arsitektur Sistem Vakum Bertingkat (2 Tahap)

### A. Mengapa Vakum Tinggi Mutlak Diperlukan?
Sepanjang perjalanan dari *ion source* $\to$ *quadrupole* $\to$ detektor, lintasan ion **wajib dikendalikan 100% oleh medan listrik** (*Sparkman dkk., 2011, hlm. 99*). Jika tekanan ruang masih tinggi, ion akan bertumbukan dengan molekul gas sisa (He, $\text{N}_2$, $\text{H}_2\text{O}$), menyebabkan hamburan lintasan (gagal mencapai detektor) atau fragmentasi sekunder tak terkontrol.
* **Catatan Bacaan Tekanan (*Gauge Trap*):** Pada *readout* software GC-MS, nilai vakum yang terbaca adalah tekanan di ruang **analyzer / housing** ($\le 10^{-3}\text{ Pa}$ atau $\sim 10^{-5}\text{ Torr}$), **bukan** tekanan di dalam volume kecil *ion source* EI terbuka ($\sim 10^{-1}\text{ Pa}$) (*Sparkman dkk., 2011, hlm. 99*).

### B. Peran Dua Pompa Secara Berantai

| Tahap | Jenis Pompa | Rentang Tekanan | Mekanisme Kerja & Hal Kritis di Lab |
| :--- | :--- | :--- | :--- |
| **Tahap 1: *Low Vacuum* (*Foreline / Roughing Pump*)** | *Oil-Vane Rotary Pump* (umum) atau *Dry Scroll Pump* (bebas oli, lebih mahal) | Atmosfer $\to \sim 10^{-1}\text{ Pa}$ *(~10⁻³ s.d. 10⁻² Torr)* | Menyedot gas awal dari ruang MSD sekaligus menjadi pembuangan belakang (*backing*) bagi *turbo pump*. **Turbo pump tidak bisa bekerja tanpa forepump.** *(Sparkman dkk., 2011, hlm. 99–101)*. |
| **Tahap 2: *High Vacuum* (*Turbomolecular Pump*)** | Turbin sudu rotor–stator kecepatan sangat tinggi *(50.000–70.000 rpm, [[gc-ms-learning-roadmap]])* | $\sim 10^{-1}\text{ Pa} \to \le 10^{-3}\text{ Pa}$ *($10^{-5}\text{--}10^{-6}\text{ Torr}$)* | Bekerja seperti mesin jet mini yang memukul molekul gas dari ruang analyzer ke arah mulut *forepump*. **Wajib ada *forepump* aktif di belakangnya** (*hlm. 101–103*). |

### C. Aturan Emas Operasional & Keselamatan untuk Analis & Manager Lab
1. **Urutan Start-Up & Shutdown (Aturan Keras):**  
   * *Pump down:* Nyalakan *forepump* dulu sampai vakum dasar tercapai ($\sim 10^{-1}\text{ Pa}$), baru *turbo pump* berputar (*Sparkman dkk., 2011, hlm. 101, 103*).
   * *Venting:* Matikan *turbo pump* lebih dulu (dan dinginkan semua zona panas MSD hingga mendekati suhu ruang sebelum buka vakum agar oksigen tidak merusak dan uap tidak mengembun!), baru matikan *forepump* (*hlm. 103, 503*).
2. **Jangan Matikan *Turbo Pump* Hanya Karena Alat Tidak Dipakai 1–2 Minggu:**  
   *Practical Guide* (hlm. 103) memperingatkan bahwa *turbo pump* harus dibiarkan tetap menyala (*standby* dengan vakum terjaga) meskipun GC-MS tidak dipakai sementara, karena bantalan (*bearing*) beberapa desain *turbo pump* dapat mengalami deformasi dan gagal saat dinyalakan ulang setelah diam selama $2\text{--}3\text{ minggu}$.
3. **Bahaya Partikel Jatuh ke Rotor Turbo:**  
   Benda padat sekecil apa pun (serpihan kaca kolom *fused silica* atau potongan septum) yang tersedot ke bilah rotor yang berputar puluhan ribu rpm memicu **kerusakan mekanis katastrofik** (*Sparkman dkk., 2011, hlm. 103*). *(Catatan Manager: Program tukar-tambah/rebuilt turbo berbiaya setengah harga hanya berlaku jika pompa yang ditukar masih dalam kondisi hidup/berfungsi—bukan hancur total, hlm. 103).*
4. **Keselamatan Exhaust & Limbah Oli *Forepump*:**  
   Hampir seluruh pelarut dan analit yang tidak terionisasi berakhir di **oli dan saluran buang *forepump*** (*Sparkman dkk., 2011, hlm. 100–101*). Saluran buang *rotary pump* (dan *split vent* GC) wajib dialirkan ke *fume hood* atau lewat *mist eliminator*/filter karbon; oli bekasnya adalah **limbah B3** dan harus dipantau warna/kekeruhannya agar uap oli tidak balik mencemari spektrum latar belakang (*background*).

---

## 4. Falsification Lab & Poin Presentasi Analis / Manager Lab

| Kasus / Pertanyaan di Ruang Presentasi | Mekanisme Penyebab (Layer -1 / -2) | Keputusan & Jawaban Lab (8890 / 5977C) |
| :--- | :--- | :--- |
| **1. Manager:** *"Bulan depan tidak ada sampel selama 3 minggu. Kita matikan total saja GC-MS-nya supaya hemat listrik dan awetkan *turbo pump*?"* | *Turbo pump* yang didiamkan mati $2\text{--}3\text{ minggu}$ berisiko mengalami deformasi *bearing* dan gagal start ulang; selain itu tiap *vent/pump-down* butuh waktu lama membuang uap air yang menempel di dinding logam *(Sparkman dkk., 2011, hlm. 103, 110)*. | Lebih aman membiarkan MSD tetap dalam kondisi vakum *standby* dengan aliran He minimal (kecuali ada jadwal perawatan bongkar), alih-alih mematikan dan membuka vakum berulang-ulang. |
| **2. Analis:** *"Puncak senyawa bertitik didih tinggi tiba-tiba berekor panjang (*tailing*) atau hilang, padahal suhu akhir oven sudah dinaikkan."* | *Cold spot* pada *transfer line* menyebabkan analit mengembun kembali di ujung kolom sebelum masuk ke *ion source*. | Periksa setelan suhu *transfer line* di method (pastikan setara/di atas suhu elusi senyawa akhir, tanpa melampaui batas panas kolom). |
| **3. Analis:** *"Saat ganti kolom di sisi MSD, ada serpihan ujung kolom jatuh ke dalam ruang sumber ion—aman tidak langsung di-*pump down*?"* | Serpihan *fused silica* yang tersedot aliran udara saat *pump down* dapat menghantam bilah rotor *turbomolecular pump* yang berputar puluhan ribu rpm. | **Dilarang keras *pump down*** sebelum seluruh serpihan dibersihkan/dikeluarkan dari ruang sumber ion agar terhindar dari kehancuran total *turbo pump* (*Sparkman dkk., 2011, hlm. 103*). |
| **4. Analis / K3:** *"Di ruang instrumen tercium bau pelarut menyengat dan baseline latar belakang naik meski kolom sudah bersih."* | *Exhaust* pompa *rotary vane* tidak tersambung ke *fume hood*/*filter*, atau oli *forepump* sudah jenuh pelarut/kotor dan mengalami *backstreaming*. | Sambungkan *exhaust* *forepump* & *split vent* ke *fume hood* / *mist eliminator*, cek kejernihan oli pompa, dan ganti oli berkala sebagai limbah B3 (*Sparkman dkk., 2011, hlm. 100–101, 502*). |

---

## 5. Referensi Terverifikasi
1. **Sparkman, O. D., Penton, Z. E., & Kitson, F. G.** (2011). *Gas Chromatography and Mass Spectrometry: A Practical Guide*, hlm. 85–88 [PDF hlm. 87–90] (Bab 3 *GC/MS Interface*, koneksi langsung kolom $250\text{--}320\ \mu\text{m}$, pendinginan adiabatik), hlm. 99–104 [PDF hlm. 101–106] (Bab 4.3 *Vacuum System*, tekanan analyzer vs *ion source*, *rotary vane forepump* & limbah oli, *turbomolecular pump*, kecepatan pompa $\text{He}$ vs $\text{N}_2$, larangan mematikan *turbo* jangka panjang & bahaya partikel), dan hlm. 502–504 [PDF hlm. 482–484] (jadwal ganti oli & pendinginan sebelum *venting*).
