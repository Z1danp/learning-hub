# Lab 03: Express Recall Baseline

**Tujuan:** bukan lulus tes, tapi **mengukur di mana kamu berhenti** saat menulis server dari file kosong.
Hasilnya = log blocker, bukan skor.

**Tier:** 2 (lab). AI menyediakan spesifikasi + tes (Red). Kamu menulis `server.js` (Green).

## Sebelum mulai (predict-first)

Isi bagian "Prediksi" di `blockers.md` **sebelum** menulis satu baris pun.

## Spesifikasi

Stack: Express + Neon PostgreSQL + JavaScript. Kamu yang memilih driver, struktur file, dan CommonJS vs ESM.
Server harus listen di `PORT` (default `3000`) dan membaca `DATABASE_URL` dari environment (taruh di `.env`, sudah di-gitignore. Jangan commit).

### `POST /measurements`

Body JSON: `{ "analyte": string, "value": number, "unit": "ppb" | "ppm" }`

| Kondisi | Respons |
|---|---|
| Valid | `201` + `{ "id": number, "analyte": string, "valueInPpb": number }` |
| `analyte` hilang/bukan string/kosong | `400` + `{ "error": string }` |
| `value` bukan number, atau `<= 0` | `400` + `{ "error": string }` |
| `unit` selain `ppb`/`ppm` | `400` + `{ "error": string }` |
| Body bukan JSON valid | `400` |

Business logic: `ppm` dikonversi ke ppb (`× 1000`). Yang disimpan di DB adalah `value_ppb`.

### `GET /measurements/:id`

- Ada → `200` + `{ "id", "analyte", "valueInPpb" }` (bentuk sama dengan POST).
- Tidak ada → `404`.

(Endpoint GET ada supaya tes bisa memastikan data **benar-benar tersimpan di DB**, bukan sekadar pura-pura `201`.)

## Aturan sesi (Pass 1: closed book)

1. Buat project di Neon, jalankan `schema.sql`. **Catat waktunya sebagai blocker kategori S (setup)**, bukan A/B/C.
2. Tulis `server.js` tanpa AI, tanpa docs, tanpa contoh lama.
3. Tiap kali berhenti > ~30 detik: **tulis satu baris di `blockers.md` dulu**, baru boleh buka **docs resmi** (bukan AI, bukan tutorial YouTube) dan catat sumbernya.
4. Jalankan server di satu terminal, tes di terminal lain:
   ```
   node --test labs/webdev/03_express_recall_baseline/lab.test.js
   ```
   (atau `py scripts/runner.py test labs/webdev/03_express_recall_baseline/lab.test.js`)
5. Tes gagal juga dicatat sebagai blocker: kategori apa penyebabnya?

## Kategori blocker

- **S**: setup/tooling (Neon, env var, npm, port). Bukan soal coding.
- **A**: lupa **sintaks / nama API** (tahu apa yang harus terjadi, lupa cara menulisnya).
- **B**: **gap konsep**: tidak tahu apa yang seharusnya terjadi di langkah itu (mis. kenapa perlu `express.json()`).
- **C**: **gap struktur/desain**: tahu semua bagian, bingung menyusunnya (mis. di mana validasi diletakkan).

## Setelah selesai

Baca log bersama. Satu sesi = satu sampel yang noisy. Ulangi ≥ 2-3 kali (dengan variasi tugas) sebelum menyimpulkan apa pun.

## Referensi dokumentasi yang boleh dibuka *setelah* mencatat blocker

- Express: <https://expressjs.com/>
- node-postgres (`pg`): <https://node-postgres.com/>
- Neon: <https://neon.com/docs>
