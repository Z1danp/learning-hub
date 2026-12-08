---
title: Peta Jalan Algoritma & Struktur Data (80/20 Practical Roadmap)
domain: dsa
tags:
  - learning-roadmap
  - first-principles
  - dsa
  - interview-prep
date: 2026-12-08
status: in-progress
scope: 80-20-practical
related:
  - "[[cs-abstraction-roadmap]]"
---

# 🗺️ Peta Jalan Algoritma & Struktur Data (80/20 Practical Roadmap)

> **Kompas Belajar & Batas Kedalaman:**
> Domain `dsa` ini mengikuti prinsip **dalam di mekanisme kausal & *falsification* (seperti cara belajar `icp-ms`), tapi tipis di formalisme aljabar dan teori kompetitif.** Artinya bukan belajar hafalan dangkal, melainkan paham *mengapa* struktur data bekerja di level RAM dan *di mana* ia jebol, tanpa tersesat di pembuktian matematis ala ujian kuliah (`c₁, c₂, n₀`, *potential method*, dll.). Targetnya dua hal praktis:
> 1. **Audit & Desain Kode (Manage AI):** Mengenali struktur data yang tepat serta mendeteksi *bottleneck* (`O(N^2)` tersembunyi, boros memori) pada kode sendiri maupun kode buatan AI.
> 2. **Kesiapan Interview Fundamental:** Menguasai pola inti *Data Structures & Algorithms* level *Easy–Medium* yang paling sering diuji.

---

## ⚓ Peta 3 Lapisan DSA (*Submarine Model Ringan*)

| Layer | Fokus | Contoh Nyata |
|---|---|---|
| **Layer 0** *(Kode & API Bahasa)* | Operasi siap pakai di TypeScript / Python | `arr.push()`, `arr.unshift()`, `new Map()`, `new Set()`, `.sort()` |
| **Layer -1** *(Struktur, Pola & Biaya)* | Kompleksitas waktu/ruang & pola algoritma | `O(1)`, `O(log N)`, `O(N)`, `O(N log N)`, `O(N^2)`, *Two Pointers*, *DFS/BFS* |
| **Layer -2** *(Fisika Memori RAM)* | Cara data diletakkan di memori | *Contiguous* (bersebelahan) vs *Pointer* (terpencar), *hash bucket*, *call stack* |
| **Layer -3** *(Stop)* | Di bawah runtime/RAM | **Berhenti di sini.** Tidak perlu turun ke *CPU cache assembly*, *C allocator*, atau pembuktian matematis formal. |

---

## 🧭 Peta Utama: Struktur Data vs Algoritma

| Tahap | Struktur Data (*Wadah Datanya*) | Algoritma (*Cara Mengolahnya*) |
|---|---|---|
| **1. Linear Dasar** | • **Array** (statis & dinamis)<br>• **String** (teks; umumnya *immutable*)<br>• **Linked List** (*Singly* & *Doubly*)<br>• **Stack** (LIFO) & **Queue** (FIFO) | • Analisis **Big-O** (waktu & ruang)<br>• Operasi dasar: baca indeks, sisip, hapus, balik urutan |
| **2. Lookup & Pemetaan** | • **Hash Map / Dictionary** (`key -> value`)<br>• **Hash Set** (kumpulan nilai unik)<br>• *(Gabungan Map + Doubly Linked List = **LRU Cache**)* | • **Hashing** & *collision handling*<br>• **Linear Search** (`O(N)`) vs **Binary Search** (`O(log N)`) |
| **3. Grid & Pengurutan** | • **2D Array / Matrix** (tabel / peta grid) | • **Sorting** (`O(N log N)`: ide *Merge Sort* / *Quick Sort*)<br>• **Two Pointers** & **Sliding Window** |
| **4. Hierarki & Relasi** | • **Tree** (*Binary Tree* & *Binary Search Tree*)<br>• **Graph** (*Adjacency List* & *Adjacency Matrix*) | • **Recursion** (*Call Stack*)<br>• **DFS** (*Depth-First Search*) & **BFS** (*Breadth-First Search*)<br>• **Backtracking** dasar |
| **5. Prioritas & Tambahan** *(Akhir / Opsional)* | • **Heap / Priority Queue** (*Min-Heap* / *Max-Heap*)<br>• **Trie** (*Prefix Tree*) *(opsional)*<br>• **Union-Find** (*Disjoint Set*) *(opsional)* | • Pola **Top-K** & penjadwalan pakai *Heap*<br>• **Greedy** dasar<br>• **Dynamic Programming 1D** (*Memoization*) |

---

## 🏛️ 5 Tonggak Pembelajaran (The 5 Milestones)

### 📍 Tonggak 1: Biaya Memori & Struktur Data Linear
*Memahami bagaimana aturan RAM (`contiguous` vs `pointer`) menentukan operasi mana yang murah dan mahal.*

- [ ] **1.1. Notasi `Big-O` (Waktu & Ruang)**
  - Memahami pola pertumbuhan biaya: `O(1)`, `O(log N)`, `O(N)`, `O(N log N)`, `O(N^2)`.
  - Membedakan *time complexity* (jumlah langkah) vs *space complexity* (tambahan memori).
- [ ] **1.2. Static vs Dynamic Array & String**
  - Mengapa baca indeks `arr[i]` = `O(1)`, sedangkan sisip/hapus di depan (`unshift`/`shift`) = `O(N)`.
  - Bagaimana *Dynamic Array* (`Array` di TS, `list` di Python) menambah kapasitas di belakang (`push`/`append` rata-rata `O(1)`).
  - Mengapa penggabungan `String` berulang di dalam loop bisa jadi mahal pada bahasa dengan string *immutable*.
- [ ] **1.3. Linked List (*Singly* & *Doubly*)**
  - Mekanisme *node* (`value` + `next` / `prev` pointer) dan trade-off: sisip di ujung = `O(1)`, tapi baca elemen ke-`i` = `O(N)`.
- [ ] **1.4. Stack (LIFO) & Queue (FIFO)**
  - **Stack** (*Last-In, First-Out*): undo/redo, pengecekan tanda kurung, dasar eksekusi fungsi.
  - **Queue** (*First-In, First-Out*): antrean tugas/BFS—dan kenapa memakai `array.shift()` di dalam loop menciptakan bug `O(N^2)`.

> **Batas Berhenti:** Cukup pahami trade-off *Array vs Linked List* dan implementasikan `Stack`/`Queue` sederhana. Jangan hafalkan puluhan variasi trik pointer *Doubly/Circular Linked List*.

---

### 📍 Tonggak 2: Lookup Cepat & Pencarian (*Hash Table* & *Binary Search*)
*Mengubah pencarian lambat `O(N)` menjadi `O(1)` atau `O(log N)`.*

- [ ] **2.1. Hash Map & Hash Set (`Map`/`Set` di TS, `dict`/`set` di Python)**
  - Cara kerja *hash function* memetakan kunci ke nomor *bucket* di array (`O(1)` rata-rata).
  - Apa itu *hash collision* dan trade-off ruang memori vs kecepatan.
  - Pola interview klasik: *Two Sum*, cek duplikat, penghitung frekuensi (*frequency counter*).
- [ ] **2.2. Binary Search (`O(log N)`)**
  - Syarat wajib: akses acak (`Array`) + data **terurut (*sorted*)**.
  - Menulis batas `left`, `right`, `mid` tanpa bug *infinite loop* atau *off-by-one*.
- [ ] **2.3. Konsep LRU Cache** *(Pengayaan ringan)*
  - Bagaimana gabungan `Hash Map` + `Doubly Linked List` menghasilkan baca & buang cache terlama dalam `O(1)`.

> **Batas Berhenti:** Tidak perlu membangun algoritma *cryptographic hash* dari nol. Cukup pahami cara kerja *bucket* sederhana dan kapan `Map`/`Set` mengalahkan `Array.find()`.

---

### 📍 Tonggak 3: Pola Array, Matrix & Pengurutan
*Menghilangkan loop bersarang (`O(N^2)` $\to$ `O(N)`) pada data berurutan atau grid.*

- [ ] **3.1. Sorting (`O(N log N)`)**
  - Memahami ide *divide & conquer* (*Merge Sort* / *Quick Sort*) satu kali untuk mengerti dari mana angka `O(N log N)` berasal.
  - Menggunakan `.sort()` bawaan dengan *comparator* yang benar dan tahu kapan mengurutkan dulu lebih menguntungkan daripada loop `O(N^2)`.
- [ ] **3.2. Two Pointers**
  - Dua penunjuk bergerak berlawanan arah (ujung kiri-kanan) atau searah (*slow-fast*) pada array/string.
- [ ] **3.3. Sliding Window**
  - Menjaga rentang jendela yang bergeser tanpa menghitung ulang isi tengahnya (untuk sub-array/sub-string berurutan).
- [ ] **3.4. 2D Array / Matrix**
  - Iterasi baris-kolom, batas indeks (`row`, `col`), dan rotasi/pencarian dasar di grid.

> **Batas Berhenti:** Tidak perlu menghafal ulang kode *Quicksort/Heapsort* untuk interview umum; prioritaskan **Two Pointers** dan **Sliding Window**.

---

### 📍 Tonggak 4: Rekursi, *Tree*, & *Graph* Inti
*Menangani data bercabang, hierarki, dan jaringan relasi.*

- [ ] **4.1. Recursion & Call Stack**
  - Dua syarat wajib fungsi rekursif: *base case* (titik berhenti) dan *recursive step* (mengecilkan masalah).
  - Memahami bagaimana *Call Stack* menyimpan pemanggilan fungsi dan kapan terjadi *Stack Overflow*.
- [ ] **4.2. Tree (*Binary Tree* & *Binary Search Tree*)**
  - Anatomi *root*, *parent*, *child*, *leaf*, kedalaman (*depth*), dan hubungan *BST* dengan konsep indeks `B-Tree` di database (lihat [[cs-abstraction-roadmap]]).
- [ ] **4.3. Penelusuran Inti: DFS vs BFS**
  - **DFS (*Depth-First Search*):** menelusuri satu cabang sedalam mungkin dulu (rekursi / *Stack*).
  - **BFS (*Breadth-First Search*):** menelusuri lapis demi lapis berdasarkan jarak terdekat (*Queue*).
- [ ] **4.4. Graph Dasar**
  - Representasi *Adjacency List* vs *Adjacency Matrix* (terhubung ke parser molekul di `labs/cheminformatics/01_reinventing_smiles_parser/`).
  - Wajib memakai `visited` *Set* saat DFS/BFS agar tidak berputar selamanya di graf bercincin (*cycle*).
- [ ] **4.5. Backtracking Ringan**
  - Pola *pilih $\to$ telusuri $\to$ batalkan pilihan* untuk mencari kombinasi/jalur valid.

> **Batas Berhenti:** **Skip dulu:** *AVL/Red-Black Tree* (*self-balancing*), *Dijkstra/Bellman-Ford/Max-Flow*, dan *Segment Tree*.

---

### 📍 Tonggak 5: *Heap* & *Dynamic Programming* Ringan *(Tahap Akhir / Opsional)*
*Disentuh setelah Tonggak 1–4 solid, terutama untuk interview level Medium yang lebih ketat.*

- [ ] **5.1. Heap / Priority Queue (*Min-Heap* / *Max-Heap*)**
  - Mengambil nilai paling kecil/besar terus-menerus dalam `O(log N)` tanpa mengurutkan ulang seluruh data (*Top-K*, penjadwalan prioritas).
- [ ] **5.2. Greedy Dasar**
  - Mengambil keputusan terbaik lokal di tiap langkah dan mengecek kapan pendekatan ini gagal vs berhasil.
- [ ] **5.3. Dynamic Programming 1D (*Memoization*)**
  - Menyimpan hasil sub-masalah di `Map`/array agar tidak dihitung berulang kali (*overlapping subproblems*).
- [ ] **5.4. Tambahan Opsional (Jika Target Interview Ketat)**
  - **Trie (*Prefix Tree*):** pohon karakter untuk pencarian awalan / *autocomplete*.
  - **Union-Find (*Disjoint Set*):** melacak komponen yang saling terhubung dengan cepat.

> **Batas Berhenti:** **Skip:** *DP 2D/3D* yang abstrak dan *bitmask DP*, kecuali memang menargetkan tes *competitive coding* perusahaan besar.

---

## 🔄 Alur Praktik Ringan di `learning-hub`

Untuk setiap topik di Tonggak 1–5, cukup jalankan siklus singkat ini (tidak perlu menulis dokumen beratus-ratus baris):

1. **Mental Model (`mentor:`):** Pahami 1 masalah yang melahirkan struktur/algoritma itu dan *trade-off* utamanya.
2. **Lab TDD Mini (`labs/dsa/`):**
   ```powershell
   .venv\Scripts\python.exe scripts/runner.py new-lab dsa 01_nama_topik
   .venv\Scripts\python.exe scripts/runner.py test labs/dsa/01_nama_topik/lab.test.ts
   ```
   Tulis versi naifnya dulu (`O(N^2)`), lalu perbaiki ke versi optimal (`O(N)` / `O(log N)`). Uji solusi dengan **4 Sumbu Kegagalan**: input kosong/`1` elemen, nilai duplikat semua, data terbalik, dan ukuran besar (`N = 100.000`).
3. **Catatan Ringkas (`notes/dsa/`):**
   ```powershell
   .venv\Scripts\python.exe scripts/runner.py new-note dsa "Nama Topik"
   ```
   Isi secukupnya: kapan dipakai, kapan jebol, dan pola bug yang sempat ditemui. Catatan mentah bisa ditaruh di `notes/dsa/raw_thoughts/`.

---

## 📚 Referensi & Cara Pakai CLRS (80/20 Ground Truth)

Referensi utama domain ini ada di `references/software engineering/Cormen Introduction to Algorithms.pdf` (*Cormen, Leiserson, Rivest, Stein — Introduction to Algorithms, Third Edition, MIT Press*, 1.313 halaman PDF).

> **Aturan Pakai CLRS (Supaya Tidak Tenggelam di Teori):**
> CLRS adalah **kamus verifikasi (*ground truth*)** untuk memastikan definisi kompleksitas, mekanisme struktur data, dan *invariants* tidak melenceng—**bukan** buku yang wajib dibaca urut dari Bab 1 sampai Bab 35.

| Tonggak Roadmap | Bab Rujukan di CLRS (3rd Ed., Nomor Halaman PDF) | Yang Sengaja Di-Skip di Luar Tonggak |
|---|---|---|
| **Tonggak 1** (Linear & Big-O) | Ch. 1–3 (*Growth of Functions*, p. 26–85), Ch. 10 (*Elementary Data Structures*: Stacks, Queues, Linked Lists, p. 253–273) | Ch. 4–5 (pembuktian *Master Theorem* & probabilistik), Ch. 17 (*Amortized potential method*) |
| **Tonggak 2** (Lookup & Binary Search) | Ch. 11 (*Hash Tables*, PDF p. 274–306), Exercise 2.3-5 (*Binary Search*, PDF p. 60 / buku hal. 39) | Ch. 11.5 (*Perfect Hashing*, PDF p. 298–306 / buku hal. 277) |
| **Tonggak 3** (Sorting & Pola Array) | Ch. 2 (*Merge Sort*, p. 37–63), Ch. 7 (*Quicksort*, p. 191–211) | Ch. 8–9 (*Counting/Radix Sort*, *Order Statistics*) |
| **Tonggak 4** (Tree & Graph Inti) | Ch. 12 (*Binary Search Trees*, p. 307–328), Ch. 22 (*Elementary Graph Algorithms*: BFS/DFS, p. 610–644), plus Ch. 18 (*B-Trees*, p. 505–525 — jangkar DB di [[cs-abstraction-roadmap]]) | Ch. 13–14 (*Red-Black Trees*, *Augmenting DS*), Ch. 23–26 (*MST*, *Shortest Paths*, *Max Flow*) |
| **Tonggak 5** (Heap, DP 1D, Opsional) | Ch. 6 (*Heapsort / Priority Queues*, p. 172–190), Ch. 15 (*Dynamic Programming*, p. 380–434), Ch. 16 (*Greedy*, p. 435–471), Ch. 21 (*Disjoint Sets*, p. 582–606) | Ch. 19–20 (*Fibonacci Heaps*, *van Emde Boas Trees*), Ch. 27–35 (*Multithreaded*, *FFT*, *NP-Completeness*, dll.) |

---

## 🎯 Titik Mulai Saat Ini

Dari sparring pembuka, fondasi awal Tonggak 1–2 yang sudah mulai disentuh:
- Perbedaan tata letak RAM *Array* (`O(1)` baca indeks, `O(N)` sisip di depan) vs *Singly Linked List* (`O(1)` sisip di depan, `O(N)` baca indeks).
- Perbedaan *Linear Search* (`O(N)`) vs *Binary Search* (`O(log N)` pada array terurut).

**Langkah berikutnya untuk sesi belajar pertama:**
1. Tutup lubang biaya menyisipkan data pada *Array terurut* $\to$ lahirnya **Hash Map / Hash Set** (Tonggak 2) + kenali **Stack & Queue** (Tonggak 1).
2. Kerjakan 1 lab TDD pertama di `labs/dsa/` untuk membandingkan solusi `O(N^2)` vs `O(N)` secara nyata.
