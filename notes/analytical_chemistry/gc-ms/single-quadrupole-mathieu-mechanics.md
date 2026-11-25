---
title: Fisika Filtrasi Massa Single Quadrupole (Persamaan Mathieu, Kuarsa Hiperbolik & Spectral Skewing)
domain: analytical_chemistry
technique: gc-ms
tags:
  - analytical-chemistry
  - gc-ms
  - first-principles
  - quadrupole
  - mathieu
  - spectral-skewing
  - agilent-5977c
date: 2026-11-18
status: reviewed
related:
  - "[[gc-ms-learning-roadmap]]"
  - "[[electron-ionization-physics]]"
  - "[[hed-dan-electron-multiplier-detector]]"
  - "[[mekanika-quadrupole-rf-dc]]"
---

# Fisika Filtrasi Massa Single Quadrupole (Mathieu, Kuarsa Hiperbolik & *Spectral Skewing*)

> **One-Sentence Core Phenomenon:**  
> *Transmission Quadrupole Mass Filter* (QMF) menyaring berkas ion kontinu dari sumber EI dengan mengayunkan kombinasi tegangan statis DC ($U$) dan radio-frekuensi RF ($V \cos \omega t$) di sepanjang garis pindai tetap ($a/q = 2U/V$) pada 4 elektroda hiperbolik berjarak presisi, sehingga pada satu saat hanya satu pita sempit $m/z$ ($\Delta M \approx 1$) yang berosilasi stabil menembus menuju detektor.

*(Prinsip dasar inersia, resonansi parametrik sumbu DC(+), dan tarikan DC(-) sudah didekonstruksi di [[mekanika-quadrupole-rf-dc]]; catatan ini fokus pada matematika kurva stabilitas Mathieu, arsitektur kuarsa hiperbolik Agilent 5977C, dan konsekuensi operasional Full Scan vs SIM pada puncak GC kapiler).*

---

## 1. Submarine Deconstruction (3 Abstraction Layers)

| Layer | Fokus & Komponen | Fenomena Fisika / Operasional | Parameter Kritis & Nilai Rujukan |
| :--- | :--- | :--- | :--- |
| **Layer 0**<br>*(SOP Lab & Keputusan Manager)* | Mode **Full Scan** vs **SIM**, *Dwell Time*, *Unit Resolution*, Perawatan | Memilih **Full Scan** untuk skrining *unknown* (rentang $m/z$ lebar, sensitivitas level **nanogram**) vs **SIM** untuk kuantisasi target ultra-runut (sensitivitas level **pikogram**). Menjaga integritas kuadrupol dengan tidak pernah menggosok/mencuci sendiri monolit kuarsa. | Resolusi satuan ($\Delta M \approx 1\ m/z$; tidak bisa memisahkan beda $< 0{,}3\ m/z$); Agilent MSD memindai **dari $m/z$ tinggi ke rendah**; tidak boleh dibersihkan operator *(Sparkman dkk., 2011, hlm. 107, 115; Smith, 2004, hlm. 20–22)*. |
| **Layer -1**<br>*(Mekanika Hardware 5977C)* | Monolit Kuarsa Hiperbolik Berlapis Emas, Generator RF/DC, Pemanas Quad | Empat kutub berprofil hiperbolik dari **kuarsa berlapis emas** (*gold-coated quartz mandrel*) yang dipanaskan independen untuk mencegah ekspansi termal tak merata dan kondensasi kontaminan di vakum tinggi; pasangan berhadapan terhubung ke suplai $\pm(U + V \cos \omega t)$ berfrekuensi $\omega$ tetap. | Profil hiperbolik meminimalkan rugi ion vs batang bulat *(Agilent TQ Concepts Guide, hlm. 38)*; rentang tipikal MSD benchtop DC $0\text{--}200\text{ V}$ & RF $0\text{--}1.200\text{ V}$ hingga $m/z \sim 800\text{--}1.000$ *(Smith, 2004, hlm. 21)*. |
| **Layer -2**<br>*(Elektrodinamika & Persamaan Mathieu)* | Persamaan Gerak Mathieu ($a_u, q_u$), Garis Pindai (*Scan Line*), Efek Kuantisasi Waktu | Gerak ion di medan hiperbolik $\Phi(x,y,t) = \frac{U + V \cos \omega t}{r_0^2}(x^2 - y^2)$ mengikuti persamaan Mathieu dengan parameter tak berdimensi $a$ dan $q$. Mengunci rasio $a/q = 2U/V$ membuat $m/z \propto U \propto V$ (skala massa linear!). Pemindaian berurutan pada puncak GC sempit memicu *spectral skewing*. | $a = \frac{8 z U}{m r_0^2 \omega^2}$, $q = \frac{4 z V}{m r_0^2 \omega^2}$; energi kinetik aksial ion di QMF rendah ($\le 15\text{ eV}$) *(Sparkman dkk., 2011, hlm. 129; Smith, 2004, hlm. 18–20)*. |

---

## 2. Matematika Garis Pindai (*Scan Line*) & Mengapa Skala $m/z$ Bersifat Linear

### A. Persamaan Mathieu & Catatan Notasi Pustaka
Persamaan diferensial gerak ion pada arah $u \in \{x, y\}$ di dalam medan listrik kuadrupol adalah:
$$\frac{d^2 u}{d\xi^2} + (a_u - 2 q_u \cos 2\xi) u = 0$$
Dengan menggunakan notasi standar Paul/Mathieu dan [[gc-ms-learning-roadmap]] (**$U$ = tegangan DC statis**, **$V$ = amplitudo nol-ke-puncak RF**, $r_0$ = jari-jari dalam kuadrupol, $\omega$ = frekuensi sudut RF tetap):
$$a = \frac{8 e U}{m r_0^2 \omega^2}, \qquad q = \frac{4 e V}{m r_0^2 \omega^2}$$
*(Peringatan baca pustaka: Smith, 2004, hlm. 18 memakai huruf terbalik—$U$ untuk RF dan $V$ untuk DC; secara fisika rasio $a/q = 2 \cdot \text{DC}/\text{RF}$ tetap identik).*

### B. Peran Dua Pasang Sumbu (High-Pass vs Low-Pass) & Diagram Kestabilan ($a$ vs $q$)
Sesuai mekanika inersia dan resonansi parametrik pada [[mekanika-quadrupole-rf-dc]]:
* **Sumbu DC Positif ($+$) = *High-Pass Mass Filter*:** Meloloskan ion berat, sedangkan **ion ringan** mengalami resonansi parametrik oleh ayunan RF dan menabrak batang DC($+$).
* **Sumbu DC Negatif ($-$) = *Low-Pass Mass Filter*:** Meloloskan ion ringan, sedangkan **ion berat** lamban merespons RF dan tertarik menabrak batang DC($-$).
* Perpotongan dua kondisi stabil inilah yang menciptakan zona segitiga stabilitas untuk satu pita sempit $m/z$.

```
  a ▲
    │           /\  ◄── Puncak (Apex) zona stabil: ΔM ≈ 1 (Unit Resolution)
    │          /  \     Garis pindai 3: a/q = 2U/V konstan
    │         /────\ ◄── Sedikit di bawah apex (praktik instrumen: loloskan
    │        /      \    pita sempit m/z agar sensitivitas lebih tinggi)
    │       /        \
    │      /  Zona    \ ◄── Garis terlalu landai (DC terlalu kecil):
    │     /  Stabil    \    banyak m/z lolos sekaligus → ΔM > 1 (resolusi rusak)
    └────/──────────────\────► q
   (0,0)
```
*(Adaptasi prinsip Smith, 2004, Gbr. 1.10–1.11, hlm. 19–21)*

1. **Mengapa $r_0$ dan $\omega$ dikunci mati oleh pabrikan?**  
   Mengubah frekuensi $\omega$ sedikit saja akan merusak kalibrasi seluruh sistem (*Sparkman dkk., 2011, hlm. 115*). Karena $r_0$ (geometri batang) dan $\omega$ konstan, jika sirkuit mengunci rasio $a/q = 2U/V$ melalui garis lurus melewati puncak segitiga stabilitas (*apex*), nilai $(a, q)$ di puncak segitiga ikut konstan.
2. **Konsekuensi Linearitas ($m/z = k U = k' V$):**  
   Dengan $(a, q)$ tetap pada garis pindai, rasio $m/z$ yang lolos berbanding lurus secara linear dengan tegangan $U$ maupun $V$ (*Smith, 2004, Eq. 1.6, hlm. 20*). Inilah alasan utama QMF mendominasi GC-MS: tegangan listrik dapat dinaik-turunkan jauh lebih cepat dan mudah dikontrol komputer tanpa histeresis magnet seperti *magnetic sector*.
3. **Batas Atas Massa ($m/z \sim 800\text{--}1.000$) & Kompromi Tuning:**  
   * Secara eksperimental, garis pindai sengaja diatur sedikit di bawah puncak matematis segitiga agar jendela $m/z$ yang lolos sedikit lebih lebar (tetap menjaga *unit resolution* $\Delta M \approx 1$), sehingga lebih banyak ion mencapai detektor dan **sensitivitas meningkat** (*Smith, 2004, hlm. 21*).
   * Batas atas $m/z$ kuadrupol GC-MS ($\sim 800\text{--}1.000$; Agilent MSD tipikal hingga $\sim 800$) ditentukan oleh ketidakstabilan gelombang RF saat amplitudonya dipaksa terlalu tinggi (*Smith, 2004, hlm. 21*).
4. **Unit Resolution $\ne$ Accurate Mass:**  
   QMF tidak dapat memisahkan dua ion yang berselisih $< 0{,}3\ m/z$ (*Sparkman dkk., 2011, hlm. 115*). Walaupun perangkat lunak melakukan langkah pindai digital $1/20\ m/z$ dan melaporkan angka hingga $0{,}05\ m/z$, itu sekadar posisi puncak sinyal di dalam jendela $1\text{ Da}$, **bukan** pengukuran *accurate mass* seperti HRMS/TOF.

---

## 3. Arsitektur Fisik Batang Kuarsa Hiperbolik (Konteks Agilent 5977C)

Mengapa Agilent memakai **monolit kuarsa hiperbolik berlapis emas** (*gold-coated quartz mandrel*) dan bukan sekadar 4 batang silinder baja?
1. **Kemurnian Medan Hiperbolik:** Persamaan potensial ideal $\Phi \propto (x^2 - y^2)$ secara matematis menuntut permukaan elektroda berbentuk hiperbolik. Batang hiperbolik mengurangi kehilangan ion dan mengoptimalkan transmisi serta resolusi spektral dibanding batang bulat (*Agilent TQ Concepts Guide, hlm. 38; Sparkman dkk., 2011, Gbr. 4.13, hlm. 114*).
2. **Stabilitas Termal Kuarsa & Pemanasan Independen:** Kuarsa memiliki koefisien ekspansi termal yang sangat rendah, sehingga kelurusan dan jarak $r_0$ tetap presisi saat kuadrupol dipanaskan pada suhu tinggi (tipikal $150\text{--}200^\circ\text{C}$ `[General Concept / Page Unverified]`). Pemanasan kuadrupol pada suhu tinggi dan vakum rendah **mencegah kondensasi kontaminan atau analit berat** yang biasa terjadi pada suhu dingin (*Agilent TQ Concepts Guide, hlm. 38*), sehingga kalibrasi massa stabil lebih lama.
3. **Aturan Keras Perawatan untuk Analis & Manager:** Berbeda dengan *ion source* atau *prefilter* yang bisa dibongkar-cuci secara periodik, **kuadrupol desain *quartz mandrel* tidak boleh dibersihkan sendiri oleh operator** (*Sparkman dkk., 2011, hlm. 107*); kerusakan lapisan konduktif emas atau gesernya geometri berakibat penggantian rakitan kuadrupol yang mahal.

---

## 4. Full Scan vs SIM (*Duty Cycle*) & Fenomena *Spectral Skewing*

### A. Mengapa Sensitivitas Full Scan Kalah Jauh dari SIM?
* **Full Scan (Akuisisi Spektrum Penuh):** Pada satu saat, QMF hanya meloloskan satu nilai $m/z$. Jika rentang pindai adalah $m/z\ 35\text{--}435$ ($400$ satuan massa), maka tiap $m/z$ individu hanya dipantau sekitar **$1/400$** dari total waktu pindai—sisa $399/400$ ion tersebut terbuang menabrak batang (*Smith, 2004, hlm. 22; Sparkman dkk., 2011, hlm. 115*). Batas deteksi tipikal berada di kisaran **nanogram ($10^{-9}\text{ g}$)**.
* **SIM (*Selected Ion Monitoring*):** Tegangan DC dan RF langsung melompat ke nilai diskret untuk hanya memantau beberapa ion khas (biasanya $3$ ion: $1$ *quantifier* + $2$ *qualifier*) dengan waktu tunggu (*dwell time*) yang jauh lebih lama. *Duty cycle* melonjak mendekati $100\%$ (jika 1 ion) atau terbagi hanya di antara ion target, menurunkan batas deteksi hingga ke kisaran **pikogram ($10^{-12}\text{ g}$)** (*Smith, 2004, hlm. 22; Agilent TQ Concepts Guide, hlm. 16–17*).

### B. *Spectral Skewing* pada Puncak GC Kapiler Sempit *(Opsional / Q&A Lanjutan)*
```
Konsentrasi Analit (Puncak GC sempit, misal 3,6 detik)
        ▲
        │          /‾‾\
        │    328  /    \  332     Scan 328 (lereng naik): saat akhir scan,
        │    /│  /      \  │\     konsentrasi sudah naik ~2x → m/z akhir lebih tinggi
        │   / │ /        \ │ \    Scan 332 (lereng turun): konsentrasi turun →
        └──┴──┴┴──────────┴┴──┴──► Waktu Retensi (t_R)
```
*(Adaptasi Smith, 2004, Gbr. 1.14, hlm. 26–28)*

* Karena QMF adalah penganalisis **berkas kontinu yang memindai berurutan** (*sequential scanning*), selama satu kali sapuan $m/z$ (misal $0{,}45\text{ s/scan}$), konsentrasi analit yang masuk dari kolom kapiler sedang naik atau turun tajam (*Smith, 2004, hlm. 26–28*).
* Jika instrumen memindai dari $m/z$ rendah ke tinggi: di lereng naik puncak, fragmen $m/z$ tinggi terekam saat konsentrasi sudah memuncak sehingga tampak terlalu dominan; di lereng turun, fragmen $m/z$ rendah tampak terlalu dominan. *(Pada Agilent MSD yang memindai dari tinggi ke rendah, arah kemiringannya berbalik, Smith, 2004, hlm. 21, 28)*.
* **Implikasi Praktis Analis:** Pada ko-elusi dua puncak, *background subtraction* dari sisi puncak sering masih menyisakan artefak atau mendistorsi rasio spektrum; spektrum terbaik untuk pencocokan NIST diambil tepat di **puncak tertinggi (apex) kromatogram** atau lewat algoritma dekonvolusi seperti **AMDIS** (*Smith, 2004, hlm. 28–29*).

---

## 5. Falsification Lab & Poin Presentasi Analis / Manager Lab

| Kasus / Pertanyaan di Ruang Presentasi | Mekanisme Penyebab (Layer -1 / -2) | Jawaban & Keputusan Lab (5977C MSD) |
| :--- | :--- | :--- |
| **1. Manager:** *"Kenapa hasil SIM bisa mendeteksi pikogram sedangkan Full Scan mentok di nanogram pada mesin 5977C yang sama?"* | Efek *duty cycle* QMF: di *Full Scan* $400\text{ Da}$, $> 99\%$ ion tiap $m/z$ dibuang selama alat memindai massa lain; di SIM, alat fokus melompat hanya ke $2\text{--}4$ ion target dengan *dwell time* panjang. | Gunakan **Full Scan** saat identifikasi *unknown*, lalu buat metode **SIM** (atau *Simultaneous Scan/SIM* dengan batas presisi jumlah titik puncak yang dijaga) untuk kuantisasi rutin batas rendah. |
| **2. Analis:** *"Ada dua fragmen berbeda tapi massa nominalnya sama: $\text{C}_8\text{H}_5\text{O}_3^+$ ($149{,}024$) dan $\text{C}_{11}\text{H}_{17}^+$ ($149{,}133$). Bisa dipisahkan di 5977C?"* | Resolusi fisik QMF hanya *unit resolution* ($\Delta M \approx 1$; batas pisah minimum $\ge 0{,}3\ m/z$). | **Mustahil** dipisahkan oleh single quadrupole (*Smith, 2004, hlm. 26; Sparkman dkk., 2011, hlm. 115*). Wajib pisahkan secara kromatografi di kolom 8890 atau gunakan HRMS (*accurate mass*). |
| **3. Analis:** *"Kalau sensitivitas 5977C drop parah, apakah batang kuadrupol kuarsanya boleh ikut kita bersihkan pakai pasta alumina?"* | Lapisan emas di atas *quartz mandrel* tipis dan presisi geometrisnya kritis; abrasi merusak medan hiperbolik permanen. | **Dilarang keras** *(Sparkman dkk., 2011, hlm. 107)*. Operator hanya membersihkan *ion source* (repeller, lensa, drawout plate); perawatan kuadrupol hanya oleh teknisi servis resmi. |

---

## 6. Referensi Terverifikasi
1. **Smith, R. M.** (2004). *Understanding Mass Spectra: A Basic Approach* (2nd ed.), hlm. 17–22 & 26–29 [PDF hlm. 31–36 & 40–43] (persamaan $a, q$ Mathieu, diagram stabilitas, *scan line*, rentang DC/RF Agilent MSD & arah pindai tinggi-ke-rendah, SIM vs Full Scan, dan *spectral skewing*).
2. **Sparkman, O. D., Penton, Z. E., & Kitson, F. G.** (2011). *Gas Chromatography and Mass Spectrometry: A Practical Guide*, hlm. 107, 114–115, 129, 142 [PDF hlm. 109, 116–117, 131, 144] (geometri *gold-coated quartz mandrel* & larangan cuci kuadrupol, resolusi $0{,}3\ m/z$, $1/x$ *duty cycle*, dan energi kinetik rendah $\le 15\text{ eV}$).
3. **Agilent Technologies.** *7000/7010 Series Triple Quadrupole GC/MS System Concepts Guide*, hlm. 14–17 & 38 (operasi dasar *single quadrupole* SIM vs Full Scan serta keunggulan termal/transmisi kuadrupol kuarsa hiperbolik berlapis emas).
