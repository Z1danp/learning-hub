# DSA Coding Gym (`labs/dsa/`)

TDD sandbox untuk melatih fundamental Algoritma & Struktur Data versi 80/20 (audit efisiensi kode + kesiapan interview dasar).

## Cara Pakai CLI Helper

```powershell
# Buat lab baru (TypeScript + node:test)
.venv\Scripts\python.exe scripts/runner.py new-lab dsa 01_nama_lab

# Jalankan test lab
.venv\Scripts\python.exe scripts/runner.py test labs/dsa/01_nama_lab/lab.test.ts
```

Atau jalankan langsung dengan Node:
```powershell
node --test labs/dsa/01_nama_lab/lab.test.ts
```
