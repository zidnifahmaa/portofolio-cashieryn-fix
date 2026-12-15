# Cashieryn — Portofolio Studi Kasus UI/UX (Vercel Ready)

Portofolio Studi Kasus UI/UX Design Thinking **Cashieryn** oleh **Muhammad Zidni Fahma Nabbaha (254311042)** & **Kelompok 1**, dirancang dengan tata letak modern bergaya Gonceng dan tema warna biru–putih **UI Kit Cashieryn**.

## Cara Hosting ke Vercel

### Opsi 1 — Hubungkan ke GitHub (Otomatis Deploy)
1. Buat repository baru di GitHub (atau gunakan repository portofolio Anda).
2. Buka terminal di folder ini (`C:\Users\zidni\.gemini\antigravity\scratch\cashieryn-portfolio-v2`), lalu jalankan:
   ```powershell
   git init
   git add .
   git commit -m "Portofolio UI/UX Cashieryn v2"
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/NAMA_REPO.git
   git push -u origin main
   ```
3. Buka [vercel.com/new](https://vercel.com/new), pilih repository tersebut, lalu klik **Deploy** (tidak perlu pengaturan build tambahan karena sudah ada `vercel.json`).

### Opsi 2 — Langsung via Vercel CLI
Jalankan perintah berikut di terminal dalam folder ini:
```powershell
npx vercel --prod
```
