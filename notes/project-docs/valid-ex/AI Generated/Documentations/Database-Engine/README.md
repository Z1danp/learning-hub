# 🗄️ Feature Documentation: Database Engine (`@valid-ex/db`)

> **Package**: `@valid-ex/db`  
> **Domain**: Persistence, ACID Transactions, & ISO/IEC 17025 Data Integrity  
> **Architecture Decision Record**: [[notes/project-docs/valid-ex/adr/0008-sample-row-export|ADR-0008: Sample-Row Persistence]]  
> **Status**: Verified via In-Memory PGlite Test Suite (Vitest)

---

## 1. 🧭 Peta Alur Arsitektur (End-to-End Flow)

Arsitektur database `valid-ex` menghubungkan Gateway serverless dengan PostgreSQL melalui lapisan transaksi terproteksi:

```mermaid
sequenceDiagram
    autonumber
    actor Analis as Analis Lab (Browser)
    participant Gateway as Hono Gateway (Vercel Serverless)
    participant Drizzle as Drizzle ORM (@valid-ex/db)
    participant Pooler as WebSocket Pooler (@neondatabase/serverless)
    participant Postgres as Neon PostgreSQL Engine

    Note over Analis,Gateway: Jalur 1: HTTPS RESTful API (Stateless)
    Analis->>Gateway: POST /calibrations (Batch Payload)
    
    Note over Gateway,Postgres: Jalur 2: WebSocket Stateful Pipeline
    Gateway->>Drizzle: persistCalibrationBatch(tx, input)
    Drizzle->>Pooler: db.transaction() -> kirim "BEGIN"
    Pooler->>Postgres: Buka ruang transaksi terisolasi
    
    rect rgb(240, 248, 255)
        Note over Drizzle,Postgres: Eksekusi Atomik (All-or-Nothing)
        Drizzle->>Postgres: 1. INSERT INTO calibrations RETURNING id
        Postgres-->>Drizzle: calibration.id (UUID)
        Drizzle->>Postgres: 2. INSERT INTO sample_rows (calibration_id, ...)
        Drizzle->>Postgres: 3. INSERT INTO audit_logs (calibration.persisted)
    end

    alt Semua Langkah Berhasil
        Drizzle->>Postgres: Kirim "COMMIT"
        Postgres-->>Gateway: Data tersimpan permanen
        Gateway-->>Analis: 201 Created { calibrationId, sampleRowIds }
    else Ada Kegagalan / Exception di Tengah Jalan
        Drizzle->>Postgres: Kirim "ROLLBACK"
        Postgres-->>Gateway: Semua perubahan dibatalkan (tabel tetap bersih)
        Gateway-->>Analis: 400/500 Error (Zero Partial Write)
    end
```

---

## 2. 🔬 Dekonstruksi Submarine (The 3 Layers)

```
┌─────────────────────────────────────────────────────────────────────────┐
│ Layer 0: Surface TypeScript API & Drizzle ORM                            │
│  - pgTable, $type<ContractType>, $inferInsert, persistCalibrationBatch   │
├─────────────────────────────────────────────────────────────────────────┤
│ Layer -1: Runtime, Jaringan, & Memory Mechanics (Node.js & Vercel)       │
│  - WebSocket persistent pipe (ws), Connection Pooling, Transaction Host  │
├─────────────────────────────────────────────────────────────────────────┤
│ Layer -2: Mesin Database PostgreSQL (ACID, Storage, & Security)          │
│  - B-Tree Indexes, Partial Indexes, PL/pgSQL Triggers, Three-Valued Logic│
└─────────────────────────────────────────────────────────────────────────┘
```

### Layer 0: Surface API (TypeScript & Drizzle)
- **Zero-Drift Type Marriage (`.$type<T>()`)**: Kolom `JSONB` diberi tipe kuat dari `@valid-ex/contracts` (`MetrologyUnits`, `AnalyteCriteriaMap`, `AnalyteSampleResult`). Ini murni proteksi *compile-time* TypeScript tanpa biaya *runtime overhead*.
- **Automatic Type Inference (`$inferInsert` vs `$inferSelect`)**: Drizzle otomatis membedakan properti yang wajib diisi saat insert vs properti dengan *default generator* (seperti `id` UUID dan `createdAt`).

### Layer -1: Runtime CS Mechanics (Node.js & Serverless)
- **Persistent Pipe vs Single-Shot**: Driver `neon-http` bersifat *stateless* (menutup koneksi tiap 1 request), sehingga **mustahil** menampung transaksi interaktif `BEGIN...COMMIT`. `@valid-ex/db` menggunakan WebSocket `Pool` (`ws`) yang mempertahankan satu pipa komunikasi terbuka selama blok transaksi berjalan.
- **Connection Starvation Prevention**: Fungsi `createDb()` dirancang sebagai *factory singleton* per instance, mencegah pembukaan `new Pool()` berulang yang memicu *memory leak* dan penolakan koneksi di Neon.

### Layer -2: Mesin Database PostgreSQL
- **Append-Only & Immutability via PL/pgSQL Trigger**: Menambal limitasi `CHECK` constraint (yang tidak bisa melarang `DELETE` atau `UPDATE`). Mesin database menolak modifikasi pada `audit_logs` dan `qc_criteria_profiles`.
- **Three-Valued Logic (`NULL`)**: Kolom `google_id` dengan `.unique()` mengizinkan banyak baris `NULL` untuk akun `'local'` karena perbandingan `NULL = NULL` menghasilkan `UNKNOWN`.
- **B-Tree Partial Indexing**: Indeks pada `(user_id, lab_sample_id) WHERE lab_sample_id IS NOT NULL` menghemat memori RAM database dengan mengabaikan ribuan baris blanko atau CCV yang tidak memiliki kode lab.

---

## 3. 📂 Bedah File & Tanggung Jawab Desain

| File | Tanggung Jawab Desain | Invariant / Aturan yang Dijaga |
|---|---|---|
| [`src/schema/enums.ts`](file:///home/zidan/Projects/learning-hub/projects/valid-ex/packages/db/src/schema/enums.ts) | 6 Enum PostgreSQL (`auth_provider`, `instrument_type`, `input_mode`, `solution_conc_unit`, `qc_status`, `sample_type`). | Mengunci integritas nilai di level disk (hemat 4-byte OID). |
| [`src/schema/users.ts`](file:///home/zidan/Projects/learning-hub/projects/valid-ex/packages/db/src/schema/users.ts) | Tabel otentikasi tunggal dengan pagar `CHECK`. | **Invariant T5**: Mencegah akun lokal tanpa password & akun OAuth dengan password bocor. |
| [`src/schema/qc-profiles.ts`](file:///home/zidan/Projects/learning-hub/projects/valid-ex/packages/db/src/schema/qc-profiles.ts) | Profil QC berversi dengan Composite PK `(id, version)`. | **Invariant D4**: Standar QC immutable, perubahan SOP menghasilkan versi baru. |
| [`src/schema/calibrations.ts`](file:///home/zidan/Projects/learning-hub/projects/valid-ex/packages/db/src/schema/calibrations.ts) | Induk batch pengujian: kurva OLS, units, dan status QC. | Composite FK 3 kolom mengunci kepemilikan profil QC agar tidak tertukar lintas user. Kolom `analytes text[]` menjaga urutan kolom logam. |
| [`src/schema/sample-rows.ts`](file:///home/zidan/Projects/learning-hub/projects/valid-ex/packages/db/src/schema/sample-rows.ts) | Baris sampel individual (1 baris = 1 sampel = 1 file Excel). | **ADR-0008 & Invariant T2**: `ON DELETE CASCADE` saat batch dihapus, Partial Index `lab_sample_id`, dan batas 250 baris per batch. |
| [`src/schema/audit-logs.ts`](file:///home/zidan/Projects/learning-hub/projects/valid-ex/packages/db/src/schema/audit-logs.ts) | Buku log peristiwa ISO/IEC 17025 permanen. | Berdiri bebas tanpa FK ke `calibrations` agar jejak tidak musnah saat batch dihapus. |
| [`src/integrity.sql`](file:///home/zidan/Projects/learning-hub/projects/valid-ex/packages/db/src/integrity.sql) | Trigger PL/pgSQL `valid_ex_reject_mutation()`. | Menolak `UPDATE`/`DELETE` pada tabel audit dan profil, serta menolak `UPDATE` pada batch kalibrasi. |
| [`src/client.ts`](file:///home/zidan/Projects/learning-hub/projects/valid-ex/packages/db/src/client.ts) | Factory koneksi Neon Serverless via WebSocket `Pool`. | **Invariant T4 & T6**: Pipa interaktif untuk transaksi ACID. |
| [`src/persist.ts`](file:///home/zidan/Projects/learning-hub/projects/valid-ex/packages/db/src/persist.ts) | Orkestrator transaksi `persistCalibrationBatch` & `deleteCalibration`. | Menjamin penulisan atomik kalibrasi + sampel + audit log. |

---

## 4. 🧠 Arena Berpikir Kritis (Falsification Lab)

Empat skenario kegagalan nyata untuk menguji ketahanan sistem:

### Vektor 1: Mutasi Kunci Objek pada Kolom `JSONB`
- **Gejala**: Analis menempelkan data dari instrumen dengan urutan `["Pb", "Cd", "As"]`. Saat diekspor ke Excel, kolom tertukar menjadi `["As", "Cd", "Pb"]`.
- **Mekanisme**: PostgreSQL `JSONB` mengompresi dan mengurutkan ulang key berdasarkan panjang karakter dan urutan leksikografis di level penyimpanan biner.
- **Solusi Arsitektur**: Urutan asli wajib dibaca dari kolom `calibrations.analytes` (`text[]`), bukan dari `Object.keys()` pada objek JSONB.

### Vektor 2: Penghapusan Batch Induk vs Kelangsungan Jejak Audit
- **Gejala**: Analis menghapus batch kalibrasi lama yang salah injeksi. Namun saat auditor ISO 17025 memeriksa sistem, log penghapusan hilang.
- **Mekanisme**: Jika `audit_logs.entity_id` dipasangi `FOREIGN KEY ... ON DELETE CASCADE` ke `calibrations.id`, penghapusan batch akan otomatis menyapu bersih baris audit terkait.
- **Solusi Arsitektur**: `audit_logs.entity_id` sengaja **tidak menggunakan Foreign Key**. Fungsi `deleteCalibration` mencatat ringkasan batch ke audit log terlebih dahulu, baru mengeksekusi `DELETE FROM calibrations`.

### Vektor 3: Penolakan Duplicate Key pada Sampel Kontrol (CCV)
- **Gejala**: Analis menguji sequence 50 sampel yang memuat larutan CCV setiap 10 sampel (`"CCV"`, `"CCV"`, `"CCV"`). Database menolak batch saat disimpan.
- **Mekanisme**: Tabel `sample_rows` memiliki aturan `UNIQUE (calibration_id, sample_id)` agar penautan `parentSampleId` tidak ambigu.
- **Solusi Arsitektur**: Frontend DataGrid wajib melakukan auto-numbering pada label duplikat (`"CCV-1"`, `"CCV-2"`) sebelum dikirim ke API Gateway.

### Vektor 4: Rollback Parsial pada Lonjakan Serverless
- **Gejala**: 50 baris sampel tersimpan, tetapi koneksi ke Neon putus sebelum audit log tercatat.
- **Mekanisme**: Jika kueri dijalankan tanpa blok transaksi WebSocket (`db.transaction(tx)`), langkah 1 dan 2 akan ter-commit secara parsial (*partial write*).
- **Solusi Arsitektur**: Seluruh operasi dibungkus di dalam `tx`. Kegagalan pada langkah audit otomatis memicu `ROLLBACK` total pada tabel `calibrations` dan `sample_rows`.

---

## 5. 📋 Matriks Keputusan Desain (Trade-offs Table)

| Aspek Desain | Pilihan Terpilih | Alternatif yang Ditolak | Alasan & Trade-off |
|---|---|---|---|
| **Struktur Sampel** | **Opsi C: Tabel Relasional `sample_rows`** | **Opsi A: Satu Dokumen JSONB Raksasa** | Opsi C memungkinkan kueri dan ekspor satu sampel (1 file Excel) tanpa memuat ratusan sampel lain ke memori. Sedikit menambah kompleksitas join relasional. |
| **Koneksi Database** | **WebSocket `Pool` (`drizzle-orm/neon-serverless`)** | **HTTP Driver (`neon-http`)** | HTTP cepat dan ringan tapi **tidak mendukung transaksi interaktif** (`BEGIN...COMMIT`). WebSocket wajib untuk menjamin Invariant T6. |
| **Jejak Audit** | **Tabel Terpisah + PL/pgSQL Trigger** | **Soft Delete (`is_deleted = true`)** | Soft delete rawan tertimpa atau terfilter secara tidak sengaja di kueri aplikasi. Trigger di level database memberikan jaminan kepatuhan regulatori ISO 17025 yang mutlak. |
| **Presisi Numerik** | **`double precision` (IEEE 754 float 64-bit)** | **`numeric` / `decimal` string** | `double precision` sejalan bit-demi-bit dengan tipe `number` di TypeScript (`@valid-ex/math`), menghindari overhead serialisasi string desimal. |
