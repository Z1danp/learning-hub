---
title: Database Triggers & Data Immutability (ISO/IEC 17025 Compliance)
domain: webdev
tags:
  - webdev
  - database
  - postgresql
  - triggers
  - audit-trail
  - data-integrity
  - iso17025
related:
  - "[[Database Migrations]]"
  - "[[serverless-database-connection-pooling]]"
  - "[[production-grade-anatomy]]"
---

# 🛡️ Database Triggers & Data Immutability (ISO/IEC 17025 Compliance)

Catatan teknis tentang bagaimana menjaga sifat *immutability* (data tidak dapat diubah atau dihapus) langsung di level mesin database (Layer -2) menggunakan **PL/pgSQL Triggers**, dan mengapa aturan `CHECK` atau validasi di aplikasi backend tidak cukup untuk kepatuhan regulasi audit.

---

## 1. Kebutuhan Regulasi: Kenapa Data Harus Abadi?

Dalam standar pengujian laboratorium seperti **ISO/IEC 17025**, data kalibrasi instrumen dan log peristiwa memiliki aturan integritas yang sangat ketat:
1. **Append-Only Audit Trail**: Setiap perubahan status atau penghapusan batch wajib tercatat. Rekaman log peristiwa haram diedit atau dihapus untuk mencegah rekayasa bukti (*falsification*).
2. **Governed Versioned Profiles**: Batas toleransi QC (misal akurasi $90\% - 110\%$) bersumber dari SOP resmi. Mengubah kriteria toleransi wajib menghasilkan versi baru (`version = 2`), versi lama tidak boleh ditimpa agar hasil pengujian masa lalu tetap *reproducible*.
3. **Immutable Measurement Batches**: Batch yang sudah selesai dihitung dan dievaluasi tidak boleh diubah angkanya secara diam-diam. Jika ada kesalahan preparasi, analis harus menghapus batch tersebut atau membuat run baru.

---

## 2. Batasan Logika: `CHECK` Constraint vs `TRIGGER`

Banyak developer pemula mengira aturan bisnis cukup dijaga menggunakan `CHECK` constraint:

| Mekanisme | Tingkat Pengecekan | Batasan Kemampuan |
|---|---|---|
| **`CHECK` Constraint** | Memeriksa **nilai kolom** pada baris yang sedang diproses. | **Hanya memvalidasi isi baris** (misal: `version >= 1`, `email = lower(email)`). `CHECK` **tidak bisa** melarang perintah `UPDATE` atau `DELETE` itu sendiri. |
| **Database `TRIGGER`** | Menyergap **siklus operasi perintah SQL** (`BEFORE INSERT / UPDATE / DELETE`). | Mampu membatalkan seluruh operasi (`RAISE EXCEPTION`) berdasarkan jenis perintah (`TG_OP`) dan tabel target (`TG_TABLE_NAME`). |

> **Prinsip Pertahanan Berlapis (Layer -2 Invariant)**: Kode aplikasi (Node.js/Hono/ORM) bisa memiliki *bug*, atau seseorang bisa mengeksekusi kueri langsung via GUI database. Database harus mampu mempertahankan integritasnya sendiri tanpa mempercayai kode pemanggil.

---

## 3. Anatomi Mesin PL/pgSQL Trigger

Untuk mengunci tabel agar *immutable* atau *append-only*, PostgreSQL membutuhkan dua komponen:

### A. Fungsi Pencegat (`PL/pgSQL Trigger Function`)
```sql
CREATE OR REPLACE FUNCTION valid_ex_reject_mutation()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'valid-ex: table % forbids %', TG_TABLE_NAME, TG_OP
    USING ERRCODE = '55000';
END;
$$;
```

**Mekanisme Runtime**:
- `RETURNS trigger`: Menandakan fungsi ini khusus dipanggil oleh trigger.
- `TG_TABLE_NAME` & `TG_OP`: Variabel bawaan mesin PostgreSQL yang secara otomatis terisi nama tabel dan operasi yang sedang dicoba (misal `'audit_logs'` dan `'DELETE'`).
- `RAISE EXCEPTION ... USING ERRCODE`: Melempar error fatal dengan kode SQLSTATE resmi `55000` (*Object Not In Prerequisite State*), yang otomatis memicu `ROLLBACK` transaksi.
- `$$ ... $$`: *Dollar Quoting* untuk membungkus kode prosedural tanpa risiko bentrok tanda petik.

### B. Pemasangan Trigger pada Tabel
```sql
-- 1. Append-Only: Dilarang UPDATE dan dilarang DELETE
CREATE TRIGGER audit_logs_append_only
  BEFORE UPDATE OR DELETE ON audit_logs
  FOR EACH ROW
  EXECUTE FUNCTION valid_ex_reject_mutation();

-- 2. No-Update: Boleh dihapus (jika batch salah), tapi dilarang di-UPDATE
CREATE TRIGGER calibrations_no_update
  BEFORE UPDATE ON calibrations
  FOR EACH ROW
  EXECUTE FUNCTION valid_ex_reject_mutation();
```

---

## 4. Pola Audit Log Bebas Foreign Key (*Independent Survival*)

Pertimbangan penting dalam perancangan tabel audit:
- Jika kolom `audit_logs.entity_id` dijadikan *Foreign Key* ke `calibrations.id`:
  - Jika memakai `ON DELETE RESTRICT`: Batch kalibrasi **tidak akan pernah bisa dihapus** karena tertahan oleh Foreign Key di tabel audit.
  - Jika memakai `ON DELETE CASCADE`: Saat batch kalibrasi dihapus, **rekaman audit log-nya ikut terhapus** (melanggar prinsip audit ISO 17025!).
- **Solusi Arsitektur**: Kolom `entity_id` pada tabel audit disimpan murni sebagai data UUID biasa tanpa relasi Foreign Key. Saat batch dihapus, log pencatatan tetap abadi di database.

---

## 🔗 Catatan Terkait
- [[Database Migrations]] — Perubahan skema tanpa *downtime*.
- [[serverless-database-connection-pooling]] — Manajemen koneksi transaksi dan rollback.
- [[production-grade-anatomy]] — Fondasi persistensi dan integritas data produksi.
