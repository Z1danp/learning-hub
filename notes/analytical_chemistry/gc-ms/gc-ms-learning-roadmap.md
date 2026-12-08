---
title: Peta Jalan Analisis GC-MS Single Quadrupole (First-Principles Roadmap)
domain: analytical_chemistry
technique: gc-ms
tags:
  - learning-roadmap
  - first-principles
  - gc-ms
  - single-quadrupole
  - instrumentation
  - sample-prep
date: 2026-10-26
status: in-progress
related:
  - "[[prinsip-dasar-gc-ms]]"
---

# 🗺️ Peta Jalan Memahami Analisis GC-MS Single Quadrupole (First-Principles Roadmap)

> **Kompas Belajar:**  
> GC-MS (*Gas Chromatography - Mass Spectrometry*) bukanlah sekadar mesin pencari kecocokan library NIST otomatis. Sistem ini adalah sebuah rangkaian transisi termodinamika dan medan elektromagnetik presisi tinggi: mengubah cairan analit menjadi uap bertekanan tanpa degradasi termal di inlet panas, memisahkan molekul berdasarkan partisi kinetik di kolom kapiler silika leburan, menembakkan elektron berenergi kuantum 70 eV dalam kondisi vakum tinggi untuk memecah molekul menjadi pola fragmentasi unik (*fingerprint*), menyaring berkas ion dalam medan listrik bolak-balik quadrupole sesuai diagram stabilitas Mathieu, dan melipatgandakan arus elektron sekunder hingga terbaca sebagai kromatogram (TIC/EIC/SIM).

---

## 🧭 Arsitektur Alur Analisis End-to-End

```mermaid
flowchart TD
    subgraph S1["Fase 1: Preparasi Sampel & Kimia Organik"]
        A["Sampel Uji: Pangan / Air / Minyak / Ekstrak Biologis"] --> B{"Karakteristik Analit"}
        B -->|"Senyawa Polar (-OH, -COOH, -NH2)"| B1["Derivatisasi (Sililasi BSTFA / Metilasi FAME)"]
        B -->|"Non-Polar / Volatil / Semi-Volatil"| B2["Ekstraksi Organik (LLE / QuEChERS / SPE)"]
        B1 & B2 --> B3["Drying / Dehidrasi (Na2SO4 anhidrat - Wajib Bebas Air)"]
        B3 --> C["Kondisi Akhir: Pelarut Volatil Kompatibel + Spiking ISTD"]
    end

    subgraph S2["Fase 2: Sample Introduction & Penguapan Cepat (Inlet)"]
        C --> D["Autosampler Syringe (Injeksi Presisi 1 µL)"]
        D --> E["Septum Nut & Septum Purge (Eliminasi Septum Bleed)"]
        E --> F{"Pilihan Mode Injeksi"}
        F -->|"Konsentrasi Rendah / Runut (ppb-ppm)"| F1["Splitless Mode (Split Valve Closed -> Cold Trapping)"]
        F -->|"Konsentrasi Tinggi / Matriks Pekat"| F2["Split Mode (Rasio 1:10 s/d 1:100 ke Vent)"]
        F1 & F2 --> G["Liner Deaktivasi (Flash Vaporization Tanpa Backflash)"]
    end

    subgraph S3["Fase 3: Separasi Kromatografi Kolom Kapiler"]
        G --> H["EPC Pneumatics (Helium Carrier Gas - Constant Flow 1.0-1.2 mL/min)"]
        H --> I["Capillary Column (Fused Silica + 5% Phenyl Polysiloxane / WAX)"]
        I --> J["Oven Temperature Programming (Desorpsi Termal Berbasis Titik Didih & Afinitas)"]
        J --> K["Pemisahan Komponen Sesuai Dinamika Van Deemter (Puncak Simetris)"]
    end

    subgraph S4["Fase 4: Interface & Sumber Ion (EI 70 eV)"]
        K --> L["Heated Transfer Line (280-300°C - Mencegah Kondensasi)"]
        L --> M["High Vacuum Chamber (Turbomolecular Pump 10^-5 Torr)"]
        M --> N["Ion Source: Filament Tungsten/Rhenium (Tembakan Elektron 70 eV)"]
        N --> O["Pembentukan Radikal Kation M•+ & Fragmentasi Spesifik"]
        O --> P["Repeller Plate (+) & Ion Focus Lenses (Penyusunan Berkas Ion Aksial)"]
    end

    subgraph S5["Fase 5: Mass Analyzer & Detektor"]
        P --> Q["Single Quadrupole Mass Filter (4 Batang Kuarsa Hiperbolik)"]
        Q --> Q1{"Mode Pengoperasian"}
        Q1 -->|"Screening Unknown"| Q2["Full Scan Mode (m/z 50 - 550)"]
        Q1 -->|"Kuantisasi Runut Target"| Q3["SIM Mode (1 Quantifier + 2-3 Qualifier Ions)"]
        Q2 & Q3 --> R["Tegangan RF + DC (Filtrasi Dinamis Mathieu: Loloskan 1 m/z)"]
        R --> S["Off-Axis HED Dynode (-10 kV) -> Tolak Foton & Partikel Netral"]
        S --> T["Electron Multiplier (Kaskade Pengganda Arus 10^6)"]
    end

    subgraph S6["Fase 6: Pengolahan Data & Validasi Metrologis"]
        T --> U["Rekonstruksi Kromatogram (TIC, EIC, SIM Profile)"]
        U --> V["Verifikasi Spektral: Library Match NIST/Wiley vs Interpretasi Manual"]
        V --> W["Verifikasi Rasio Ion SIM (Toleransi Deviasi <= 20-30%)"]
        W --> X["Kuantifikasi Regresi Linear Terhadap Kurva Baku & Koreksi ISTD"]
    end
```

---

## 🏛️ 5 Tonggak Utama Pembelajaran (The 5 Milestones)

---
### 📍 Tonggak 1: First Principles & Trajektori Analit (Vial $\to$ Kromatogram)
*Memahami hukum termodinamika fasa, kinetika transport, dan fisika kuantum ionisasi yang mengatur pergerakan analit.*

- [x] **1.1. Termodinamika Tekanan Uap & Syarat Volatilitas** *(Selesai didekonstruksi di [[gc-inlet-dan-liner-dynamics]])*
  - Mengapa sampel GC harus berupa gas atau dapat diuapkan? Persamaan *Clausius-Clapeyron* dan hubungan antara energi kohesi antarmolekul dengan titik didih.
  - Batas termal senyawa organik: mengapa molekul dengan berat molekul $> 600\text{ Da}$ atau memiliki gugus polar kuat rentan terdekomposisi pirolitik sebelum mencapai fasa uap?
- [x] **1.2. Dinamika Penguapan & *Solvent Expansion Volume* di Inlet** *(Selesai didekonstruksi di [[gc-inlet-dan-liner-dynamics]])*
  - Hukum Gas Ideal dalam ruang tertutup liner: bagaimana cairan pelarut $1\ \mu\text{L}$ mengembang seketika menjadi $200\text{–}600\ \mu\text{L}$ uap gas pada suhu $250^\circ\text{C}$ dan tekanan $15\text{ psi}$.
  - Fenomena *Solvent Backflash*: apa yang terjadi jika volume uap melebihi kapasitas geometris liner ($< 900\ \mu\text{L}$)? Kontaminasi jalur pneumatik EPC, *ghost peaks*, dan hilangnya presisi injeksi.
- [x] **1.3. Kinetika Partisi Kolom Kapiler & Persamaan Van Deemter** *(Selesai didekonstruksi di [[capillary-column-dan-van-deemter]])*
  - Mengapa suku $A$ (Eddy Diffusion) berharga nol pada kolom kapiler *Wall-Coated Open Tubular* (WCOT)?
  - Suku $B$ (Longitudinal Molecular Diffusion) vs Suku $C$ (Resistance to Mass Transfer in Stationary/Mobile Phase).
  - Kurva efisiensi laju alir: mengapa gas pembawa Helium ($u_{\text{opt}} \approx 30\text{–}40\text{ cm/s}$) memiliki rentang kerja lebih fleksibel dibanding Nitrogen, dan bagaimana perbandingannya dengan Hidrogen?
- [x] **1.4. Fisika Ionisasi Elektronik (EI 70 eV): Mengapa Harus 70 eV?** *(Selesai didekonstruksi di [[electron-ionization-physics]])*
  - Panjang gelombang de Broglie elektron terakselerasi:
    $$\lambda = \frac{h}{p} = \frac{h}{\sqrt{2 m_e e V}} \approx 0.14\text{ nm}$$
    Panjang gelombang ini cocok persis dengan panjang ikatan kovalen organik umum ($\sim 0.12\text{–}0.15\text{ nm}$), memaksimalkan probabilitas transfer energi tanpa hamburan elastis.
  - Energi ionisasi rata-rata molekul organik ($IE \approx 8\text{–}12\text{ eV}$). Kelebihan energi ($\approx 60\text{ eV}$) terserap ke dalam mode vibrasi dan rotasi internal molekul, memicu pemutusan ikatan unimolekular (*unimolecular fragmentation*) yang konsisten dan dapat direproduksi di instrumen manapun di seluruh dunia.
- [x] **1.5. Fisika Filtrasi Massa Quadrupole (Persamaan Diferensial Mathieu)** *(Selesai didekonstruksi di [[single-quadrupole-mathieu-mechanics]])*
  - Mengapa 4 batang silinder/hiperbolik dapat memilah rasio $m/z$?
  - Superposisi potensial statis Direct Current ($U$) dan medan Radio Frequency bolak-balik ($V \cos \omega t$):
    $$\Phi(x, y, t) = \frac{U + V \cos(\omega t)}{r_0^2} (x^2 - y^2)$$
  - Satu pasang sumbu (DC $+$) bertindak sebagai *High-Pass Mass Filter* (ion ringan beresonansi dan menabrak elektroda positif), sementara pasangan tegak lurusnya (DC $-$) bertindak sebagai *Low-Pass Mass Filter* (ion berat lamban dan tertarik menabrak elektroda negatif). Titik temu kedua stabilitas meloloskan tepat satu nilai $m/z$ ke detektor.
- [x] **1.6. Transduksi Sinyal: Dari Arus Elektron ke Format Kromatogram** *(Selesai didekonstruksi di [[hed-dan-electron-multiplier-detector]])*
  - Konversi ion positif menjadi berkas elektron di HED (-10 kV `[General Concept / Page Unverified]`) $\to$ Penggandaan kaskade di *Continuous Dynode Electron Multiplier* ($10^5 - 10^7$ gain).
  - Pembedaan fundamental tampilan data:
    - **TIC (*Total Ion Chromatogram*):** Jumlah seluruh ion pada setiap satuan waktu.
    - **EIC (*Extracted Ion Chromatogram*):** Plot intensitas satu $m/z$ spesifik yang diekstraksi dari data Full Scan paska-akuisisi.
    - **SIM Profile:** Kromatogram yang direkam khusus hanya pada $m/z$ target dengan dwell time maksimal.

> 🎯 **Submarine Layer -2 Focus:**  
> Persamaan Gerak Mathieu: $\frac{d^2 u}{d\xi^2} + (a_u - 2 q_u \cos 2\xi) u = 0$ dengan parameter tak berdimensi $a_u = \frac{8 e U}{m r_0^2 \omega^2}$ dan $q_u = \frac{4 e V}{m r_0^2 \omega^2}$.

---

### 📍 Tonggak 2: Definisi & Mekanisme Tiap Komponen (Hardware Mechanics)
*Membedah setiap bagian mekanik dan elektronik dari silinder gas sampai rumah detektor.*

- [x] **2.1. Jalur Gas Pembawa & Modul EPC (Electronic Pneumatics Control)** *(Selesai didekonstruksi di [[gc-inlet-dan-liner-dynamics]] & [[capillary-column-dan-van-deemter]])*
  - Kemurnian gas Helium (Ultra High Purity 99.9999% / Grade 6.0).
  - Rangkaian filter perangkap: *Moisture trap*, *Hydrocarbon trap*, dan *Oxygen trap*. Bahaya oksigen $> 1\text{ ppm}$ terhadap degradasi fase diam kolom pada suhu $> 200^\circ\text{C}$.
  - Kontrol pneumatik modern: *Constant Flow Mode* (EPC menaikkan tekanan inlet seiring kenaikan viskositas gas akibat kenaikan suhu oven) vs *Constant Pressure Mode*.
- [x] **2.2. Split/Splitless Injection Port & Ragam Desain Liner** *(Selesai didekonstruksi di [[gc-inlet-dan-liner-dynamics]])*
  - **Septum & Septum Purge:** Mengapa aliran purge ($1\text{–}5\text{ mL/min}$) terus menyapu bagian bawah septum untuk mencegah uap *polydimethylsiloxane* masuk ke kolom?
  - **Split Mode:** Mekanisme pembagian aliran (*Split Ratio*). Kapan digunakan dan mengapa mode ini melindungi kolom dari *overloading*?
  - **Splitless Mode:** Urutan buka-tutup katup split vent (*Splitless Purge Time*, biasanya $0.75 - 1.0\text{ menit}$). Peran *Solvent Effect* dan *Cold Trapping* di kepala kolom kapiler.
  - **Anatomi Liner:** Liner *Straight Tube*, *Single Taper / Gooseneck* (mengarahkan uap langsung ke mulut kolom), *Double Taper*, serta peran *Deactivated Glass Wool* (menahan partikel non-volatil dan membantu homogenisasi penguapan).
- [x] **2.3. Kolom Kapiler Silika Leburan (Fused Silica Capillary Column)** *(Selesai didekonstruksi di [[capillary-column-dan-van-deemter]])*
  - Lapisan pelindung luar *Polyimide* (mengapa jika tergores kolom langsung patah getas?).
  - Geometri kolom standar ($30\text{ m} \times 0.25\text{ mm ID} \times 0.25\ \mu\text{m } d_f$). Hubungan antara diameter kolom dengan efisiensi pemisahan ($N$) dan kapasitas sampel.
  - Kimia fasa diam: 100% Dimethylpolysiloxane (HP-1ms), 5% Phenyl-arylene (HP-5ms / DB-5ms), Polyethylene Glycol (DB-WAX). Batas suhu isothermal dan terprogram ($T_{\text{max}}$).
- [x] **2.4. Heated Transfer Line & Sistem Vakum Bertingkat** *(Selesai didekonstruksi di [[sistem-vakum-dan-transfer-line]])*
  - **Transfer Line Interface:** Pemanas independen ($280\text{–}300^\circ\text{C}$). Bahaya *cold spot* (puncak tailing/hilang) vs *hot spot* (degradasi termal analit sebelum masuk chamber).
  - **Fisika Vakum & Mean Free Path:** Mengapa ion harus bergerak dalam vakum $< 10^{-5}\text{ Torr}$? Memastikan jarak bebas rata-rata tumbukan ion dengan molekul gas sisa jauh lebih panjang dibanding panjang fisik quadrupole.
  - **Pompa Vakum:** *Foreline Mechanical Roughing Pump* (menurunkan tekanan atmosfer ke $\sim 10^{-2}\text{ Torr}$) mem-backup *Turbomolecular Pump* (rotor sudu berputar 50.000–70.000 rpm untuk mencapai $10^{-5}\text{ s/d } 10^{-6}\text{ Torr}$).
- [x] **2.5. Sumber Ionisasi EI (Electron Ionization Source)** *(Selesai didekonstruksi di [[electron-ionization-physics]])*
  - Filamen ganda (Filament 1 & 2): emisi elektron termionik dengan arus emisi terkontrol ($\approx 35\ \mu\text{A}$).
  - Magnet eksternal: memutar lintasan elektron menjadi heliks sempit untuk meningkatkan densitas tumbukan dengan analit.
  - *Repeller Plate*: diberi tegangan positif ($+10\text{ s/d }+35\text{ V}$) untuk mendorong ion positif keluar dari rongga ionisasi.
  - *Drawout Plate, Entrance Lens, dan Focus Lenses*: rangkaian lensa elektrostatis yang memfokuskan ion menjadi berkas paralel tipis sebelum memasuki quadrupole.
- [x] **2.6. Quadrupole Mass Filter: Batang Kuarsa Hiperbolik** *(Selesai didekonstruksi di [[single-quadrupole-mathieu-mechanics]])*
  - Keunggulan batang elektroda hiperbolik kuarsa berlapis emas (*gold-coated quartz*) dibanding batang lingkaran logam: kestabilan ekspansi termal dan medan listrik murni non-distorsi.
  - Mengapa quadrupole Agilent dipanaskan secara konstan pada $150^\circ\text{–}200^\circ\text{C}$? Mencegah kondensasi analit atau kontaminan organik pada permukaan batang, menjaga kalibrasi massa tetap stabil selama berbulan-bulan.
- [x] **2.7. Detektor HED & Electron Multiplier** *(Selesai didekonstruksi di [[hed-dan-electron-multiplier-detector]])*
  - *High-Energy Dynode (HED):* Diletakkan *off-axis* terhadap sumbu lurus quadrupole. Ion positif ditarik oleh tegangan tinggi ($-10\text{ kV}$ `[General Concept / Page Unverified]`) dan menabrak dynode, melepaskan semburan elektron. Foton dan partikel netral lolos lurus tanpa menghasilkan sinyal *noise*.
  - *Electron Multiplier (Horn type):* Tabung kaca timbal dengan lapisan resistif dalam yang mengamplifikasi elektron hingga puluhan juta kali sebelum dibaca oleh rangkaian *electrometer*.

---

### 📍 Tonggak 3: Pemeliharaan Rutin, Diagnostik Harian & Autotune (Maintenance & QC)
*Menjaga instrumen tetap prima, mengidentifikasi kebocoran vakum, dan mendiagnosis degradasi performa.*

- [x] **3.1. Pemeliharaan Bagian Depan (Inlet & Kolom - 80% Sumber Masalah GC)** *(Selesai didekonstruksi di [[inlet-maintenance-dan-column-trimming]])*
  - Indikator septum aus: retensi bergeser, tekanan head kolom drop, muncul puncak siloksan berulang.
  - Prosedur penggantian liner: membersihkan kerak di dalam inlet weldment, memasang liner baru tanpa menyentuh bagian dalam dengan tangan telanjang.
  - Teknik pemotongan kepala kolom (*Column Trimming*): menggunakan *ceramic wafer* atau *diamond blade* untuk potongan tegak lurus sempurna tanpa serpihan.
  - Pemasangan ferrule: grafit (inlet) vs Vespel/grafit (MS interface). Menentukan jarak ujung kolom yang tepat masuk ke liner inlet dan ke dalam ion source MS.
- [x] **3.2. Diagnostik Kebocoran: Air/Water Check** *(Selesai didekonstruksi di [[air-water-check-dan-autotune-diagnostics]])*
  - Profil massa pemantauan kebocoran:
    - $m/z\ 18\ (\text{H}_2\text{O})$
    - $m/z\ 28\ (\text{N}_2)$
    - $m/z\ 32\ (\text{O}_2)$
    - $m/z\ 44\ (\text{CO}_2)$
  - Aturan evaluasi kebocoran:
    - Rasio $N_2 / O_2 \approx 4 : 1$ dengan kelimpahan tinggi ($> 5-10\%$ relatif terhadap $m/z\ 69$ PFTBA) menandakan **kebocoran udara atmosferik nyata** (fitting transfer line kendor, septum robek, atau seal tutup chamber tidak rapat).
    - Air ($m/z\ 18$) tinggi sendirian tanpa $N_2/O_2$ tinggi: uap air sisa pembersihan, kontaminasi tabung gas, atau kolom baru yang belum matang di-bake out.
- [x] **3.3. Evaluasi Laporan Autotune PFTBA (Perfluorotributylamine)** *(Selesai didekonstruksi di [[air-water-check-dan-autotune-diagnostics]])*
  - Tiga ion kalibran utama PFTBA dan fungsinya:
    - $m/z\ 69\ (\text{CF}_3^+)$ : Base peak (100%), massa rendah.
    - $m/z\ 219\ (\text{C}_4\text{F}_9^+)$ : Massa menengah ($35\text{–}99\%$ abundance).
    - $m/z\ 502\ (\text{C}_9\text{F}_{20}\text{N}^+)$ : Massa tinggi ($> 1\text{–}3\%$ abundance).
  - Parameter kunci keberterimaan:
    - **Mass Assignment:** $69.0 \pm 0.1$, $219.0 \pm 0.1$, $502.0 \pm 0.1$.
    - **Peak Width (FWHM):** $0.5\text{–}0.7\text{ Da}$ (simetris dan tidak bergerigi).
    - **Isotope Ratios:** Rasio $m/z\ 70/69\ (\approx 1.1\%)$, $220/219\ (\approx 4.3\%)$, $503/502\ (\approx 10\%)$.
    - **Repeller Voltage & EM Volts:** Peningkatan tajam tegangan repeller ($> 30\text{–}35\text{ V}$) atau EM volts ($> 2000\text{–}2500\text{ V}$) menandakan source kotor dan siap dibersihkan.
  - Perbedaan **Autotune (Atune.u)** (sensitivitas maksimal untuk aplikasi umum) vs **Standard Spectra Tune (Stune.u)** (tuning proporsional agar spektrum identik dengan database standar US EPA).
- [x] **3.4. Pembersihan Sumber Ion (Ion Source Cleaning Protocol)** *(Selesai didekonstruksi di [[inlet-maintenance-dan-column-trimming]])*
  - Tanda-tanda wajib cuci source: hilangnya respon ion massa tinggi ($m/z\ 502$), repeller jenuh, puncak tailing parah pada analit uji polar.
  - Prosedur aman: *venting* instrumen, membongkar blok sumber ion (repeller, drawout plate, ion lenses).
  - Pembersihan abrasif komponen logam menggunakan pasta bubuk aluminium oksida ($Al_2O_3$) micron-grade.
  - Rangkaian bilas dan sonikasi bertingkat: Air murni $18.2\text{ M}\Omega\cdot\text{cm} \to \text{Methanol} \to \text{Aseton} \to \text{Heksana}$ `[General Concept / Page Unverified]` lalu dikeringkan di oven lab sebelum dipasang kembali.

---

### 📍 Tonggak 4: Preparasi Sampel & Rekayasa Kimiawi (Sample Prep for GC-MS)
*Sampel yang masuk ke GC-MS harus bebas air, bersih dari matriks berat non-volatil, dan memiliki stabilitas termal yang terjamin.*

- [ ] **4.1. Ekstraksi Fasa Organik & Clean-Up Matriks**
  - Perbedaan filosofi preparasi dengan ICP-MS: Jika di ICP-MS sampel dihancurkan menjadi ion anorganik oleh asam pekat, di GC-MS analit organik harus diekstrak utuh tanpa mengubah strukturnya.
  - *Liquid-Liquid Extraction (LLE)* dan *Solid-Phase Extraction (SPE)*.
  - Metode **QuEChERS** (*Quick, Easy, Cheap, Effective, Rugged, Safe*): ekstraksi dengan asetonitril, pemisahan fasa via garam salting-out ($\text{MgSO}_4 + \text{NaCl}$), dan clean-up adsorben d-SPE (PSA, C18, GCB) untuk menyerap gula, lipid, dan pigmen.
- [ ] **4.2. Manajemen Kelembaban & Kompatibilitas Pelarut**
  - Mengapa air adalah musuh nomor satu kolom dan fasa diam non-polar? Tegangan permukaan air yang tinggi menghambat pembasahan dinding kolom kapiler, penguapan yang lambat memicu *peak splitting*, dan hidrolisis ikatan siloksan pada fasa diam.
  - Dehidrasi ekstrak organik menggunakan serbuk Natrium Sulfat Anhidrat ($\text{Na}_2\text{SO}_4$).
  - Pemilihan pelarut injeksi: n-Heksana, Diklorometana (DCM), Etil Asetat, Iso-oktana. Menyesuaikan titik didih pelarut dengan suhu awal oven (*solvent focusing effect*).
- [ ] **4.3. Reaksi Derivatisasi Senyawa Polar**
  - Identifikasi gugus bermasalah: Mengapa senyawa dengan hidrogen aktif ($-OH, -COOH, -NH_2, -SH$) memiliki titik didih sangat tinggi dan mudah teradsorpsi pada situs aktif inlet/kolom?
  - **Sililasi (Silylation):** Reagen BSTFA (*N,O-Bis(trimethylsilyl)trifluoroacetamide*) atau MSTFA dengan katalis TMCS 1%.
    $$R\text{-OH} + \text{CF}_3\text{C(OTMS)=NTMS} \to R\text{-O-Si(CH}_3)_3 + \text{by-products}$$
  - **Esterifikasi / Metilasi:** Pembuatan FAME (*Fatty Acid Methyl Esters*) dari trigliserida atau asam lemak bebas menggunakan katalis asam ($\text{BF}_3\text{/MeOH}$) atau basa ($\text{KOH/MeOH}$).
  - **Asilasi & Alkilasi:** Perlindungan gugus amina dan fenol untuk meningkatkan volatilitas dan sifat penangkapan elektron.

---

### 📍 Tonggak 5: Dinamika Interferensi, Resolusi & Kuantifikasi Metrologis
*Membedakan analit dari pengotor matriks, strategi SIM, serta penjaminan mutu data.*

- [x] **5.1. Interferensi Fisik & Kimiawi Khas GC-MS** *(Selesai didekonstruksi di [[interferensi-spektrum-dan-sim-ion-ratio]])*
  - **Septum & Column Bleed:** Pola ion siklik siloksan ($m/z\ 207, 281, 355, 429$). Membedakan degradasi normal kolom pada suhu tinggi vs kerusakan kolom akibat kontaminasi oksigen.
  - **Kontaminasi Plastisizer:** Puncak tajam atau baseline melayang dengan ion dominan $m/z\ 149$ (pecahan khas bis(2-ethylhexyl) phthalate dari botol plastik, sarung tangan nitril, atau pipet disposable).
  - **Inlet Thermal Breakdown:** Dekomposisi analit labil termal saat menyentuh logam panas atau kaca aktif di liner. Uji kelayakan inlet standar:
    - Dekomposisi 4,4'-DDT $\to$ 4,4'-DDE + 4,4'-DDD
    - Dekomposisi Endrin $\to$ Endrin Aldehyde + Endrin Ketone
    - Kriteria keberterimaan: total breakdown wajib $< 15\%$.
  - **Matrix Induced Chromatographic Enhancement (MICE):** Respon analit pada sampel riil tampak 50–200% lebih tinggi dibanding standar pelarut murni karena matriks kotor menutupi situs aktif silanol di liner.
- [x] **5.2. Strategi Akuisisi SIM (*Selected Ion Monitoring*) & Konfirmasi Identitas** *(Selesai didekonstruksi di [[interferensi-spektrum-dan-sim-ion-ratio]])*
  - Mengapa waktu retensi ($t_R$) saja tidak sah membuktikan identitas analit di GC-MS?
  - Aturan Pemilihan Ion:
    - **1 Quantifier Ion:** Pilih ion dengan kelimpahan tinggi dan terbebas dari tumpang tindih $m/z$ matriks.
    - **2–3 Qualifier Ions:** Ion pecahan khas untuk konfirmasi struktural.
  - **Ion Ratio Confirmation Criteria:** Rasio kelimpahan antar-ion qualifier terhadap quantifier pada sampel wajib cocok dengan standar acuan dalam rentang toleransi regulatori ($\le \pm 20\text{–}30\%$ sesuai pedoman EPA / SANTE).
- [x] **5.3. Metrologi Kuantifikasi & Koreksi Internal Standard (ISTD)** *(Selesai didekonstruksi di [[interferensi-spektrum-dan-sim-ion-ratio]])*
  - Mengapa variasi injeksi mikro ($1\ \mu\text{L}$) manual atau autosampler memerlukan koreksi *Internal Standard*?
  - Kriteria pemilihan ISTD ideal: senyawa analog terdeuterasi (*isotope dilution*, misal Phenanthrene-$d_{10}$, Atrazine-$d_5$) yang memiliki sifat kimia dan retensi hampir identik namun terpisah secara massa ($m/z$).
  - Perhitungan Faktor Respon Relatif (*Relative Response Factor*, RRF):
    $$RRF = \frac{\text{Area}_{\text{analit}} \times \text{Konsentrasi}_{\text{ISTD}}}{\text{Area}_{\text{ISTD}} \times \text{Konsentrasi}_{\text{analit}}}$$
  - Pembuatan kurva kalibrasi multi-titik linear ($R^2 \ge 0.995$) dan rumus konversi konsentrasi akhir:
    $$C_{\text{sampel}}\ (\text{mg/kg}) = \frac{C_{\text{terbaca}}\ (\mu\text{g/mL}) \times V_{\text{akhir}}\ (\text{mL}) \times dF}{m_{\text{sampel}}\ (\text{g})}$$

---

## 🎯 Rekomendasi Urutan Belajar & Tautan Catatan Vault

1. Mulai dengan melengkapi catatan konsep inti: [[prinsip-dasar-gc-ms]].
2. Bedah mekanika komponen fisik hardware:
   - [[gc-inlet-dan-liner-dynamics]]
   - [[capillary-column-dan-van-deemter]]
   - [[electron-ionization-physics]]
   - [[single-quadrupole-mathieu-mechanics]]
   - [[hed-dan-electron-multiplier-detector]]
   - [[sistem-vakum-dan-transfer-line]]
3. Kuasai SOP operasional harian & preparasi:
   - [[air-water-check-dan-autotune-diagnostics]]
   - [[inlet-maintenance-dan-column-trimming]]
   - [[sample-prep-dan-derivatisasi-gc-ms]]
   - [[interferensi-spektrum-dan-sim-ion-ratio]]
