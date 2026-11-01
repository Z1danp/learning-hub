---
title: Serverless Database Connection Pooling & WebSocket Architecture
domain: webdev
tags:
  - webdev
  - database
  - serverless
  - neon
  - websocket
  - architecture
  - transactions
related:
  - "[[Database Migrations]]"
  - "[[production-grade-anatomy]]"
---

# 🌐 Serverless Database Connection Pooling & WebSocket Architecture

Catatan arsitektur bagaimana aplikasi berbasis Serverless (seperti Vercel Functions / AWS Lambda) berkomunikasi dengan database relasional (PostgreSQL) tanpa mengalami kehabisan slot koneksi (*Connection Starvation*), dan mengapa transaksi database memerlukan protokol persisten seperti WebSocket.

---

## 1. Masalah Utama: Serverless vs PostgreSQL Tradisional

### A. Model Tradisional (Stateful Server)
Pada server tradisional (Node.js/Express di VM atau Docker), server menyala terus-menerus. Aplikasi membuka sebuah *Connection Pool* berisi 5–20 koneksi TCP ke PostgreSQL dan menggunakannya secara bergantian untuk ribuan request. Beban koneksi ke database stabil.

### B. Masalah di Serverless (Stateless Ephemeral Instances)
Pada arsitektur serverless:
- Tidak ada 1 proses server yang hidup abadi.
- Jika ada lonjakan 500 pengguna secara bersamaan, penyedia serverless menyalakan **500 fungsi independen**.
- Jika setiap fungsi membuka koneksi TCP langsung ke PostgreSQL, database akan menerima 500 jabat tangan TCP + TLS secara serentak.
- **Dampaknya (*Connection Starvation*)**: Mesin PostgreSQL kehabisan memori RAM untuk proses koneksi (`max_connections` terlampaui), menolak request baru, dan sistem mengalami *downtime*.

---

## 2. Solusi: Connection Pooler (PgBouncer / Neon Pooler)

Sebuah *Connection Pooler* bertindak sebagai "resepsionis terpusat" di depan database:
1. Ratusan fungsi serverless menghubungi pooler (biasanya ditandai dengan host `-pooler` pada connection string Neon).
2. Pooler memegang sejumlah kecil koneksi TCP asli yang tetap hangat ke PostgreSQL.
3. Kueri dari fungsi serverless diantrekan dan dieksekusi secara bergantian ke koneksi database yang tersedia.

---

## 3. Dilema Protokol: HTTP vs WebSocket

Penyedia database serverless modern (seperti Neon) menyediakan dua jalur akses:

| Karakteristik | HTTP Driver (`neon-http`) | WebSocket Driver (`neon-serverless` / `ws`) |
|---|---|---|
| **Model Jaringan** | *Stateless* (Request $\to$ Response $\to$ Selesai). | *Stateful* (Pipa dua arah yang tetap terbuka). |
| **Overhead Koneksi** | Sangat rendah untuk kueri tunggal / *cold start* cepat. | Membutuhkan inisiasi *handshake* WebSocket. |
| **Transaksi Interaktif (`BEGIN...COMMIT`)** | **TIDAK BISA.** Setelah perintah `BEGIN` terkirim, koneksi HTTP langsung ditutup. Kueri berikutnya dilayani koneksi lain yang tidak memiliki konteks transaksi. | **BISA.** Seluruh rangkaian perintah (`BEGIN`, `INSERT`, `UPDATE`, `COMMIT`) mengalir di dalam satu pipa koneksi yang sama. |
| **Kesesuaian Kasus** | Kueri baca tunggal (`SELECT`), API sederhana tanpa transaksi. | Transaksi multi-tabel ACID, audit log terikat, operasi finansial / metrologi. |

### Mengapa PostgreSQL Menggunakan WebSocket Proxy?
Mesin PostgreSQL murni (port 5432) hanya memahami protokol biner TCP mentah. Namun, banyak lingkungan edge/serverless membatasi koneksi hanya melalui port web (port 443 HTTPS/WSS).
Neon menggunakan proxy perantara:
```plain
Node.js Runtime ──[WebSocket (WSS Port 443)]──> Neon Proxy ──[TCP Port 5432]──> PostgreSQL
```

---

## 4. Jebakan Arsitektur (Anti-Patterns)

1. **Membuat Pool Baru di dalam Request Handler**:
   - *Pola Salah*: Memanggil `new Pool()` di dalam fungsi rute API. Setiap request membuat kolam baru yang tidak pernah ditutup, memicu kebocoran memori (*memory leak*).
   - *Pola Benar*: Buat instance database sekali saja sebagai *singleton* atau *factory* di tingkat modul/startup server.
2. **Kueri di Luar Objek Transaksi (`tx` vs `db`)**:
   - Di dalam blok `db.transaction(async (tx) => { ... })`, setiap kueri wajib menggunakan `tx`.
   - Jika programmer memanggil `db.insert(...)` di dalam blok transaksi, kueri tersebut akan berjalan di luar pipa transaksi dan tidak ikut di-`ROLLBACK` saat terjadi kegagalan.

---

## 🔗 Catatan Terkait
- [[Database Migrations]] — Manajemen skema dan migrasi bertahap.
- [[database-triggers-and-iso-immutability]] — Menjaga integritas data tanpa mengandalkan logika aplikasi.
- [[production-grade-anatomy]] — Arsitektur serverless dan pertimbangan resource bounds.
