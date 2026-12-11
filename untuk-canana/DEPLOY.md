# Cara naikin ke internet + bikin barcode

Hasil akhirnya: satu link yang bisa dibuka di HP, plus QR code yang tinggal
discan pakai kamera HP.

---

## ⚠️ SEBELUM MULAI — WAJIB

Masukkan dulu **15 foto** ke folder `foto/` dengan nama `01.jpg` … `15.jpg`.
Kalau belum, filmnya jalan tapi isinya kotak kosong.

Cek dulu di laptop:

```powershell
cd untuk-canana
python -m http.server 8000
```

Kalau `python` belum ada, klik dua kali `index.html` juga bisa
(cuma lagunya kadang nggak mau jalan di mode file://).

---

## LANGKAH 1 — Taruh di GitHub

### Cara A (paling gampang, tanpa install apa-apa)

1. Buka <https://github.com> → login → tombol **+** kanan atas → **New repository**
2. Isi:
   - Repository name: `untuk-canana`
   - Pilih **Private** (biar nggak ketemu orang lain lewat pencarian)
   - **Jangan** centang "Add a README"
   - Klik **Create repository**
3. Di halaman repo yang kosong, klik **uploading an existing file**
4. Buka folder `untuk-canana` di File Explorer, **blok semua isinya**
   (index.html, css, js, aset, foto, lagu, Dockerfile, default.conf.template,
   .dockerignore) lalu **seret ke jendela browser**
   > Folder `aset`, `css`, `js`, `foto`, `lagu` ikut terseret beserta isinya.
   > Pastikan `Dockerfile` dan `default.conf.template` ikut terupload —
   > kalau filenya nggak kelihatan di File Explorer, aktifkan
   > **View → Show → File name extensions** dan **Hidden items**.
5. Tulis pesan commit apa saja, klik **Commit changes**

Tunggu sampai semua file muncul di repo. Lagunya 4 MB, jadi agak lama sedikit.

### Cara B (kalau mau pakai Git)

Install Git dulu:

```powershell
winget install --id Git.Git -e
```

Tutup lalu buka lagi PowerShell, baru:

```powershell
cd untuk-canana
git init
git add .
git commit -m "Untuk Canana"
git branch -M main
git remote add origin https://github.com/NAMA-AKUN-KAMU/untuk-canana.git
git push -u origin main
```

Saat `git push`, akan muncul jendela login GitHub — login seperti biasa.

---

## LANGKAH 2 — Hosting di Railway

1. Buka <https://railway.com> → **Login with GitHub**
2. Klik **New Project** → **Deploy from GitHub repo**
3. Kalau repo-nya belum kelihatan, klik **Configure GitHub App** dan beri
   izin Railway untuk mengakses repo `untuk-canana`
4. Pilih repo `untuk-canana`
5. Railway otomatis menemukan `Dockerfile` dan mulai build.
   Tunggu sampai statusnya **Success / Active** (sekitar 1–3 menit).
6. Masuk ke service-nya → tab **Settings** → bagian **Networking** →
   klik **Generate Domain**
7. Keluar link seperti:
   `https://untuk-canana-production-xxxx.up.railway.app`

**Itu linknya.** Buka di HP buat ngetes: musik, foto, tombol NO, semuanya.

### Kalau build gagal
- Pastikan `Dockerfile` benar-benar ada di **root** repo (bukan di dalam folder lain).
- Di Railway → **Deployments** → klik deployment terakhir → baca **Build Logs**.
- Jangan set Start Command apa pun. Biarkan kosong, Dockerfile yang urus.

### Catatan soal harga
Railway punya kuota percobaan gratis dengan batas pemakaian. Website statis
seperti ini pemakaiannya kecil sekali, tapi cek halaman **Usage** supaya
nggak kaget. Kalau kuotanya habis, link-nya bisa mati — jadi kalau ini mau
dipakai buat momen penting, cek dulu beberapa jam sebelumnya.

---

## LANGKAH 3 — Bikin barcode (QR code)

Paling gampang dan tanpa kirim link ke layanan lain:

**Pakai Chrome atau Microsoft Edge di laptop**

1. Buka link Railway-nya di Chrome/Edge
2. **Klik kanan** di area kosong halaman
3. Pilih **Create QR Code for this page** (Chrome) atau
   **Create QR code for this page** (Edge)
4. Klik **Download** → dapat file PNG

QR itu tinggal discan pakai kamera HP → langsung buka websitenya. Bisa
dicetak, dijadikan stiker, ditempel di kado, dikirim lewat chat, atau
dipasang jadi wallpaper.

> Di Chrome, menu ini juga ada di ikon **bagikan** di ujung kanan address bar.

**Alternatif:** situs pembuat QR mana pun juga bisa, tinggal tempel linknya.
Bedanya linknya jadi diketahui layanan tersebut.

---

## Kalau mau diubah setelah sudah online

1. Edit filenya di laptop (biasanya cuma `js/config.js` atau tambah foto)
2. Upload ulang file yang berubah ke GitHub
   (di halaman file → ikon pensil, atau **Add file → Upload files**)
3. Railway otomatis build ulang dan link-nya tetap sama.
   QR code-nya **nggak perlu dibikin ulang.**
