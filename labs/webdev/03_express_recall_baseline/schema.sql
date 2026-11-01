-- Jalankan sekali di Neon SQL Editor. Disediakan agar DDL tidak jadi variabel pengukuran.
CREATE TABLE IF NOT EXISTS measurements (
  id          SERIAL PRIMARY KEY,
  analyte     TEXT NOT NULL,
  value_ppb   DOUBLE PRECISION NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
