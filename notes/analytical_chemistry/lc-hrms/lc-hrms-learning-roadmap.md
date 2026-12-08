---
title: LC-HRMS First-Principles Learning Roadmap (Vanquish UHPLC — Orbitrap Exploris 120 — Compound Discoverer)
domain: analytical_chemistry
technique: lc-hrms
instrument:
  - Thermo Scientific Vanquish UHPLC
  - Thermo Scientific Orbitrap Exploris 120
  - Thermo Scientific Compound Discoverer
tags:
  - roadmap
  - lc-hrms
  - orbitrap
  - exploris-120
  - vanquish-uhplc
  - compound-discoverer
  - high-resolution-ms
  - first-principles
date: 2026-12-08
status: active
related:
  - "[[icp-ms-learning-roadmap]]"
  - "[[gc-ms-learning-roadmap]]"
---

# 🧬 Peta Pembelajaran First-Principles: LC-HRMS (Vanquish UHPLC — Orbitrap Exploris 120 — Compound Discoverer)

> **Kompas Belajar (Mental Model Bridge dari ICP-MS & GC-MS):**
> Berbeda dengan **ICP-MS** (*plasma torch* merobek molekul menjadi ion atomik untuk kuantifikasi unsur pada *unit-mass quadrupole*) maupun **GC-MS** (analit volatil terionisasi keras oleh *EI 70 eV* di fasa gas), **LC-HRMS** mempertahankan keutuhan molekul non-volatil/termolabil dari fasa cair melalui *soft ionization* (**H-ESI**), memisahkannya berdasarkan koefisien partisi & kinetika **UHPLC**, lalu membedakan senyawa **isobarik** dengan selisih massa ribuan-hingga-jutaan bagian (**<1–3 ppm**) menggunakan **High-Field Orbitrap** dan fragmentasi **HCD** terarah—sebelum menerjemahkan spektrum mentah menjadi kandidat senyawa berjenjang **Level 1–5 Schymanski** di **Compound Discoverer**.

> **Konteks Operasional Nyata di Lab (mengacu ke [`sop_layanan_8432.docx`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/sop_layanan_8432.docx) & [`IK-BRIN-LKIMIA-6.4-23`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/Rev-IK-BRIN-LKIMIA6.4-23_PengoperasianLCHRMSExploris120_.docx) Rev. 01, 13 Okt 2026):**
> - **Konfigurasi Aktual (dari *screenshot* IK):** Pompa biner Vanquish Flex **`VF-P10-A`**, autosampler **`VF-A10-A`** (`8.0 °C`), kompartemen kolom Vanquish Horizon **`VH-C10-A`** (`30.00 °C`, `StillAir`), modul **`UV`**, kolom **`ZORBAX Eclipse Plus C18 RRHD 2.1 mm × 100 mm × 1.8 µm`**, fasa gerak rutin **`Air + 0,1% Asam Format`** dan **`ACN + 0,1% Asam Format`** (pelarut `LC-MS grade` incl. `MeOH`), terhubung ke **Orbitrap Exploris 120**.
> - **Alur Data & Layanan ELSA:** Kendali instrumen memakai **Chromeleon 7** (membuat metode & *sequence*, lama analisa lancar `30 menit`/run) → ekspor **`*.raw`** → olah data di **Compound Discoverer** *(di IK sempat tertulis keliru `"Chromeleon Discoverer 7"`)* → laporan `.xls`/`.pdf` atau `.raw`. Sampel masuk berupa **Isolat Murni** (padatan min `2 mg`, *Ready To Inject* `100–500 ppm, 1 mL`) dan **Ekstrak Kasar** (kering min `50 mg`, cair min `1 mL`, kental min `10 mg`) untuk **Unknown Screening** atau **Suspected Screening** dalam mode **Single (+)**, **Single (-)**, atau **Dual Mode (+ & -)**.

---

## 🧭 Arsitektur Alur Analisis End-to-End

```mermaid
flowchart TD
    subgraph S0["Layer 0 & Preparasi (ELSA 8432 & IK 6.2-6.3)"]
        A["Form Layanan: Isolat Murni / Ekstrak Kasar (Unknown vs Suspected)"]
        B["Vortex 1m, Sonikasi 15-30m, Sentrifugasi 10m, Filtrasi & Pengenceran Kritis"]
        A --> B
    end

    subgraph S1["Chromeleon 7 -> Vanquish UHPLC (Pemisahan Fasa Cair)"]
        C["Pompa VF-P10-A, Sampler VF-A10-A (8 C), ColumnComp VH-C10-A (30 C) + Viper TQ"]
        D["ZORBAX C18 RRHD 2.1x100 mm 1.8 um (Air / ACN + 0.1% Formic Acid)"]
        B --> C --> D
    end

    subgraph S2["OptaMax NG H-ESI & Vakum Awal"]
        E["Probe H-ESI (+3400 V / -2300 V, Droplet Fission CRM / IEM)"]
        F["Sweep Cone & Heated ITT (320 C) + S-Lens (2 mbar Pirani)"]
        D --> E --> F
    end

    subgraph S3["Optik Ion, Isolasi AQT & Fragmentasi IRM"]
        G["EASY-IC (Fluoranthene 0.15 g, Off di contoh IK) & AABG Bent Flatapole"]
        H["AQT Hyperbolic Quad (~860 kHz, 4E-5 mbar HV) + ICD / AGC Gate"]
        I["C-Trap (N2 Bath Gas) dan IRM HCD/AIF (1.1E-2 mbar, UHP N2 99.999%)"]
        F --> G --> H --> I
    end

    subgraph S4["High-Field Orbitrap Analyzer (UHV di bawah 8E-10 mbar CCG)"]
        J["Z-Lens & Injeksi Pulsa ke Orbitrap (m/z = k / f^2)"]
        K["Split Outer Electrode Image Current + eFT (120k @ m/z 200 di contoh IK)"]
        I --> J --> K
    end

    subgraph S5["Export .raw -> Compound Discoverer & Anotasi Confidence"]
        L["Chromeleon Export .raw -> Align RT, Detect Compounds & Mark Background (Blanko)"]
        M["Template (FoodResearch/Env/etc.), Predict Compositions (Seven Golden Rules) & Mass Lists"]
        N["Search mzCloud / mzVault / ChemSpider + FISh Scoring & Result Filters (dMass +-5 ppm)"]
        O["Audit Schymanski Level 1-5 & .cdReportTemplate (.xls / .pdf)"]
        K --> L --> M --> N --> O
    end
```

---

## 🏛️ 6 Tonggak Utama Pembelajaran (Layer 0 / -1 / -2)

### Tonggak 1: Fisika Ionisasi Soft (H-ESI) & Mekanika Orbitrap
*Mengapa LC-HRMS mampu melihat massa eksak molekul utuh dan mengapa resolusi tidak gratis?*
- [ ] **[[01-h-esi-vs-apci-physics]] — Termodinamika & Elektrohidrodinamika Ionisasi Tekanan Atmosfer:**
  - Mengapa `ICP-MS` memutus semua ikatan kimia (~6000–10000 K) dan `EI-GC-MS` (`70 eV`) memecah radikal kation, sedangkan `H-ESI` memindahkan ion prabentuk atau terprotonasi (`[M+H]+`, `[M-H]-`, aduk `[M+Na]+`, `[M+NH4]+`, `[M+HCOO]-`) pada suhu gas & probe terkelola (`heated ITT` hingga `400 °C`, tipikal `320 °C` untuk H-ESI dan `275 °C` untuk APCI).
  - *Ion Suppression* & kompetisi muatan permukaan droplet di ekstrak kasar vs isolat murni.
  - > 🎯 **Submarine Layer -2 Focus:** *Rayleigh limit*, *Coulomb fission*, serta mekanisme pelepasan ion fasa gas: *Ion Evaporation Model* (IEM, molekul kecil/ion tersolvasi) vs *Charge Residue Model* (CRM, makromolekul) `[General Concept / Page Unverified]`.
- [ ] **[[02-orbitrap-physics-and-eft]] — Fisika Perangkap Elektrostatik Kuadro-Logaritmik & `eFT`:**
  - Prinsip Orbitrap 3-elektroda (*central spindle-like electrode* + *split barrel outer electrode*): ion disuntikkan secara tangensial sebagai paket sempit dari `C-Trap` (*excitation by injection*—tanpa perlu pulsa RF eksitasi seperti FT-ICR) dan terperangkap melalui *electrodynamic squeezing*.
  - *Radial & rotational dephasing* dalam `50–100` osilasi pertama sehingga hanya osilasi harmonik aksial murni sepanjang sumbu-z yang menghasilkan sinyal *image current* koheren pada elektrode luar terbelah.
  - Hukum penskalaan fundamental (*Zubarev & Makarov, 2013*): periode aksial $T \propto \sqrt{m/z}$, resolusi $R \propto T_{\text{det}}/T \propto 1/\sqrt{m/z}$, dan *dynamic range* $DR \propto \sqrt{T_{\text{det}}}$—bandingkan kurva penurunan resolusi vs `m/z` pada Orbitrap ($1/\sqrt{m/z}$), FT-ICR ($1/(m/z)$), dan TOF ($R \approx \text{konstan}$).
  - Mengapa **eFT** (*enhanced Fourier Transform*, mengaitkan fase osilasi awal dengan `m/z`) menggandakan resolusi pada durasi transien yang sama (atau memotong waktu akuisisi 2x), dan bagaimana kapasitas muatan (`~0.5–1 × 10^6` muatan) serta sensitivitas *image current* (`2–4` muatan elementer dalam `1 s`) mengendalikan *chemical background suppression* vs *space-charge*.
  - > 🎯 **Submarine Layer -2 Focus:** Persamaan gerak harmonik aksial $\omega = \sqrt{(z/m)k}$ atau $m/z = k/f^2$ (independen terhadap energi kinetik awal ion!) serta batas fisik *space-charge* (coalescence & pergeseran frekuensi ketika paket ion terlalu padat).

### Tonggak 2: Preparasi Sampel Bahan Alam/Pangan & Arsitektur UHPLC Vanquish
*Pemisahan isomer sebelum mencapai sumber ion—karena HRMS tidak dapat membedakan isomer struktural bermassa eksak identik hanya dari MS1.*
- [ ] **[[03-sample-prep-ekstrak-vs-isolat]] — Strategi Preparasi & Dilema Konsentrasi (`sop_layanan_8432.docx` & `IK 6.2–6.3`):**
  - Protokol aktual **IK 6.3** & kriteria penolakan (*sample lazim ditolak* bila volume/massa kurang, tidak larut dalam pelarut organik, atau masih keruh pasca-filtrasi):
    - *Isolat Murni Padat:* + pelarut sesuai → `vortex 1 min` → sonikasi bila perlu → **filtrasi**.
    - *Ekstrak Kering (`50–100 mg`) / Kental (`10–50 mg`):* + `1000 µL` pelarut organik (**larutan induk `10.000–100.000 ppm` total padatan!**) → `vortex 1 min` → sonikasi `15–30 min` → sentrifugasi `10 min` → **filtrasi**; *Ekstrak Cair (`100–1000 µL`):* + `900–1000 µL` pelarut → `vortex 1 min` → filtrasi.
  - **Dilema *Unknown Concentration* & Evaluasi Kritis `100–500 ppm`:** Pada *Ready to Inject*, IK `6.2.2` menolak sampel di luar `100–500 ppm`, sementara `6.3.1.2` memerintahkan pengenceran jika pekat—ditambah fakta lapangan bahwa klien sering tidak tahu konsentrasi sebenarnya. Pahami cara membaca gejala *overload* (`200–1000 ng` pada injeksi `2.00 µL` untuk isolat `100–500 ppm` vs sensitivitas alat `200 fg`) agar pengenceran kerja tidak menjatuhkan metabolit minor ke bawah ambang pemicu `ddMS²`.
  - Rekonsiliasi aturan penyaringan: IK mewajibkan **penyaringan larutan sampel** yang keruh, sedangkan `Exploris OM` (hal. 5-31) melarang penyaringan *pelarut fasa gerak grade LC/MS* (risiko *plasticizer* seperti *dibutyl/tributyl phosphate*), dan `Vanquish Manual` mensyaratkan filtrasi `0.2 µm` untuk fasa gerak akuatik/buffer + ganti berkala cegah alga.
- [ ] **[[04-vanquish-uhplc-mechanics]] — Mekanika Vanquish UHPLC Aktual Lab & Kompatibilitas Kimia:**
  - Menguasai modul spesifik terpasang di lab (dari *screenshot* Chromeleon di IK) di atas peta seri `Core/Flex/Horizon/Amplify` (`Vanquish Manual`): pompa biner **`VF-P10-A`** (*Vanquish Flex*), autosampler **`VF-A10-A`** (kontrol suhu **`8.0 °C`**), kompartemen kolom **`VH-C10-A`** (**`30.00 °C`**, mode `StillAir`), modul **`UV`**, serta pemasangan *zero-dead-volume* `Viper` & `Viper TQ`.
  - Kolom & sistem elusi rutin IK: **`ZORBAX Eclipse Plus C18 RRHD 2.1 mm × 100 mm × 1.8 µm`** dengan fasa gerak **`Air + 0,1% Asam Format`** (`%A`) dan **`ACN + 0,1% Asam Format`** (`%B`).
  - Kompatibilitas material komponen basah (*wetted parts*, `Vanquish Manual`):
    - **PEEK:** mengembang (*swells*) dalam `CHCl3`, `DMSO`, `THF`, asam pekat, serta campuran `hexane-EtOAc-MeOH`.
    - **Titanium (Ti):** tambahkan `3% H2O` ke `MeOH` anhidrat + asam untuk mencegah kegagalan stres pada `Ti`; larangan asam fosfat / asam anorganik di `Horizon`/`Flex` akibat *Ti leaching* (sekalian fatal untuk ESI karena tidak volatil!).
    - **Piston Seal UHMW-PE:** rusak oleh `THF`, keton, dan `NH4OH`.
    - **Batas pH RP & Reservoir:** `Core` `pH 1–13`, `Horizon`/`Flex` `pH 1.5–12`; larangan `MeOH` di wadah aluminium (`Al`).
  - > 🎯 **Submarine Layer -2 Focus:** Persamaan **Van Deemter** untuk partikel *sub-2 µm* (`1.8 µm`, suku *eddy diffusion* $A$, *longitudinal diffusion* $B/u$, *mass transfer resistance* $C \cdot u$), mengapa *extra-column dispersion* menghancurkan resolusi bila `Viper` bocor/longgar, serta perbandingan termodinamika **RP-LC** (`ZORBAX C18`) vs **HILIC** untuk metabolit polar `[General Concept / Page Unverified]`.

### Tonggak 3: Arsitektur Hardware Orbitrap Exploris 120 & Desain Metode Akuisisi
*Mengetahui peran tiap blok optik dari atmosfer `1 bar` hingga UHV `<8E-10 mbar` dan trade-off kecepatan vs resolusi.*
- [ ] **[[05-exploris-120-ion-path]] — Peta Lengkap Jalur Ion `Orbitrap Exploris 120` (`OM` Table 3-1 & Ch. 2):**
  - Menyusun peta tekanan & fungsi tiap segmen: `OptaMax NG` (`8 kV` interlock) & *sweep cone* → `ITT` → `S-Lens` (`~2 mbar` Pirani; pompa primer `SV 65 BI` `60 m³/h` atau dry `ECODRY 65 plus`) → `EASY-IC` (uap internal `fluoranthene` `0.15 g` via *glow discharge* untuk koreksi `<1 ppm`) → `AABG` (*injection filter* + *bent flatapole* penolak droplet/netral) → `AQT` (*segmented hyperbolic quadrupole*, `~860 kHz`, `0–6000 V p-p`, `0 to ±500 V` DC, `4E-5 mbar` HV) → `ICD` + *split lens* (gerbang `AGC`) → `C-Trap` ↔ `IRM` (`1.1E-2 mbar` UHP `N2 99.999%`) → `Z-Lens` → `High-Field Orbitrap` (`<8E-10 mbar` CCG).
  - Memahami batas fisik `AQT` (Table 3-1): lebar isolasi prekursor min `0.4–2.0 m/z`, maks `SIM: 50 / MS/MS: 5`, tidak ada isolasi di atas `>2000 m/z`.
- [ ] **[[06-scan-modes-and-duty-cycle]] — Merancang Metode Akuisisi di Chromeleon 7 & Mengelola *Duty Cycle*:**
  - *Resolving Power* vs *Scan Speed* pada `m/z 200` (Table 3-1): `15k @ 22 Hz`, `30k @ 12 Hz`, `60k @ 7 Hz`, `120k @ 3 Hz`, *dynamic range* `>5000`, dan sensitivitas referensi (`200 fg` reserpine MS/MS `S/N 100:1`, tSIM `S/N 250:1`).
  - Membedah parameter metode aktual dari **IK 6.5 & *screenshot* Method Editor**:
    - `Application Mode`: `Small Molecule` (waspada *screenshot* contoh di IK memakai tampilan `Exploris 240` mode `Peptide`).
    - `Ion Source` H-ESI: `+3400 V / -2300 V`, `Ion Transfer Tube Temp 320 °C`; wajib memasukkan laju alir LC aktual sebelum klik `Get Defaults` agar `Vaporizer Temp`, `Sheath Gas`, dan `Aux Gas` tidak tertinggal di setelan `flow = 0` (`Vaporizer = 0 °C` di *screenshot* IK!).
    - `Full Scan` aktual: **Resolusi `120.000`** (`3 Hz`), `m/z 100–1000`, `RF Lens 70%`, `Default Charge State 1`, `Mild Trapping Off`, dan **`Internal Mass Calibration (EASY-IC)` = `Off`** — pahami implikasi menurunnya jumlah titik data per puncak UHPLC `1.8 µm` serta batas akurasi massa eksternal (`<3 ppm` vs `<1 ppm` jika `EASY-IC` aktif).
    - Menutup celah parameter **`ddMS²`** yang belum dirinci di teks IK 6.5.21: menentukan *Isolation Window* (`AQT`), *HCD Collision Energy (NCE)*, *TopN*, *Intensity Threshold*, dan *Dynamic Exclusion* (serta integrasi **AcquireX** bila tersedia) untuk **Unknown Screening** vs **Suspected Screening** (termasuk *Inclusion List*).
    - **tSIM / PRM** & **AIF / DIA**, serta **Polarity Switching (`Dual Mode + & -`)**: siklus penuh pos+neg pada `60k` memakan `>1.4 s` — hitung jumlah titik puncak tersisa!
  - > 🎯 **Submarine Layer -2 Focus:** Mekanika `AGC` (*Automatic Gain Control*: pra-ukur atau kendali injeksi untuk menjaga jumlah muatan di Orbitrap tetap konstan agar akurasi `<1–3 ppm` tidak runtuh oleh *space-charge*) dan fisika *Higher-energy Collisional Dissociation* (`HCD` di `IRM`: konversi energi kinetik menjadi energi internal vibrasional saat tumbukan dengan `N2` tanpa *low-mass cutoff* khas perangkap ion 3D `[General Concept / Page Unverified]`).

### Tonggak 4: Kalibrasi, Pemeliharaan Rutin, Vakum & Diagnostik Instrumen
*Disiplin operasional agar instrumen bernilai miliaran rupiah tidak turun performanya oleh garam ekstrak kasar atau kontaminasi vakum.*
- [ ] **[[07-calibration-and-utilities]] — Utilitas Gas, Lingkungan Lab & Kalibrasi (`IK 6.2.1 & 6.8`):**
  - Spesifikasi gas wajib (`Exploris OM`): gas sumber H-ESI `N2` min `99%` (`2.3 ln/min` atau `3300 ln/day` saat *Standby*) vs gas `HCD`/`C-Trap`/`EASY-IC` wajib **UHP N₂ `99.999%`** pada `0.6 ± 0.05 MPa` (mengapa kemurnian rendah di `IRM` merusak spektrum?).
  - Kondisi lingkungan lab: standar IK **`18–23 °C`**, RH **`20–80%`** (dicatat di logbook `F-BRIN-LKIMIA-6.3-01`) vs batas OEM `Exploris OM` `18–27 °C` (`±0.5 °C / 10 min`) dengan syarat **kalibrasi ulang bila suhu berubah `>2 °C`** (pergeseran termal mengubah geometri/konstanta $k$ `[General Concept / Page Unverified]`).
  - Prosedur kalibrasi aktual **IK 6.8** (`Positive` & `Negative`): mengganti ke *tubing* khusus kalibrasi, mengisi *unimetric syringe pump* dengan **`500 µL` `Pierce FlexMix Calibration Solution` (`A39239`)**, menyetel `Mode: Calibration`, `Type: Mass and system`, lalu menunggu kestabilan **`NL` pangkat `8`** (`10^8`) dan **`TIC` di bawah `10%`** sebelum `Start`.
- [ ] **[[08-preventive-maintenance-uhplc-ms]] — Startup/Shutdown IK vs Standby OEM & Kebersihan:**
  - Mengaudit prosedur **`Menyalakan & Mematikan Alat` (IK 6.4.1–6.4.2)** terhadap manual OEM:
    - IK menuliskan urutan *cold start* (`listrik → nitrogen generator 30 mnt → tuas bawah/vakum MS 10 mnt → tombol pertama MS → Service Diagnostics Vacuum/Bakeout 12 jam`) dan *shutdown* (`Chromeleon disable modul → tombol pertama MS 10 mnt → pump/injector LC → tuas bawah MS → N2 generator → PC`).
    - Bandingkan dengan protokol harian `Exploris OM`: operasi harian normal umumnya menjaga vakum tetap hidup lewat **`Standby`** (*daily end-of-day flush* `15 min` `50:50 MeOH/H2O`, `spray = 0 V`, `sheath = 30`, `aux = 5`, `sweep = 0` + `5 min` gas; plus `30 min` *gas ballast purge* harian jika *rotary vane forepump*); *bake-out* (`10 jam` pemanasan + `3 jam` pendinginan di OM) normalnya hanya pasca-*venting*. **Konfirmasikan ke penyelia lab** kapan IK `6.4.1–6.4.2` wajib dijalankan vs mode `Standby` harian.
  - Pelepasan & pembersihan *sweep cone* dan *ITT* melalui mekanisme *vent prevent ball* tanpa memutus UHV.
  - Protokol *standby* & penyimpanan **Vanquish UHPLC** (`Vanquish Manual`): standby singkat `0.05 mL/min` pada `<=40 °C`; penyimpanan jangka panjang *flush* dengan **IPA** (hindari meninggalkan `100% ACN` atau `100% MeOH`), dan gunakan `Vanquish Manual` Ch. 9 untuk triase kebocoran tekanan / gelembung pompa / sumbatan `Viper`.

### Tonggak 5: Compound Discoverer, Interpretasi Spektrum ESI-MS/MS & Anotasi
*Mengubah file `.raw` menjadi daftar kandidat senyawa yang dapat dipertanggungjawabkan secara ilmiah (`.xls`/`.pdf`).*
- [ ] **[[09-compound-discoverer-workflows]] — Jembatan `Chromeleon 7 → Compound Discoverer` & *Workflow* IK (`6.6–6.7`):**
  - *Catatan referensi:* Belum ada PDF manual lokal Compound Discoverer di folder `references/`; cocokkan rincian parameter tiap node melalui Help (`F1`) di PC pengolahan data lab.
  - Alur eksekusi standar lab di IK (`6.6–6.7`):
    - **Chromeleon 7 (`Sequence`):** injeksi `Blank` disisipkan di antara `Unknown` (terlihat volume injeksi `2.00 µL`), `Processing Method` dikosongkan → klik kanan sequence → `Export` format **`Raw file format (*.raw)`**.
    - **Setup Studi di Compound Discoverer:** `New Study and Analysis` (`LC`) → memilih *Workflow Template* (tampak kategori `FoodResearch`, `Environmental`, `EandL`, `DegradantID` untuk `Unknown ID w Online and Local Database Searches`, `... w Molecular Networks`, atau `Expected w FISh Scoring`) → muat `Blank` + `Sample` → aktifkan `Study Variables` (`File` & `Sample Type`).
    - **Arsitektur Node Inti:** `Align Retention Times` → `Detect Compounds` → `Mark Background Compounds` (memakai `Blank`) → `Group Compounds` & `Fill Gaps` → `Predict Compositions` & `Search Mass Lists` (**Suspected Screening**) → `Search mzCloud` / `mzVault` / `ChemSpider` + `Apply mzLogic` + `FISh Scoring` → `Assign Compound Annotations` (& `Differential Analysis` bila membandingkan kelompok perlakuan).
    - **Filter & Pelaporan IK (`image20`, `image22`):** IK menetapkan *Result Filters* `Background is false` AND `Name is not blank` AND `MS2 = DDA for preferred ion` AND `Annot. ΔMass [ppm]` di rentang `-5.00` s.d. `5.00`, lalu laporan via `Compounds with Graphs A4.cdReportTemplate` (atau seri `Expected Compounds...`) → PDF/Excel — **ketahui keterbatasan filter bawaan ini bila `mzCloud Best Match` masih kosong!**
- [ ] **[[10-esi-msms-and-seven-golden-rules]] — *Seven Golden Rules* (*Kind & Fiehn, 2007*) & Interpretasi Fragmentasi ESI-MS/MS:**
  - Mengapa akurasi `<0.1 ppm` saja tidak cukup unik di atas **`185.9760 Da`** (komposisi CHNOSP) tanpa filter rasio isotop `M+1`/`M+2`, dan mengapa *Nitrogen Rule* gagal di atas **`>500 Da`** (~20% kesalahan pada rentang `27–3000 Da`).
  - Mempraktikkan **7 Aturan Emas** (*Kind & Fiehn, 2007*): pembatasan jumlah elemen (*Table 1*), *netralisasi aduk sebelum aturan LEWIS & SENIOR*, cek RDBE (waspada valensi negatif/ambigu pada `P` dan `S`), filter pola isotop `M+1`/`M+2`, batas rasio `H/C` (*Table 2*), rasio `NOPS/C`, dan cek probabilitas `HNOPS` (*Table 3*) + cek derivatisasi `-TMS`.
  - Perbedaan fundamental mekanisme fragmentasi **ion genap-elektron (*even-electron*, $[\text{M}+\text{H}]^+$ / $[\text{M}-\text{H}]^-$)** pada ESI-HCD (*neutral loss* seperti $\text{H}_2\text{O}, \text{CO}, \text{CO}_2$, glikosida `162 Da`, *retro-Diels-Alder*) dibanding ion radikal $\text{M}^{+\bullet}$ pada EI-GC-MS.
- [ ] **[[11-schymanski-confidence-levels]] — Komunikasi Derajat Kepastian (*Schymanski et al., 2014*):**
  - Disiplin pelabelan hasil sebelum menyerahkan `.xls`/`.pdf` ke klien/peneliti:
    - **Level 1 (*Confirmed structure*):** standar referensi murni diukur pada sistem UHPLC-HRMS yang sama (`MS1` + `MS²` + `RT` cocok).
    - **Level 2a (*Probable structure*):** kecocokan spektrum pustaka `MS²` meyakinkan (`mzCloud`/`mzVault`), tanpa standar internal ber-`RT`.
    - **Level 2b (*Probable structure*):** bukti diagnostik struktural kuat tanpa standar/pustaka identik.
    - **Level 3 (*Tentative candidate*):** struktur/kelas senyawa terindikasi, tetapi isomer posisional belum dapat dibedakan.
    - **Level 4 (*Unequivocal molecular formula*):** rumus molekul tunggal valid dari *exact mass* + isotop, tanpa kepastian struktur.
    - **Level 5 (*Exact mass of interest*):** hanya nilai `m/z` yang diketahui; belum mengerucut ke satu rumus molekul unik.

### Tonggak 6: Falsification Lab & Diagnostik Lapangan
*Menguji pemahaman secara empiris: skenario di mana angka software terlihat "yakin", tetapi fisikanya gagal.*
- [ ] **[[12-lc-hrms-falsification-lab]] — Skenario Red-Teaming & Troubleshooting (Termasuk Temuan Nyata IK):**
  1. **Skenario Overload `100–500 ppm` & Larutan Induk `10.000–100.000 ppm` (`sop_layanan_8432.docx` & IK `6.2–6.3`):** Ketika klien tidak tahu kadar sampel dan mengirimkan `Ready To Inject` `500 ppm` (atau ekstrak kering `50 mg/mL`) tanpa pengenceran lanjut, prediksikan efek berurutan pada (a) bentuk puncak kolom `ZORBAX 1.8 µm`, (b) waktu injeksi `AGC` & *space-charge* di Orbitrap (`>1×10^6` muatan), (c) kesalahan massa `ppm` & distorsi pola isotop, serta (d) *carryover* ke `Blank` berikutnya.
  2. **Skenario Resolusi `120.000` (`3 Hz`) + `EASY-IC Off` (`IK 6.5`):** Analis menjalankan `Full Scan 120k` (`EASY-IC Off`) ditambah `ddMS²` atau **Dual Mode (+ & -)** (`>1.4 s` per siklus pada `60k`) di kolom UHPLC `1.8 µm`. Hitung jumlah titik puncak yang tersisa, risiko melampaui jendela filter `±5.00 ppm` bila suhu ruang bergeser `>2 °C`, dan dampaknya ke pemicuan `ddMS²`.
  3. **Skenario Sumbatan `ITT` & Penurunan Vakum *Pirani*:** Tekanan *Pirani gauge* (`S-Lens`) turun dari `~2 mbar` menjadi `<1 mbar` setelah injeksi ekstrak kasar kental, sementara *Cold Cathode Gauge* Orbitrap stabil `<8E-10 mbar`. Di mana lokasi sumbatannya dan bagaimana prosedur aman melepaskan bagian tersebut via *vent prevent ball* tanpa *venting* total?
  4. **Skenario Gas `N2` Salah Spesifikasi di `IRM`:** Gas `IRM`/`C-Trap` dipasok `N2` `99%` (kualitas source) alih-alih UHP `99.999%`. Efek apa yang muncul pada intensitas ion, aduk tak diinginkan saat `HCD`, dan stabilitas transien Orbitrap?
  5. **Studi Kasus Nyata IK — Lolosnya Artefak di *Screenshot* `Ekstrak Telang` (`Compound Discoverer`):** Setelah menjalankan *Result Filters* resmi IK (`Background is false`, `Name is not blank`, `MS2 = DDA for preferred ion`, `ΔMass ∈ [-5, +5] ppm`), tabel hasil masih meloloskan **`Phosphoric acid`**, **`Dibutyl/Tributyl phosphate`**, **`Dmapn`** berulang di `RT 30–36 min`, fitur di *void time* (`RT ~0.7 min`), serta **`MPTP`** (`#mzCloud Results = 0`, murni *ChemSpider*) bersama **`Kaempferol`** (`RT 8.396 min`, `mzCloud Best Match = 96.4`, `0.56 ppm`)—dan sebelum difilter tampak eror `-299359.19 ppm` pada `Trigonelline`. Klasifikasikan setiap baris tersebut menurut **Schymanski Level 1–5** dan rancang filter tambahan agar *false-positive* tidak terkirim ke klien!
  6. **Skenario Jebakan Operasional IK (`Standby` vs `Shutdown + Bakeout 12 Jam` & `Get Defaults` Flow `0`):** Mengapa menyalin *screenshot* `Ion Source` saat `Current LC Flow = 0` (`Vaporizer Temp = 0 °C`) membuat desolvasi H-ESI gagal pada alir kolom `1.8 µm`, dan apa konsekuensi keausan *turbopump*/waktu lab jika `tuas bawah` vakum dimatikan setiap hari (`IK 6.4.2`) dibanding mode `Standby` harian (`Exploris OM`)?

---

## 📚 Peta Referensi Lokal (`references/Instrumentations/LC-HRMS/`)

Status verifikasi mematuhi aturan zero-fabrication `AGENTS.md`:

| Sumber Lokal | Status Pembacaan | Peran Utama di Roadmap |
|---|---|---|
| [`sop_layanan_8432.docx`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/sop_layanan_8432.docx) | **Sudah dibaca penuh** | Konteks layanan nyata lab (`Isolat Murni` vs `Ekstrak Kasar`, `Unknown` vs `Suspected`, `+`/`-`/`Dual`, `.raw`/`.xls`/`.pdf`). |
| [`Rev-IK-BRIN-LKIMIA6.4-23_PengoperasianLCHRMSExploris120_.docx`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/Rev-IK-BRIN-LKIMIA6.4-23_PengoperasianLCHRMSExploris120_.docx) | **Sudah dibaca penuh (teks + 22 gambar)** | IK resmi lab BRIN (`Rev. 01`, 13 Okt 2026): modul aktual Vanquish/kolom `ZORBAX`, preparasi, `Chromeleon 7 → Export .raw → Compound Discoverer`, kalibrasi `FlexMix`, dan studi kasus *screenshot* `Ekstrak Telang`. |
| [`Thermos+Fisher+Orbitrap_Exploris_Series_OM.pdf`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/Thermos+Fisher+Orbitrap_Exploris_Series_OM.pdf) | **Sudah dibaca penuh (220 hal.)** | Spesifikasi Table 3-1, jalur ion lengkap (`OptaMax NG` → `Orbitrap`), `EASY-IC`, gas/utilitas, kalibrasi `Pierce FlexMix`, pemeliharaan. |
| [`UHPLC Thermo Vanquish Manual.pdf`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/UHPLC%20Thermo%20Vanquish%20Manual.pdf) | **Sudah dibaca penuh (133 hal.)** | Arsitektur pompa/autosampler Vanquish, `Viper`, kompatibilitas `PEEK`/`Ti`/`UHMW-PE`, pH, standby, troubleshooting Bab 9. |
| [`Zubarev_Makarov_2013_Orbitrap_Mass_Spectrometry.pdf`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/Zubarev_Makarov_2013_Orbitrap_Mass_Spectrometry.pdf) | **Sudah dibaca penuh (9 hal.)** | Fisika Orbitrap kuadro-logaritmik, `C-Trap`, `eFT`, hukum skala ($R \propto 1/\sqrt{m/z}$), *space-charge*, perbandingan vs TOF & FT-ICR. |
| [`Kind_Fiehn_2007_Seven_Golden_Rules.pdf`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/Kind_Fiehn_2007_Seven_Golden_Rules.pdf) | **Sudah dibaca penuh (20 hal.)** | Batas `185.9760 Da`, kegagalan *nitrogen rule* `>500 Da`, netralisasi aduk, 7 aturan heuristik penapisan rumus molekul. |
| [`Schymanski_2014_HRMS_Confidence_Levels.pdf`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/Schymanski_2014_HRMS_Confidence_Levels.pdf) | **Sudah dibaca penuh (2 hal.)** | Standar internasional pelaporan kepastian identifikasi HRMS (**Level 1 – Level 5**). |
| [`Wolfender_2015_Metabolite_Profiling_Natural_Extracts.pdf`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/Wolfender_2015_Metabolite_Profiling_Natural_Extracts.pdf) | **Tersedia lokal — belum diverifikasi per halaman** | Profiling metabolit ekstrak alam kompleks *(baca langsung saat masuk Tonggak 2 & 5)*. |
| [`Gross_Mass_Spectrometry_Textbook.pdf`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/Gross_Mass_Spectrometry_Textbook.pdf) | **Tersedia lokal — belum diverifikasi per bab/halaman** | Fondasi fisika ESI, instrumen MS, aturan fragmentasi, massa eksak & isotop. |
| [`Kromidas_HPLC_MS_Handbook_Practitioners.pdf`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/Kromidas_HPLC_MS_Handbook_Practitioners.pdf) | **Tersedia lokal — belum diverifikasi per bab/halaman** | Praktik antarmuka LC-MS, efek matriks, pelarut, dan optimasi metode UHPLC-MS. |
| [`Niessen_Correa_MSMS_Drugs_Pesticides.pdf`](file:///c:/Projects/learning-hub/references/Instrumentations/LC-HRMS/Niessen_Correa_MSMS_Drugs_Pesticides.pdf) | **Tersedia lokal — belum diverifikasi per bab/halaman** | Interpretasi mekanisme fragmentasi ion genap-elektron MS/MS molekul kecil di ESI-HCD/CID. |
| *Thermo Scientific Compound Discoverer Help (`F1`)* | **Belum ada PDF lokal** *(node workflow diverifikasi via web)* | Pengaturan rinci parameter tiap node workflow di PC pengolahan data lab. |

---

## 🎯 Rekomendasi Urutan Belajar & Tautan Catatan Vault

Urutan **Lab-First** untuk rotasi magang (teknik basah dasar dari GC-MS tidak diulang dari nol; rambu pelarut & matriks khas LC-HRMS langsung menempel di modul UHPLC & H-ESI):

1. **Minggu 1 — Aman Memegang Alat & Pelarut:** [[04-vanquish-uhplc-mechanics]] → [[08-preventive-maintenance-uhplc-ms]] — menguasai modul aktual `VF-P10-A`/`VF-A10-A`/`VH-C10-A`, kolom `ZORBAX C18 1.8 µm`, kompatibilitas `PEEK`/`Ti`/`UHMW-PE`, `Viper`, serta prosedur `Standby` vs *shutdown* + *flush* harian.
2. **Minggu 2 — Olah Data & Pagar Bahaya Anotasi:** [[09-compound-discoverer-workflows]] → [[11-schymanski-confidence-levels]] (termasuk bedah kasus `Ekstrak Telang` dari `Falsification Lab`) → [[10-esi-msms-and-seven-golden-rules]] — alur `Chromeleon → Export .raw → Compound Discoverer`, membedakan tebakan `ChemSpider` vs bukti `mzCloud` agar tidak *over-claiming* Level Schymanski.
3. **Minggu 3 — Fisika Mesin & Optimasi Metode:** [[01-h-esi-vs-apci-physics]] → [[05-exploris-120-ion-path]] → [[02-orbitrap-physics-and-eft]] → [[06-scan-modes-and-duty-cycle]] — termodinamika droplet `H-ESI` & *ion suppression*, optik ion `OptaMax NG → Orbitrap`, `m/z = k/f^2` & `eFT`, serta *trade-off* `120k @ 3 Hz` + `EASY-IC Off` + `ddMS²`.
4. **Minggu 4 — Kalibrasi, Strategi Matriks/Dilusi Ekstrak Kompleks & Stress Test:** [[07-calibration-and-utilities]] → [[03-sample-prep-ekstrak-vs-isolat]] → [[12-lc-hrms-falsification-lab]] + `teachback: Orbitrap & AGC` — kalibrasi `FlexMix`, strategi pengenceran sampel *unknown* & *clean-up* ekstrak kompleks `Wolfender 2015`, dan uji prediksi kegagalan.
