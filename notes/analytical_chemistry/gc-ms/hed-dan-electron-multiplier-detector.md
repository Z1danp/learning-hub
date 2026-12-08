---
title: Detektor Off-Axis HED, Electron Multiplier & Rekonstruksi Kromatogram (TIC, EIC, SIM)
domain: analytical_chemistry
technique: gc-ms
tags:
  - analytical-chemistry
  - gc-ms
  - first-principles
  - electron-multiplier
  - hed
  - chromatogram
  - agilent-5977c
date: 2026-11-18
status: reviewed
related:
  - "[[gc-ms-learning-roadmap]]"
  - "[[single-quadrupole-mathieu-mechanics]]"
  - "[[electron-multiplier-detector]]"
---

# Detektor *Off-Axis* HED, *Electron Multiplier* & Rekonstruksi Kromatogram

> **One-Sentence Core Phenomenon:**  
> Ion positif yang lolos dari kuadrupol dengan energi kinetik rendah ($\le 15\text{ eV}$) ditarik keluar sumbu lurus menuju *High-Energy Dynode* (HED) bertegangan negatif tinggi sehingga partikel netral dan foton lurus terbuang sebagai *noise*, lalu kaskade elektron sekunder dilipatgandakan $\sim 10^5\text{--}10^6\times$ di dalam *Electron Multiplier* sebelum direkonstruksi menjadi kromatogram TIC, EIC, atau SIM.

---

## 1. Submarine Deconstruction (3 Abstraction Layers)

| Layer | Zona & Komponen | Fenomena Fisika / Operasional | Parameter Kritis & Nilai Rujukan |
| :--- | :--- | :--- | :--- |
| **Layer 0**<br>*(SOP Lab & Keputusan Manager)* | Akuisisi TIC/EIC/SIM, Batas Awal Scan ($m/z \ge 35$), Umur & Pembelian EM | Memilih **TIC** (*screening*), **EIC** (ekstraksi $m/z$ spesifik pasca-run dari Full Scan), atau **SIM** (kuantisasi sensitif); menyetel *low mass cut-off* $\ge m/z\ 35$ (atau minimal $> m/z\ 10$) agar ion $\text{He}^+$ tidak membakar umur EM; **tidak menimbun stok EM cadangan di gudang**. | Umur EM tipikal **$1\text{--}3\text{ tahun}$**; **jangan stok EM di gudang** karena rusak selama penyimpanan (*Sparkman dkk., 2011, hlm. 509*); hindari pindai $m/z < 5$ ($\text{He}^+ = 4$) (*hlm. 140*). |
| **Layer -1**<br>*(Mekanika Detektor 5977C)* | *Off-Axis* HED ($\sim -10\text{ kV}$ `[General Concept / Page Unverified]`) + Horn *Continuous-Dynode EM* ($-1\text{ s.d. }-3\text{ kV}$) | Kation positif dibelokkan dari sumbu kuadrupol ke HED sedangkan partikel netral/foton lolos lurus. Tumbukan di HED melepas elektron yang masuk ke corong kaca bertimbal (*lead-doped glass*) untuk kaskade multiplikasi. | Gain EM tipikal $\sim 10^5\text{--}10^6$; *log-amp* / sirkuit penguat arus; hanya **elektron** (bukan ion berat) yang menghantam permukaan multiplier sehingga umur multiplier awet *(Agilent TQ Concepts Guide, hlm. 27; Smith, 2004, hlm. 32)*. |
| **Layer -2**<br>*(Fisika Emisi Sekunder & Diskriminasi Massa)* | Energi Kinetik Kation ($E_k = \frac{1}{2}mv^2$), Emisi Elektron Sekunder, *High-Mass Discrimination* | Arus ion dari kuadrupol sangat lemah (pada $100\text{ pg}$ analit di Full Scan, hanya $\sim 10^4\text{--}10^5$ ion $\times 1{,}6\times 10^{-19}\text{ C}$). Tanpa percepatan ulang HED, ion bermassa tinggi bergerak lambat dan memberi sinyal lebih lemah (*high-mass discrimination*). | Energi aksial keluar QMF $\le 15\text{ eV}$ *(Sparkman dkk., 2011, hlm. 129)*; permukaan kaca mengandung $10\text{--}20\%$ timbal oksida *(Smith, 2004, hlm. 32)*. |

---

## 2. Mengapa Detektor 5977C Memakai *Off-Axis* HED + *Electron Multiplier*?

```
                          [ Partikel Netral & Foton ] ──► Lolos lurus (dibuang vakum, bukan sinyal!)
                                       ▲
Dari Quadrupole ───────────────────────┼───► [ Off-Axis HED (-10 kV) ]
(Ion +, E_k ≤ 15 eV)                   │          │ (Tumbukan ion+ melepaskan elektron e⁻)
                                       │          ▼
                                       └──► [ Horn Electron Multiplier (-1 s.d. -3 kV) ] ──► Data System
                                             (Kaskade e⁻ ~10⁵ - 10⁶ kali lipat)
```
*(Adaptasi prinsip Agilent TQ Concepts Guide, hlm. 17, 27 & Smith, 2004, Gbr. 1.18, hlm. 32)*

1. **Mengatasi Arus Lemah (*Signal Amplification*):**  
   Gabungan efisiensi EI yang rendah ($< 10^{-3}$) dan pembuangan ion selama pemindaian kuadrupol membuat hanya $\sim 10^4\text{--}10^5$ ion dari sampel $100\text{ pg}$ yang sampai ke pintu keluar QMF (*Smith, 2004, hlm. 30, 32*). Karena tiap ion hanya membawa muatan $1{,}6 \times 10^{-19}\text{ C}$, sinyal ini butuh pelipatgandaan $10^5\text{--}10^6\times$ di permukaan kaca berlapis timbal oksida ($10\text{--}20\%\ \text{PbO}$) *electron multiplier* (*Smith, 2004, hlm. 32; Sparkman dkk., 2011, hlm. 130–131*).
2. **Mengapa Butuh *High-Energy Dynode* (HED)?**  
   * **Mengatasi *High-Mass Discrimination*:** Ion keluar dari kuadrupol dengan energi kinetik sangat rendah ($\le 15\text{ eV}$). Akibatnya pada kecepatan gerak lambat, ion berat menghasilkan lebih sedikit elektron awal daripada ion ringan (*Sparkman dkk., 2011, hlm. 129*). HED bertegangan negatif tinggi (pada arsitektur Agilent MSD sekitar $-10\text{ kV}$ `[General Concept / Page Unverified]`, dirujuk dari [[gc-ms-learning-roadmap]]; prinsip *post-acceleration dynode* dijelaskan pada *Sparkman dkk., 2011, hlm. 129*) mempercepat semua kation dengan energi tinggi yang seragam sebelum menumbuk permukaan konversi.
   * **Menolak *Noise* Netral & Foton (*Off-Axis*):** Karena HED diletakkan menyamping (*off-axis*), partikel netral yang tidak terionisasi dan foton dari filamen meluncur lurus dan gagal masuk ke detektor, menekan *background noise* secara drastis (*Agilent TQ Concepts Guide, hlm. 27*).
   * **Memperpanjang Umur Multiplier:** Pada desain HED + EM, hanya berkas elektron yang masuk memantul di dalam corong *multiplier* (bukan ion analit berat yang merusak lapisan aktif), menjaga kestabilan gain dan umur pakai (*Agilent TQ Concepts Guide, hlm. 27*).

---

## 3. Manajemen Umur *Electron Multiplier* (Poin Analis & Manager Lab)

1. **Kurva Penuaan & Kapan Harus Ganti EM:**  
   Selama masa pakainya ($1\text{--}3\text{ tahun}$ tergantung beban sampel), permukaan aktif EM perlahan terdegradasi. Untuk mempertahankan gain target $\sim 10^5$, perangkat lunak Autotune otomatis menaikkan **tegangan EM (*EM Volts*)**. Menjelang akhir umur pakai, kenaikan tegangan untuk menjaga gain menjadi semakin tajam hingga *noise* ikut teramplifikasi dan menutupi puncak kecil (*Sparkman dkk., 2011, hlm. 130, 509*).
2. **Larangan Scan di Bawah $m/z\ 5$ (dan Praktik Aman $\ge m/z\ 35$):**  
   Gas pembawa Helium membentuk ion $\text{He}^+$ di $m/z\ 4$ dalam jumlah sangat besar; memindai hingga di bawah $m/z\ 5$ akan membanjiri EM dengan arus $\text{He}^+$ dan memperpendek umur detektor (*Sparkman dkk., 2011, hlm. 140*). Dalam praktik rutin, analis sering memulai pindai di **$m/z\ 35\text{--}40$** (atau $m/z\ 50$) agar puncak udara/air ($m/z\ 18, 28, 32$) tidak ikut membebani detektor—dengan catatan bahwa memulai di $\ge 35$ menyembunyikan fragmen khas amina alifatik ($m/z\ 30$) dan alkohol ($m/z\ 31$) (*Smith, 2004, hlm. 32; Sparkman dkk., 2011, hlm. 139*).
3. **Solvent Delay Melindungi EM Sekaligus Filamen:**  
   Smith (2004, hlm. 32, 46) menekankan bahwa mematikan tegangan *electron multiplier* bersama filamen selama puncak pelarut elusi mencegah paparan arus ion berlebih yang merusak lapisan emisi EM.
4. **Kebijakan Pengadaan Manager Lab (Jangan Stok EM!):**  
   *Practical Guide* (Sparkman dkk., 2011, hlm. 509) secara eksplisit mengingatkan: **EM hanya boleh dibeli saat dibutuhkan (*as-needed basis*)**, karena permukaannya cenderung rusak/terdegradasi meski hanya disimpan di rak gudang.

---

## 4. Membedakan Output Data: TIC vs EIC vs SIM

| Format Tampilan | Sumber Data Akuisisi | Cara Kerja & Makna Operasional | Kapan Dipakai di Lab |
| :--- | :--- | :--- | :--- |
| **TIC** (*Total Ion Chromatogram* / RTICC) | **Full Scan** | Penjumlahan seluruh arus ion di seluruh rentang $m/z$ tiap siklus pindai terhadap waktu retensi (*Smith, 2004, hlm. 46*). | Melihat profil keseluruhan sampel, mengecek pelarut/kontaminan/bleed, dan mengklik puncak untuk identifikasi pustaka NIST. |
| **EIC** (*Extracted Ion Chromatogram* / *Mass Chromatogram*) | **Full Scan** (diektraksi pasca-run) | Memplot intensitas satu $m/z$ spesifik yang ditarik dari data Full Scan tersimpan (*Smith, 2004, hlm. 46–47; Sparkman dkk., 2011, hlm. 142*). | Mengurai dua puncak yang ko-elusi di TIC jika punya fragmen $m/z$ berbeda; sensitivitasnya tetap terbatas oleh *duty cycle* Full Scan. |
| **SIM Chromatogram** (*Selected Ion Monitoring*) | **Akuisisi SIM** | Kuadrupol sejak awal hanya melompat ke $1\text{--}4$ nilai $m/z$ target dengan *dwell time* panjang (*Sparkman dkk., 2011, hlm. 142; Smith, 2004, hlm. 22*). | Kuantisasi rutin target konsentrasi sangat rendah (**pikogram**); tidak bisa dipakai untuk mencari senyawa *unknown* di luar daftar ion. |

---

## 5. Falsification Lab & Poin Presentasi Analis / Manager Lab

| Kasus / Pertanyaan di Ruang Presentasi | Mekanisme Penyebab (Layer -1 / -2) | Keputusan & Jawaban Lab (5977C MSD) |
| :--- | :--- | :--- |
| **1. Manager:** *"Kenapa tidak beli 3 cadangan Electron Multiplier sekaligus buat stok tahunan biar hemat ongkos kirim & siap sedia?"* | Permukaan aktif emisi *lead-doped glass* pada EM mengalami degradasi meski disimpan di kotak penyimpanan (*Sparkman dkk., 2011, hlm. 509*). | **Jangan stok EM di gudang.** Beli *as-needed* saat tren *EM Volts* di log Autotune sudah menanjak tajam mendekati batas maksimum. |
| **2. Analis:** *"Ada gangguan matriks di TIC. Bedanya aku klik **Extract Ion (EIC)** dari data Full Scan dibanding bikin metode **SIM** baru apa?"* | EIC hanyalah tampilan ulang pasca-run dari Full Scan (sensitivitas fisik tetap rendah karena alat memindai ratusan $m/z$); SIM mengubah cara kerja hardware kuadrupol sehingga hampir $100\%$ waktu difokuskan ke ion target. | Pakai **EIC** untuk menyaring tampilan puncak dari data scan yang sudah ada; buat metode **SIM** jika tujuannya menurunkan batas deteksi (LOD/LOQ). |
| **3. Analis:** *"Boleh tidak rentang Full Scan diset dari $m/z\ 1$ supaya semua gas ringan kelihatan?"* | Ion $\text{He}^+$ ($m/z\ 4$) jumlahnya luar biasa besar dan membanjiri detektor. | **Dilarang pindai $< m/z\ 5$** (*Sparkman dkk., 2011, hlm. 140*). Set minimal di $m/z\ 10$, atau rutin di $m/z\ 35\text{--}40$ untuk menghindari beban ion udara/air. |

---

## 6. Referensi Terverifikasi
1. **Smith, R. M.** (2004). *Understanding Mass Spectra: A Basic Approach* (2nd ed.), hlm. 30–32 & 46–47 [PDF hlm. 44–46 & 60–61] (jumlah ion pasca-QMF, *continuous-dynode EM* kaca timbal $10\text{--}20\%$, perlindungan *solvent delay* pada EM, serta RTICC/TIC dan *mass chromatogram*).
2. **Sparkman, O. D., Penton, Z. E., & Kitson, F. G.** (2011). *Gas Chromatography and Mass Spectrometry: A Practical Guide*, hlm. 129–131, 139–142, 509 [PDF hlm. 131–133, 141–144, 489] (*high-mass discrimination* & *post-acceleration dynode*, umur & tren tegangan EM $1\text{--}3\text{ tahun}$, larangan menimbun stok EM, larangan pindai $< m/z\ 5$, dan pembedaan istilah *mass chromatogram* vs *SIM chromatogram*).
3. **Agilent Technologies.** *7000/7010 Series Triple Quadrupole GC/MS System Concepts Guide*, hlm. 16–17 & 27 (keunggulan *off-axis* HED + *electron multiplier* terhadap penolakan *noise* netral dan umur multiplier).
