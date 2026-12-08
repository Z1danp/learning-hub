---
title: Diagnostik Air/Water Check & Evaluasi Laporan Autotune PFTBA (5977C MSD)
domain: analytical_chemistry
technique: gc-ms
tags:
  - analytical-chemistry
  - gc-ms
  - diagnostics
  - autotune
  - pftba
  - air-water-check
  - agilent-5977c
date: 2026-11-18
status: reviewed
related:
  - "[[gc-ms-learning-roadmap]]"
  - "[[sistem-vakum-dan-transfer-line]]"
  - "[[inlet-maintenance-dan-column-trimming]]"
  - "[[hed-dan-electron-multiplier-detector]]"
---

# Diagnostik *Air/Water Check* & Evaluasi Laporan *Autotune* PFTBA (5977C MSD)

> **One-Sentence Core Phenomenon:**  
> Sebelum menyuntikkan satu sampel pun, *Air/Water Check* membedakan kebocoran udara atmosferik ($\text{N}_2:\text{O}_2 \approx 4:1$) dari sisa kelembaban pasca-perawatan ($m/z\ 18$ tunggal), sementara *Autotune* PFTBA mengkalibrasi skala massa dan melacak kesehatan *ion source* serta *electron multiplier* lewat rasio fragmen $m/z\ 69, 219, 502$, lebar puncak, *Repeller*, dan *EM Volts*.

---

## 1. Submarine Deconstruction (3 Abstraction Layers)

| Layer | Zona & Instrumen | Fenomena Operasional / Fisika | Parameter Kritis & Batas Rujukan |
| :--- | :--- | :--- | :--- |
| **Layer 0**<br>*(SOP Harian Analis & Manager)* | *Air/Water Check*, *PFTBA Autotune*, *Logbook* Tren | Pengecekan rutin harian/pasca-ganti kolom atau tabung gas; membedakan kebocoran nyata dari sisa air; memutuskan kapan harus ganti septum, perbaiki *fitting*, atau menjadwalkan cuci *ion source* / beli EM baru berdasarkan tren logbook. | Cek harian GLP (*Smith, 2004, hlm. 34; Sparkman dkk., 2011, hlm. 504, 510*); selalu mulai cek tabung He baru dari **$m/z\ 10$** untuk melihat kebocoran & Argon ($m/z\ 40$) (*hlm. 505*). |
| **Layer -1**<br>*(Mekanika Diagnostik 5977C)* | Katup Kalibran PFTBA, Lensa *Ion Source*, *Quartz Quadrupole*, EM | Katup PFTBA melepas uap perfluorotributilamina sesaat ke *ion source*. Software menyesuaikan voltase *repeller/lenses*, rasio DC/RF (*scan line*), dan tegangan *EM* agar $m/z\ 69, 219, 502$ tepat massa, simetris, dan mencapai target *gain*. | Jangan biarkan katup PFTBA bocor/terbuka terlalu lama karena mengotori *source* dan memunculkan $m/z\ 69, 131, 219, 502$ di semua spektrum sampel (*Sparkman dkk., 2011, hlm. 510, 513*). |
| **Layer -2**<br>*(Komposisi Udara, Isotop & Ionisasi)* | Rasio Atmosfer $\text{N}_2/\text{O}_2$, Pola Isotop $^{13}\text{C}$, Pergeseran Medan oleh Kerak | Udara luar memiliki rasio $\text{N}_2$ ($78\%$) : $\text{O}_2$ ($21\%$) $\approx 4:1$. Ion PFTBA ($^{12}\text{C}_n\text{F}_m\text{N}^+$) memiliki kelimpahan puncak $M+1$ proporsional terhadap jumlah karbon ($1{,}1\%\text{ per atom C}$) dan defek massa sangat kecil karena dominan atom $^{19}\text{F}$. | Ion PFTBA: $69\ (\text{CF}_3^+)$, $219\ (\text{C}_4\text{F}_9^+)$, $502\ (\text{C}_9\text{F}_{20}\text{N}^+)$; rasio isotop $^{13}\text{C}$ teoritis $\sim 1{,}1\%\ (70/69)$, $\sim 4{,}4\%\ (220/219)$, $\sim 9{,}9\%\ (503/502)$ `[General Concept / Page Unverified]`. |

---

## 2. Diagnostik Kebocoran: *Air/Water Check* (Tonggak 3.2)

### A. Profil Massa Pemantauan
Saat mengecek kebocoran atau setiap kali memasang **tabung gas Helium baru**, jalankan akuisisi mulai dari **$m/z\ 10$** (jangan mulai di $m/z\ 40$ atau $50$ karena akan membutakan mata terhadap sinyal kebocoran! *Sparkman dkk., 2011, hlm. 505, 513*):
* **$m/z\ 18$ ($\text{H}_2\text{O}$):** Uap air sisa pembukaan vakum, kolom baru, *moisture trap* jenuh, atau *outgassing* ferrule Vespel baru (*hlm. 513*).
* **$m/z\ 28$ ($\text{N}_2$) & $m/z\ 32$ ($\text{O}_2$):** Penanda kebocoran udara atmosferik.
* **$m/z\ 44$ ($\text{CO}_2$):** Udara atmosferik atau *outgassing* ferrule/pendingin PTV (*hlm. 513*).
* **$m/z\ 40$ ($\text{Ar}$):** Kontaminan Argon di tabung gas Helium (tidak bisa disaring oleh trap standar, *hlm. 505*).

### B. Matriks Keputusan Analis: Bocor Udara Nyata vs Sisa Uap Air

| Pola Puncak Terukur                                                                                                                                                                                | Diagnosis Fisika                                                                       | Sumber Paling Umum & Langkah Perbaikan                                                                                                                                                                                                                                                                                                                               |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **$m/z\ 28\ (\text{N}_2)$ dan $m/z\ 32\ (\text{O}_2)$ tinggi dengan rasio $\approx 4:1$** *(serta kelimpahan tinggi, e.g. $> 5\text{--}10\%$ thd $m/z\ 69$ `[General Concept / Page Unverified]`)* | **Kebocoran udara atmosferik nyata.** Oksigen aktif masuk ke kolom panas & sumber ion! | Septum inlet robek/aus, nut ferrule *transfer line* MSD kendor, atau *O-ring* pintu *vacuum chamber* kotor/aus. **Wajib perbaiki sebelum panaskan kolom**; ganti seal yang aus alih-alih memaksa mengencangkan mur hingga patah (*hlm. 505*). *(Cek saluran gas luar dengan Snoop hanya di sisi tekanan positif sebelum GC—jangan pernah di bagian panas/vakum MS)*. |
| **$m/z\ 18\ (\text{H}_2\text{O})$ tinggi sendirian** tanpa $m/z\ 28/32$ tinggi                                                                                                                     | **Kelembaban tersisa (bukan bocor udara langsung).**                                   | Desorpsi air dari dinding logam setelah *venting* (*hlm. 110*), kolom baru belum di-*bake out*, ferrule Vespel baru masih *outgassing*, atau *moisture trap* jenuh. Biarkan *pump-down* + *bake out* dengan alir He tetap berjalan.                                                                                                                                  |
| **$m/z\ 40\ (\text{Ar})$ tinggi** saat ganti tabung gas                                                                                                                                            | **Tabung Helium tercemar Argon.**                                                      | Trap biasa tidak bisa menyaring Argon; tukar tabung Helium (*hlm. 505*).                                                                                                                                                                                                                                                                                             |

---

## 3. Membaca Laporan *Autotune* PFTBA pada Agilent 5977C (Tonggak 3.3)

### A. Mengapa PFTBA ($\text{C}_{12}\text{F}_{27}\text{N}$)?
Perfluorotributilamina mudah menguap meski bermassa molekul besar ($671\text{ Da}$), menghasilkan fragmen terdistribusi merata dari massa rendah hingga tinggi ($m/z\ 31\text{--}614$), serta hampir tidak memiliki *mass defect* positif berkat banyaknya atom Fluor (*Smith, 2004, hlm. 34, 36, 52*).

### B. Checklist Parameter Kunci Autotune & Artinya untuk Analis / Manager

| Parameter di Laporan Tune                | Nilai Acuan & Target                                                                                                                                                                                                                   | Makna Diagnostik Jika Menyimpang                                                                                                                                                    |
| :--------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Tiga Ion Kalibran Utama**           | **$m/z\ 69$** ($\text{CF}_3^+$, *base peak* $100\%$), **$m/z\ 219$** ($\text{C}_4\text{F}_9^+$, $\sim 35\text{--}99\%$), **$m/z\ 502$** ($\text{C}_9\text{F}_{20}\text{N}^+$, $> 1\text{--}3\%$ `[General Concept / Page Unverified]`) | Penurunan tajam kelimpahan relatif massa tinggi ($m/z\ 502$) menandakan **sumber ion kotor** atau diskriminasi lensa.                                                               |
| **2. Akurasi Massa (*Mass Assignment*)** | $69{,}0 \pm 0{,}1$; $219{,}0 \pm 0{,}1$; $502{,}0 \pm 0{,}1$ `[General Concept / Page Unverified]`                                                                                                                                     | Jika bergeser, kuadrupol perlu kalibrasi ulang (*Sparkman dkk., 2011, hlm. 510*); kuadrupol kuarsa umumnya stabil berminggu–berbulan (*Smith, 2004, hlm. 36*).                      |
| **3. Lebar Puncak (FWHM)**               | **$0{,}5\text{--}0{,}7\text{ Da}$**, profil simetris tidak bergerigi `[General Concept / Page Unverified]`                                                                                                                             | Terlalu lebar ($> 0{,}8$) merusak pemisahan *unit resolution*; terlalu sempit ($< 0{,}4$) mengorbankan sensitivitas.                                                                |
| **4. Rasio Isotop ($M+1 / M$)**          | $70/69 \approx 1{,}1\%$; $220/219 \approx 4{,}3\%$; $503/502 \approx 10\%$ `[General Concept / Page Unverified]`                                                                                                                       | Mengecek kebenaran resolusi dan memastikan puncak $m/z\ 69$ tidak mengalami saturasi detektor.                                                                                      |
| **5. *Repeller Voltage***                | Kenaikan tajam menuju batas tinggi (misal $> 30\text{--}35\text{ V}$ `[General Concept / Page Unverified]`)                                                                                                                            | Lapisan polimer/kerak di *ion source* melemahkan medan listrik sehingga software terpaksa menaikkan *repeller* $\implies$ **jadwal cuci *ion source*** (*Smith, 2004, hlm. 8, 34*). |
| **6. *EM Volts* (Tegangan Detektor)**    | Tren naik bertahap seiring usia pakai (waspada jika $> 2.000\text{--}2.500\text{ V}$ `[General Concept / Page Unverified]`)                                                                                                            | Penuaan permukaan kaca timbal *electron multiplier*; jika sudah dekat batas atas dan *noise* naik, **siapkan pemesanan EM baru** (*Sparkman dkk., 2011, hlm. 130, 509*).            |
|                                          |                                                                                                                                                                                                                                        |                                                                                                                                                                                     |

### C. Perbedaan Profil Tune Agilent: `Atune.u` vs `Stune.u` `[General Concept / Page Unverified]`
* **Standard Autotune (`Atune.u`):** Dioptimalkan untuk keseimbangan **sensitivitas maksimal** di seluruh rentang massa—ideal untuk skrining umum dan metode internal lab.
* **Standard Spectra Tune (`Stune.u` / BFB-DFTPP Tune):** Menyesuaikan rasio intensitas $m/z$ agar lebih proporsional dan persis menyerupai profil spektrum referensi regulasi (seperti metode lingkungan US EPA dan pencocokan ketat pustaka klasik), dengan sedikit kompromi pada sensitivitas puncak absolut.

---

## 4. Falsification Lab & Poin Presentasi Analis / Manager Lab

| Kasus / Pertanyaan di Ruang Presentasi | Akar Masalah & Diagnosis | Keputusan Operasional Lab (8890 / 5977C) |
| :--- | :--- | :--- |
| **1. Analis:** *"Air/Water Check pagi ini menunjukkan $m/z\ 18$ agak tinggi, tapi $m/z\ 28$ dan $m/z\ 32$ rendah. Apakah harus langsung bongkar fitting MS?"* | Ini sisa uap air (*outgassing* dinding atau ferrule baru), bukan kebocoran udara luar. | Jangan langsung bongkar *fitting*; lanjutkan pemompaan/pemanasan ringan, kecuali $m/z\ 28$ & $32$ muncul tinggi dalam rasio $\sim 4:1$. |
| **2. Analis:** *"Di semua kromatogram sampel muncul puncak konstan di $m/z\ 69, 131, 219, 502$ pada spektrum latar belakang."* | Katup kalibran PFTBA masih terbuka atau mengalami kebocoran (*Sparkman dkk., 2011, hlm. 510–511*). | Cek status & kerapatan katup PFTBA sebelum menyalahkan pelarut atau kolom. |
| **3. Manager:** *"Kenapa kita wajib mencatat angka **Repeller** dan **EM Volts** di logbook setiap kali autotune, bukan cuma lihat tulisan 'Tune Passed'?"* | *Autotune* selalu berusaha "menambal" kotoran *source* dan penuaan EM dengan menaikkan voltase diam-diam (*Smith, 2004, hlm. 34; Sparkman dkk., 2011, hlm. 130, 504*). | Membaca tren voltase memberi **peringatan dini terencana**: lab tahu kapan harus jadwal cuci *source* dan kapan harus memesan EM baru (karena EM tidak boleh distok lama di gudang). |

---

## 5. Referensi Terverifikasi
1. **Smith, R. M.** (2004). *Understanding Mass Spectra: A Basic Approach* (2nd ed.), hlm. 8, 33–36 & 52 [PDF hlm. 22, 47–50, 66] (PFTBA untuk tuning/kalibrasi, tren voltase kompensasi deposit *ion source*, kestabilan kalibrasi QMF).
2. **Sparkman, O. D., Penton, Z. E., & Kitson, F. G.** (2011). *Gas Chromatography and Mass Spectrometry: A Practical Guide*, hlm. 110, 130, 504–513 [PDF hlm. 112, 132, 484–493] (logbook referensi PFTBA, cek kebocoran & Argon $m/z\ 40$ dari $m/z\ 10$ tiap ganti tabung He, kebocoran katup PFTBA, tren tegangan EM, serta Tabel N.1 ion kontaminan).
3. **BRIN LKLKM.** *IK-BRIN-LKLKM-KM-017 Perawatan GC Agilent 7890B tandem MSD 5977 A* (cek tune, *mass calibration*, dan pencatatan logbook).
